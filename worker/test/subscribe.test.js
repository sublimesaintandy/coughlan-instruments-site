import assert from 'node:assert/strict';
import test from 'node:test';
import { handleRequest } from '../src/index.js';

const origin = 'https://coughlaninstruments.com';
const allow = { limit: async () => ({ success: true }) };
const env = {
  ALLOWED_ORIGINS: `${origin},http://localhost:4173`,
  BREVO_API_KEY: 'test-secret',
  BREVO_LIST_ID: '42',
  BREVO_DOI_TEMPLATE_ID: '84',
  BREVO_CONFIRMATION_URL: 'https://coughlaninstruments.com/confirmed/',
  CONSENT_TEXT: 'I agree to receive occasional Radial Field launch emails from Andrew Coughlan, operating Coughlan Electronic Instruments. I can withdraw my consent and unsubscribe at any time.',
  CONSENT_VERSION: '2026-08-12.v1',
  RATE_LIMIT_SALT: 'test-rate-limit-salt',
  SUBSCRIBE_EMAIL_RATE_LIMITER: allow,
  SUBSCRIBE_NETWORK_RATE_LIMITER: allow
};

const validBody = (overrides = {}) => ({
  email: 'listener@example.com',
  consent: true,
  consentVersion: '2026-08-12.v1',
  formStartedAt: Date.now() - 4000,
  website: '',
  source: 'prelaunch_landing_page_v2',
  utm_source: 'studio-test',
  ...overrides
});

const request = (body = validBody(), requestOrigin = origin) => new Request('https://api.coughlaninstruments.com/subscribe', {
  method: 'POST',
  headers: { Origin: requestOrigin, 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.42' },
  body: JSON.stringify(body)
});

test('creates a double-opt-in request without exposing the API key', async () => {
  let captured;
  const response = await handleRequest(request(), env, async (url, options) => {
    captured = { url, options };
    return new Response('', { status: 201 });
  });
  assert.equal(response.status, 202);
  assert.doesNotMatch(await response.clone().text(), /test-secret/);
  assert.deepEqual(await response.json(), { status: 'pending' });
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin);
  assert.equal(captured.url, 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation');
  assert.equal(captured.options.headers['api-key'], 'test-secret');
  const body = JSON.parse(captured.options.body);
  assert.deepEqual(body.includeListIds, [42]);
  assert.equal(body.templateId, 84);
  assert.equal(body.attributes.UTM_SOURCE, 'studio-test');
  assert.equal(body.attributes.CONSENT_TEXT, env.CONSENT_TEXT);
  assert.equal(body.attributes.CONSENT_VERSION, env.CONSENT_VERSION);
});

test('rejects invalid email and missing consent before contacting Brevo', async () => {
  let calls = 0;
  const response = await handleRequest(request(validBody({ email: 'not-an-email', consent: false })), env, async () => {
    calls += 1;
  });
  assert.equal(response.status, 400);
  assert.equal(calls, 0);
  assert.deepEqual(await response.json(), { status: 'invalid' });
});

test('neutralises honeypot and too-fast submissions', async () => {
  let calls = 0;
  const fakeFetch = async () => { calls += 1; };
  const honeypot = await handleRequest(request(validBody({ website: 'bot.example' })), env, fakeFetch);
  const tooFast = await handleRequest(request(validBody({ formStartedAt: Date.now() })), env, fakeFetch);
  assert.equal(honeypot.status, 202);
  assert.equal(tooFast.status, 202);
  assert.equal(calls, 0);
});

test('blocks unapproved origins', async () => {
  const response = await handleRequest(request(validBody(), 'https://example.net'), env, async () => new Response('', { status: 201 }));
  assert.equal(response.status, 403);
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), null);
});

test('blocks requests with no browser origin', async () => {
  const noOriginRequest = new Request('https://api.coughlaninstruments.com/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.42' },
    body: JSON.stringify(validBody())
  });
  const response = await handleRequest(noOriginRequest, env, async () => new Response('', { status: 201 }));
  assert.equal(response.status, 403);
});

test('rejects oversized request bodies even without a content-length header', async () => {
  const oversizedRequest = new Request('https://api.coughlaninstruments.com/subscribe', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...validBody(), padding: 'x'.repeat(13_000) })
  });
  const response = await handleRequest(oversizedRequest, env, async () => new Response('', { status: 201 }));
  assert.equal(response.status, 400);
});

test('maps duplicate and provider failures to safe client states', async () => {
  const duplicate = await handleRequest(request(), env, async () => new Response('{"message":"Contact already exists"}', { status: 400 }));
  const unavailable = await handleRequest(request(), env, async () => new Response('upstream error', { status: 500 }));
  assert.equal(duplicate.status, 409);
  assert.deepEqual(await duplicate.json(), { status: 'duplicate' });
  assert.equal(unavailable.status, 503);
  assert.deepEqual(await unavailable.json(), { status: 'service_error' });
});

test('rejects stale consent versions and ignores browser-supplied wording', async () => {
  const stale = await handleRequest(request(validBody({ consentVersion: 'old-version' })), env, async () => new Response('', { status: 201 }));
  assert.equal(stale.status, 400);

  let submittedBody;
  const accepted = await handleRequest(request(validBody({ consentText: 'browser wording must be ignored' })), env, async (_url, options) => {
    submittedBody = JSON.parse(options.body);
    return new Response('', { status: 201 });
  });
  assert.equal(accepted.status, 202);
  assert.equal(submittedBody.attributes.CONSENT_TEXT, env.CONSENT_TEXT);
});

test('enforces per-email and per-network production rate limits', async () => {
  const denied = { limit: async () => ({ success: false }) };
  const limitedEnv = { ...env, SUBSCRIBE_EMAIL_RATE_LIMITER: denied };
  const response = await handleRequest(request(), limitedEnv, async () => new Response('', { status: 201 }));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get('Retry-After'), '60');
  assert.deepEqual(await response.json(), { status: 'rate_limited' });
});

test('returns service error when configuration is incomplete', async () => {
  const response = await handleRequest(request(), { ALLOWED_ORIGINS: origin }, async () => new Response('', { status: 201 }));
  assert.equal(response.status, 503);
});
