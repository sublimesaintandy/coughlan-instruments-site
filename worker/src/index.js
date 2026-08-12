const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ATTRIBUTION_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

const clean = (value, max = 160) => String(value || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, max);

const responseHeaders = (origin, allowedOrigins) => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    Vary: 'Origin'
  };
  if (origin && allowedOrigins.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type, Accept';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return headers;
};

const json = (status, body, origin, allowedOrigins) => new Response(JSON.stringify(body), {
  status,
  headers: responseHeaders(origin, allowedOrigins)
});

const numberSetting = (value) => {
  const result = Number(value);
  return Number.isInteger(result) && result > 0 ? result : null;
};

const hashIdentifier = async (identifier, salt) => {
  const bytes = new TextEncoder().encode(`${salt}:${identifier}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
};

const rateLimited = (origin, allowedOrigins) => {
  const response = json(429, { status: 'rate_limited' }, origin, allowedOrigins);
  response.headers.set('Retry-After', '60');
  return response;
};

export async function handleRequest(request, env, fetchImpl = fetch) {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin') || '';
  const allowedOrigins = clean(env.ALLOWED_ORIGINS, 500)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  if (request.method === 'OPTIONS') {
    if (!allowedOrigins.includes(origin)) return json(403, { status: 'forbidden' }, origin, allowedOrigins);
    return new Response(null, { status: 204, headers: responseHeaders(origin, allowedOrigins) });
  }

  if (url.pathname !== '/subscribe' || request.method !== 'POST') {
    return json(404, { status: 'not_found' }, origin, allowedOrigins);
  }
  if (!origin || !allowedOrigins.includes(origin)) {
    return json(403, { status: 'forbidden' }, origin, allowedOrigins);
  }

  const contentType = request.headers.get('Content-Type') || '';
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (!contentType.toLowerCase().startsWith('application/json') || contentLength > 12_000) {
    return json(400, { status: 'invalid' }, origin, allowedOrigins);
  }

  let input;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 12_000) return json(400, { status: 'invalid' }, origin, allowedOrigins);
    input = JSON.parse(rawBody);
  } catch {
    return json(400, { status: 'invalid' }, origin, allowedOrigins);
  }

  const email = clean(input.email, 254).toLowerCase();
  const consentVersion = clean(input.consentVersion, 80);
  const source = clean(input.source, 80);
  const startedAt = Number(input.formStartedAt);
  const elapsed = Date.now() - startedAt;
  const canonicalConsentText = clean(env.CONSENT_TEXT, 500);
  const canonicalConsentVersion = clean(env.CONSENT_VERSION, 80);

  if (!EMAIL_PATTERN.test(email) || input.consent !== true || !Number.isFinite(startedAt)) {
    return json(400, { status: 'invalid' }, origin, allowedOrigins);
  }

  // Return the same neutral response for obvious automation so the endpoint
  // does not teach bots how they were detected.
  if (clean(input.website, 120) || elapsed < 1500 || elapsed > 86_400_000) {
    return json(202, { status: 'pending' }, origin, allowedOrigins);
  }

  const listId = numberSetting(env.BREVO_LIST_ID);
  const templateId = numberSetting(env.BREVO_DOI_TEMPLATE_ID);
  const confirmationUrl = clean(env.BREVO_CONFIRMATION_URL, 500);
  if (
    !env.BREVO_API_KEY || !listId || !templateId || !confirmationUrl ||
    !canonicalConsentText || !canonicalConsentVersion || !env.RATE_LIMIT_SALT ||
    !env.SUBSCRIBE_EMAIL_RATE_LIMITER || !env.SUBSCRIBE_NETWORK_RATE_LIMITER
  ) {
    return json(503, { status: 'service_error' }, origin, allowedOrigins);
  }
  if (consentVersion !== canonicalConsentVersion) {
    return json(400, { status: 'invalid' }, origin, allowedOrigins);
  }

  const networkIdentifier = clean(request.headers.get('CF-Connecting-IP'), 80);
  if (!networkIdentifier) return json(503, { status: 'service_error' }, origin, allowedOrigins);

  const [emailKey, networkKey] = await Promise.all([
    hashIdentifier(email, env.RATE_LIMIT_SALT),
    hashIdentifier(networkIdentifier, env.RATE_LIMIT_SALT)
  ]);
  const [emailLimit, networkLimit] = await Promise.all([
    env.SUBSCRIBE_EMAIL_RATE_LIMITER.limit({ key: emailKey }),
    env.SUBSCRIBE_NETWORK_RATE_LIMITER.limit({ key: networkKey })
  ]);
  if (!emailLimit.success || !networkLimit.success) return rateLimited(origin, allowedOrigins);

  const attributes = {
    SIGNUP_SOURCE: source,
    CONSENT_TEXT: canonicalConsentText,
    CONSENT_VERSION: canonicalConsentVersion,
    CONSENT_TIME: new Date().toISOString()
  };
  ATTRIBUTION_FIELDS.forEach((field) => {
    const value = clean(input[field], 160);
    if (value) attributes[field.toUpperCase()] = value;
  });

  let brevoResponse;
  try {
    brevoResponse = await fetchImpl('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'api-key': env.BREVO_API_KEY
      },
      body: JSON.stringify({
        email,
        includeListIds: [listId],
        redirectionUrl: confirmationUrl,
        templateId,
        attributes
      })
    });
  } catch {
    return json(503, { status: 'service_error' }, origin, allowedOrigins);
  }

  if (brevoResponse.ok) return json(202, { status: 'pending' }, origin, allowedOrigins);

  const errorBody = clean(await brevoResponse.text().catch(() => ''), 1000).toLowerCase();
  if (brevoResponse.status === 400 && /already|exist|duplicate/.test(errorBody)) {
    return json(409, { status: 'duplicate' }, origin, allowedOrigins);
  }
  if (brevoResponse.status === 400) return json(400, { status: 'invalid' }, origin, allowedOrigins);
  return json(503, { status: 'service_error' }, origin, allowedOrigins);
}

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  }
};
