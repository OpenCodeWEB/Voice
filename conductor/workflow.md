# Workflow

## Branching
- **Dev** — default branch, ALL updated code lives here (user directive).
- Production deployment to `vaix.pages.dev` = git push to Dev (Pages project wired to Dev branch).
- No long-lived feature branches; small commits directly to Dev.

## Loop
1. Context first: update `conductor/product.md` when the product intent changes.
2. Spec & Plan: every feature = track in `conductor/tracks.md` with `spec.md` + `plan.md`.
3. Implement: after spec approval, implement + verify.
4. Verify: test in browser at `vaix.pages.dev` (and `wrangler pages dev` locally).
5. Commit convention: `feat: ...` / `fix: ...` / `docs: ...` with a short summary body.

## Deploy
- Cloudflare Pages project `vaix` → production branch `Dev`.
- Push to Dev auto-deploys. `wrangler pages deploy` only for preview/testing.

## Rules
- Never commit secrets (`.dev.vars`, tokens).
- Keep `public/` deployable as-is (static output dir).