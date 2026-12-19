# Francesca e Daniele: wedding site (fe)

SvelteKit, fully prerendered with `adapter-static`, served by Cloudflare Workers static assets.

## Develop

Use the Node version in `.nvmrc`.

- `npm run dev`: dev server
- `npm run check`: type and Svelte checks
- `npm run build`: static site in `build/`
- `npm run cf:preview`: build, then serve `build/` with the real Cloudflare routing (404 page, headers)

## Deploy

`.github/workflows/deploy.yml` builds on every push and pull request.

- Push to `main`: deploys the `francesca-daniele` Worker (config in `wrangler.jsonc`).
- Pull request from this repo: uploads a preview version and comments its `pr-<n>-…workers.dev` URL.

Repository settings the workflow needs:

- secret `CLOUDFLARE_API_TOKEN`: token from the "Edit Cloudflare Workers" template, scoped to the account
- variable `CLOUDFLARE_ACCOUNT_ID`: not secret

Keep `compatibility_date` in `wrangler.jsonc` no later than the installed `workerd` supports, or `wrangler dev` refuses to start.

