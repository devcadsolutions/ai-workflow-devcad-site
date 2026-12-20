# Production deployment: ai.devcad.tech

## Automatic deploys from GitHub

`.github/workflows/deploy-vps.yml` builds the site (`VITE_STATIC_SITE=true npm run build`) on every push to `main`, or by hand from the Actions tab, and deploys it to the `devcad-ai` container: it stages the files next to the mounted folder, swaps them in, restarts only `devcad-ai`, checks `https://ai.devcad.tech/` and its assets, and swaps the previous release back if a check fails. The 3 newest previous releases are kept as `ai-practical-public.prev-*`.

It needs the repository secrets `VPS_HOST`, `VPS_USER` and `VPS_SSH_KEY` (the same values as in `devcad-site`). Until they are set, the run skips the deploy and finishes green.

## Live target

- Public URL: `https://ai.devcad.tech/`
- VPS container: `devcad-ai` (`nginx:alpine`)
- Container mount: `/root/.hermes/domain-staging/ai-practical-public` → `/usr/share/nginx/html` (read-only)
- Traefik route: `Host(`ai.devcad.tech`)`, `websecure`, TLS resolver `letsencrypt`, service port 80, shared `bridge` network
- The main site is isolated in `devcad-main`; do not change its mount or restart Traefik for this site.

## Current release

- Git revision: `66cc737` (includes the actual-case-study carousel and removes the overlay disclaimer)
- Build: `VITE_STATIC_SITE=true npm run build`
- Public root canonical: `https://ai.devcad.tech/`
- Files were staged and checked against SHA-256 before promotion. The 21-file public manifest matched after deployment; HTTPS returned 200, HTTP redirected to HTTPS, and the main site `https://devcad.tech/` remained 200.
- Mobile rendering was checked at 390 px; the case-study carousel and matching detail opened without horizontal overflow, and the requested disclaimer text is absent.
- Previous release retained at `/root/.hermes/domain-staging/ai-practical-public.incoming-66cc737` for rollback.

## Updating or rolling back

1. Build from the approved project revision and stage files in a unique sibling directory under `/root/.hermes/domain-staging/`.
2. Compare every staged file with the local SHA-256 manifest before promotion.
3. Atomically exchange the staged directory with `/root/.hermes/domain-staging/ai-practical-public` using `renameat2(RENAME_EXCHANGE)`. This preserves the Docker mount path and leaves the prior release in the staging directory.
4. Restart only `devcad-ai` so the bind mount is refreshed. Verify the container-served index hash and public HTTPS file hashes before cleanup.
5. If verification fails, exchange the retained prior directory back with the mount path and restart only `devcad-ai`.

Do not modify the shared Traefik container or the `devcad-main` mount for this deployment.
