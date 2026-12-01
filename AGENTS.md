# AGENTS.md

## Cursor Cloud specific instructions

This repo is a **Hugo Blox "Academic CV" static site** (Hugo + Hugo Modules + Tailwind CSS
v4 + Pagefind search). Content lives as Markdown/YAML under `content/`, `data/`, and
`config/`. There is **no backend, no database, no automated test suite, and no separate
lint step** — "CI" (`.github/workflows/build.yml`) simply runs a Hugo production build, so a
clean `hugo` build with no `ERROR` lines is the effective test.

### Running / building (see `package.json` scripts)
- Dev server: `pnpm dev` (wraps `hugo server --disableFastRender`) → serves on port `1313`.
- Production build: `pnpm run build` (`hugo --minify` + Pagefind indexing into `public/`).
- Hugo modules are fetched with Go on first build and cached under `~/.cache/hugo_cache`.

### Non-obvious environment gotchas (important)
- **Do not use Hugo 0.162.0**, even though `hugoblox.yaml` / `netlify.toml` pin it. That
  Hugo release has a regression where the `dict` template function with no arguments returns
  a `nil` map, which makes the pinned `blox` module crash (`build_links.html` →
  `$seen.SetInMap ... assignment to entry in nil map`) and the whole site fails to render.
  The environment installs **Hugo Extended 0.163.0** (`/usr/local/bin/hugo`), the minimal
  working release above the broken one. 0.161.0 and 0.164.0 also work.
- **Node must be ≥ 22.15** and must be found *before* `/exec-daemon/node`. Hugo's Tailwind
  CSS v4 pipeline installs a Node ESM resolver hook that calls `module.registerHooks`, an
  API added in Node 22.15.0; the base image's `/exec-daemon/node` is 22.14.0 and shadows
  everything on `PATH`, so Hugo build fails with
  `does not provide an export named 'registerHooks'`. This is handled by `~/.bashrc`, which
  prepends the nvm-default Node (`v22.22.2`, which also carries `pnpm@10.14.0`) ahead of
  `/exec-daemon/node`. If a build hits the `registerHooks` error, confirm `which node` is the
  nvm one, not `/exec-daemon/node`.

### Notes
- `pnpm install` prints an "Ignored build scripts: @parcel/watcher" warning — harmless;
  Pagefind ships its own prebuilt binary and works without it.
- Editing content is hot-reloaded by `pnpm dev`; adding a Markdown file under `content/`
  makes a new page appear live.
