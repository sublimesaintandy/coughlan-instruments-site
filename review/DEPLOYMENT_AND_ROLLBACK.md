# Approval, deployment and rollback

## Preserved live baseline

The current live site is preserved at `main` commit `62807005663cc0cd47f906ceea8fefb2122f6733`. That commit predates every landing-page v2 implementation change and is the rollback point.

The implementation is isolated on `work-handoff/prelaunch-landing-page-v2` and draft PR #1. Do not merge, publish the Worker, change DNS, or deploy the static site until the owner explicitly approves deployment.

## Deployment sequence after approval

1. Resolve every item under “Blocked before deployment” in the review checkpoint.
2. Re-run automated tests, site validation, responsive browser checks and performance/accessibility audits on the exact approved commit.
3. Create the Brevo list and double-opt-in template; configure the approved sender and reply address.
4. Add Worker configuration through the deployment environment and store `BREVO_API_KEY` as an encrypted secret. Never add secret values to files or command history.
5. Deploy the Worker to the approved API hostname, confirm its TLS certificate and allowed-origin policy, then complete the controlled double-opt-in and unsubscribe test.
6. Replace or remove the review-only video slot. Confirm the 1200 × 630 social card is approved.
7. Merge draft PR #1 only after explicit approval, allowing the existing static-site publication route to update the public site.
8. Smoke-test the public page, all four audio controls, Privacy, Contact, social metadata and registration states without triggering any unrelated campaign.

Cloudflare’s configuration and secret-handling references: [Worker configuration](https://developers.cloudflare.com/workers/wrangler/configuration/) and [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/).

## Rollback

If a release issue appears, restore the exact public files from baseline commit `62807005663cc0cd47f906ceea8fefb2122f6733` in a new reviewed rollback commit and publish that commit through the same static-site route. Do not rewrite shared history.

Separately disable or roll back the Worker route if signup processing is unsafe, while leaving the live page in a clear service-error state. Revoking or rotating the Brevo API key is the immediate containment step if a credential is suspected to be compromised.

After rollback, verify the domain, holding page, CNAME, favicons and TLS response, then record the incident and required corrective work before attempting another release.
