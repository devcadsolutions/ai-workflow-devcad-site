# Production deployment: ai.devcad.tech

## Automatic deploys from GitHub

The site is deployed by `.github/workflows/deploy-ai.yml` in `devcadsolutions/devcad-site`, which holds the VPS secrets. Every hour it checks this repo's `main`; if a commit isn't live yet it runs `npm ci`, `npm run lint`, `npm test` and `npm run build:static`, stages the files next to the folder mounted into `devcad-ai`, installs `deploy/nginx.conf` into the container (after testing it with `nginx -t` in a throwaway container of the same image), restarts only `devcad-ai`, and checks the home page, its assets, the section pages and the security headers. If a check fails it puts back the previous files and nginx config. The 3 newest previous releases are kept as `ai-practical-public.prev-*`, and the live commit is recorded in `ai-practical-public.deployed-sha`.

To deploy right away, or to test without changing the live site, run "Deploy ai.devcad.tech to VPS" by hand from devcad-site's Actions tab (with the `dry_run` box for a test). This repo's own `deploy-vps.yml` is kept only for reference and runs by hand; don't add VPS secrets here.

## Live target

- Public URL: `https://ai.devcad.tech/`
- VPS container: `devcad-ai` (`nginx:alpine`)
- Container mount: `/root/.hermes/domain-staging/ai-practical-public` → `/usr/share/nginx/html` (read-only)
- Traefik route: `Host(`ai.devcad.tech`)`, `websecure`, TLS resolver `letsencrypt`, service port 80, shared `bridge` network
- The main site is isolated in `devcad-main`; do not change its mount or restart Traefik for this site.

## Current release

- Git revision: `66cc737` (includes the actual-case-study carousel and removes the overlay disclaimer)
- Build: `npm run build:static` (Vite build, then `scripts/prerender.ts` writes one pre-rendered page per section plus `sitemap.xml`, `robots.txt` and `404.html`, then `scripts/precompress.mjs` writes `.gz` copies). Optional settings (`VITE_CONTACT_EMAIL`, `VITE_FORM_ENDPOINT`, `VITE_PLAUSIBLE_DOMAIN`) are described in `.env.example`.
- Public root canonical: `https://ai.devcad.tech/`
- Files were staged and checked against SHA-256 before promotion. The 21-file public manifest matched after deployment; HTTPS returned 200, HTTP redirected to HTTPS, and the main site `https://devcad.tech/` remained 200.
- Mobile rendering was checked at 390 px; the case-study carousel and matching detail opened without horizontal overflow, and the requested disclaimer text is absent.
- Previous release retained at `/root/.hermes/domain-staging/ai-practical-public.incoming-66cc737` for rollback.

## Business details

Booking link, pilot starting price, owner photo, your own AI project and the
privacy-notice retention period live in `src/content/business.ts`. Empty
values are hidden on the site; fill them in and rebuild. The privacy notice
(`/privacy/`, `src/content/privacy.ts`) adapts to whether `VITE_FORM_ENDPOINT`
and `VITE_PLAUSIBLE_DOMAIN` are set, so rebuild after changing either.

## nginx config

The deploy installs `deploy/nginx.conf` on every run, so the manual steps below are only needed if you'd rather mount it. The container must use `deploy/nginx.conf`, which adds gzip, cache headers,
security headers (HSTS, CSP and others), the section URLs (`/workflows/`,
`/case-studies/`, `/about/`, `/services/`, `/faq/`, `/contact/`) and a real 404 page.

1. Copy `deploy/nginx.conf` to the VPS, e.g. `/root/.hermes/domain-staging/devcad-ai-nginx.conf`.
2. Recreate only `devcad-ai` with one extra read-only mount:
   `-v /root/.hermes/domain-staging/devcad-ai-nginx.conf:/etc/nginx/conf.d/default.conf:ro`
   (keep the existing html mount, Traefik labels and network unchanged).
3. Check: `docker exec devcad-ai nginx -t`, then
   `curl -sI -H 'Accept-Encoding: gzip' https://ai.devcad.tech/` shows `content-encoding: gzip`,
   `strict-transport-security` and `cache-control`, and `https://ai.devcad.tech/faq/` returns 200.

The config uses `add_header_inherit merge`, which needs nginx 1.29.3 or newer
(the current `nginx:alpine` image is fine). If you add a third-party script or
form service, add its host to the Content-Security-Policy line.

## Updating or rolling back

1. Build from the approved project revision and stage files in a unique sibling directory under `/root/.hermes/domain-staging/`.
2. Compare every staged file with the local SHA-256 manifest before promotion.
3. Atomically exchange the staged directory with `/root/.hermes/domain-staging/ai-practical-public` using `renameat2(RENAME_EXCHANGE)`. This preserves the Docker mount path and leaves the prior release in the staging directory.
4. Restart only `devcad-ai` so the bind mount is refreshed. Verify the container-served index hash and public HTTPS file hashes before cleanup.
5. If verification fails, exchange the retained prior directory back with the mount path and restart only `devcad-ai`.

Do not modify the shared Traefik container or the `devcad-main` mount for this deployment.
