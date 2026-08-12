# Controlled confirmation and unsubscribe test

This is the prepared production runbook for the Radial Field launch list. It contains names and checks only—never credentials, API keys, account-generated DNS values or private test addresses. It must not be executed until the owner approves the exact deployment commit and the associated controlled test.

## Server-controlled configuration

The Worker, not the browser, is authoritative for the consent statement stored with a contact. The browser supplies only `CONSENT_VERSION`; the Worker rejects a stale or unknown version and writes its own `CONSENT_TEXT`, `CONSENT_VERSION` and server timestamp to Brevo.

Configure these encrypted Worker secrets through the approved Cloudflare secret interface:

- `BREVO_API_KEY`
- `RATE_LIMIT_SALT` — a new high-entropy value used only to pseudonymise rate-limit keys

Configure these non-secret Worker values in the deployment environment:

- `BREVO_LIST_ID`
- `BREVO_DOI_TEMPLATE_ID`
- `BREVO_CONFIRMATION_URL` — `https://coughlaninstruments.com/confirmed/`
- `ALLOWED_ORIGINS` — `https://coughlaninstruments.com,https://www.coughlaninstruments.com` only if both hosts are intentionally served
- `CONSENT_TEXT`
- `CONSENT_VERSION`

Bind `SUBSCRIBE_EMAIL_RATE_LIMITER` at three requests per 60 seconds and `SUBSCRIBE_NETWORK_RATE_LIMITER` at 20 requests per 60 seconds. The Worker requires a browser `Origin`, a Cloudflare network address, a matching consent version, the honeypot to remain empty and a plausible completion time. It returns a neutral response to bot-shaped submissions and never exposes provider details or secrets to the browser.

## Brevo preparation

1. Create a dedicated Radial Field confirmed-contact list and a double-opt-in template.
2. Set the sender to `updates@coughlaninstruments.com` and reply address to `hello@coughlaninstruments.com` only after the sending domain is authenticated.
3. Create `SIGNUP_SOURCE`, `CONSENT_TEXT`, `CONSENT_VERSION`, `CONSENT_TIME`, `UTM_SOURCE`, `UTM_MEDIUM`, `UTM_CAMPAIGN`, `UTM_CONTENT` and `UTM_TERM` contact attributes.
4. Make the template identify Andrew Coughlan operating Coughlan Electronic Instruments, link the Privacy notice and explain that the recipient must confirm before joining.
5. Include Brevo's functional unsubscribe link in every later launch-list template.
6. Set the operational cleanup for unconfirmed requests to no more than 30 days and document the result of each cleanup review.

## DNS and route preparation

1. Copy the ownership, DKIM and DMARC records shown in the actual Brevo account; never use example values.
2. Confirm that only one SPF record and one DMARC record exist before proposing any edit.
3. Stage the Worker custom-domain or route mapping for the form endpoint without activating it.
4. Check the TLS certificate, allowed-origin value and confirmation URL before the controlled submission.
5. Do not publish a DNS change, Worker route or Worker version until explicit approval.

## Controlled test after approval

1. Deploy the approved Worker/configuration and verify both rate-limit bindings without exposing their salt.
2. Submit one owner-controlled test address from the final public origin.
3. Confirm the address is not in the confirmed list before the double-opt-in link is followed.
4. Inspect the message identity, reply address, Privacy link and authentication results (`dkim=pass`, `dmarc=pass` and expected alignment).
5. Follow the link; confirm `/confirmed/` and the server-recorded consent wording, version, time, source and supplied campaign tags.
6. Re-submit the same address and confirm the safe duplicate/pending state.
7. Trigger the per-email limit and confirm a clear retry response; do not intentionally exhaust the shared-network limit.
8. Send only the approved test launch-list message, follow its unsubscribe link and verify the contact is no longer marketable and appears in the appropriate suppression state.
9. Remove the controlled test contact if removal does not defeat the suppression verification, record the results, and stop before any wider sending.

Any failed identity, authentication, consent, confirmation, suppression or rate-protection check is a release blocker and requires rollback of the Worker route before another attempt.
