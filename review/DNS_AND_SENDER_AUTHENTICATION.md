# Launch-list configuration and sender authentication

## Configuration names

Only names are documented here. No secret values, production IDs or account data belong in the repository.

- `BREVO_API_KEY` — encrypted Worker secret.
- `BREVO_LIST_ID` — Brevo list receiving confirmed contacts.
- `BREVO_DOI_TEMPLATE_ID` — double-opt-in confirmation-template ID.
- `BREVO_CONFIRMATION_URL` — `confirmed/` destination after confirmation.
- `ALLOWED_ORIGINS` — comma-separated public site origins accepted by the Worker.
- `CONSENT_TEXT` — canonical consent statement recorded by the Worker.
- `CONSENT_VERSION` — canonical version accepted by the Worker and displayed by the page.
- `RATE_LIMIT_SALT` — encrypted high-entropy Worker secret used to pseudonymise rate-limit identifiers.
- `SUBSCRIBE_EMAIL_RATE_LIMITER` — Cloudflare binding limited to three requests per 60 seconds per pseudonymised address.
- `SUBSCRIBE_NETWORK_RATE_LIMITER` — Cloudflare binding limited to 20 requests per 60 seconds per pseudonymised network address.

The Brevo confirmation template must use `updates@coughlaninstruments.com` as sender and `hello@coughlaninstruments.com` as reply address. The list and template must exist before a live end-to-end test.

Create the following contact attributes in Brevo before enabling the form: `SIGNUP_SOURCE`, `CONSENT_TEXT`, `CONSENT_VERSION`, `CONSENT_TIME`, `UTM_SOURCE`, `UTM_MEDIUM`, `UTM_CAMPAIGN`, `UTM_CONTENT` and `UTM_TERM`. Their values are supplied server-side; none are credentials.

## DNS records and verification

Use the exact record names and values generated inside the Coughlan Brevo account. Do not copy example values into production.

1. Add and verify the Brevo ownership code (TXT).
2. Add the account-generated DKIM record: one TXT record or the two CNAME records offered by the account.
3. Keep exactly one DMARC TXT record for the sending domain, including an aggregate-reporting address. Begin with an appropriate monitored policy and strengthen it only after valid mail streams have been checked.
4. Review the existing SPF record. Brevo’s current shared-infrastructure authentication flow does not require a Brevo SPF or MX record; those are supplied for dedicated-IP setups. Never publish a second SPF record—merge authorised senders into the existing single record if a future configuration requires it.
5. Wait for DNS propagation, then use Brevo’s domain screen to verify the ownership code, DKIM and DMARC. Do not describe the sender as authenticated until Brevo reports success.
6. Send a test confirmation and inspect message headers for `dkim=pass`, `dmarc=pass` and expected alignment before any campaign sending.

Official reference: [Brevo domain authentication](https://help.brevo.com/hc/en-us/articles/12163873383186-Authenticate-your-domain-with-Brevo-Brevo-code-DKIM-DMARC).

## End-to-end approval test

After secrets and non-secret configuration are set in the Worker environment:

1. Register a controlled test address through the public-origin form.
2. Confirm that the address is not added to the confirmed list before the link is clicked.
3. Inspect sender and reply addresses, copy, privacy link and authentication headers.
4. Follow the link and confirm redirection to `/confirmed/`.
5. Verify that the confirmed contact contains source, consent timestamp and any supplied UTM attributes.
6. Re-submit the same address and confirm the duplicate/pending state remains clear and does not expose provider details.
7. Use the unsubscribe link in a test launch-list message and confirm the address is suppressed.

The exact controlled procedure, rate-protection checks and retention preparation are in `END_TO_END_TEST_PLAN.md`. Execution is intentionally held at the review checkpoint because no live account credentials, Worker publication or DNS changes were authorised.
