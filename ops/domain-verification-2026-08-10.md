# COUGHLAN domain verification — 10 August 2026

Automated public verification ran from GitHub Actions at **2026-08-10 13:50:28 UTC** in workflow run `31394941879` and completed successfully.

## DNS

- Apex A records resolved to all four GitHub Pages addresses:
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- Apex AAAA records resolved to all four GitHub Pages IPv6 addresses:
  - `2606:50c0:8000::153`
  - `2606:50c0:8001::153`
  - `2606:50c0:8002::153`
  - `2606:50c0:8003::153`
- `www.coughlaninstruments.com` CNAME resolved to `sublimesaintandy.github.io.`
- The GitHub ownership TXT record remained present.
- Namecheap email-forwarding MX records `eforward1` through `eforward5.registrar-servers.com` were present.
- Root SPF resolved to `v=spf1 include:spf.efwd.registrar-servers.com ~all`.

## Website and TLS

- `http://coughlaninstruments.com` returned **200 OK** from GitHub Pages.
- `https://coughlaninstruments.com` returned **200 OK**.
- `https://www.coughlaninstruments.com` returned **301** to `https://coughlaninstruments.com/`, followed by **200 OK**.
- The Let's Encrypt certificate covered both `coughlaninstruments.com` and `www.coughlaninstruments.com`.
- Certificate validity: **10 August 2026 through 8 November 2026**.
- The live document contained the expected markers: **COUGHLAN**, **Radial Field**, and **Coming soon**.

## Remaining action

GitHub Pages reported the domain as verified and the build as complete, but `https_enforced` was still `false`. Enable **Enforce HTTPS** in repository **Settings → Pages**.

## Email aliases

Test messages were sent to `hello@`, `support@`, and `andrew@coughlaninstruments.com`. No delivery-failure notice was received. Because the sender and forwarding destination were the same Gmail account, a final receipt test should be sent from a different external account before the aliases are marked fully verified.
