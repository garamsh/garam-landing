# Deployment

How the site is packaged and what it shares its host with. The code is `Dockerfile`, `next.config.ts` and `.github/workflows/publish.yml`.

## Current decisions

- The site ships as a container image of the Next.js standalone server, listening on port 3000 as a numeric non-root user. It writes nothing it needs, so it runs on a read-only root filesystem.
- A push to `main` publishes `garam-landing/web:0.1.<run number>` to the ECR registry. `garamsh/aurora` declares the repository and the push role, and pins the image it runs by tag and digest.
- `NEXT_PUBLIC_SITE_URL` is fixed when the image is built; the build argument defaults to `https://garam.sh`.
- `garam.sh` is shared with the sign-in and API application. This site is routed `/`, `/en`, `/ko`, `/robots.txt`, `/sitemap.xml`, `/logo.svg`, `/icon.svg`, `/apple-icon.png` and `/landing-assets`, and no other path. A new top-level path needs a route in `garamsh/aurora` before it is reachable.
- `assetPrefix` is `/landing-assets`, because the other application owns `/_next`.

## Rationale

- A static export cannot run `src/proxy.ts`, which redirects `/` by `Accept-Language`, so the image carries a server.

## Open questions

- The other application's pages use the icons at `/icon.svg` and `/apple-icon.png` too. The files are the same today, and nothing checks that they stay so.
