# Project collection homepage

Static homepage for https://arizzi74.github.io/. Plain HTML, CSS, and a small progressive-enhancement script; no build step or runtime dependencies. All projects and links remain available without JavaScript.

## Preview

From this directory, run `python3 -m http.server 8000` and visit http://localhost:8000.

## Publish

The root user site lives in the **arizzi74/arizzi74.github.io** repository. GitHub Pages publishes from the root of the `main` branch.

Push changes to `main` to publish automatically. GitHub's **pages build and deployment** workflow handles deployment; no custom build workflow is needed.

The `.nojekyll` file keeps this a plain static site. Existing project sites retain their own paths, including `/Smart-Stage/` and `/Twarm/`.

## Update projects

Edit the project cards in `index.html`. Set `data-category` to `software` or `hardware`; label forks with the existing fork badge. Projects with a website have both website and repository links. All others link directly to their repository. When adding or removing projects, update their visible index numbers in the HTML as well.

The collection includes 12 projects, including two forks. The homepage repository is omitted from the project cards.

The [Perilune website](https://arizzi74.github.io/perilune/) and [game](https://arizzi74.github.io/perilune/play/) live in this repository under `perilune/`. Build them in the [source repository](https://github.com/arizzi74/Perilune) with `npm ci` and `npm run build:site`. Copy the contents of `dist-site/` into `perilune/`. Keep the account homepage, its other projects and the root `.nojekyll` file in place. The project card reuses the in-game capture at `perilune/images/orbit-1280.webp`. The combined Pages site must stay below [the 1 GB limit](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Design and assets

The visual style matches the Twarm project site: charcoal backgrounds and panels, lime accents, green status indicators, and the same text, muted-text, and border colors. Headings and body copy share Twarm's local system sans-serif stack and heading weights; technical labels use its monospace stack. Rounded panels, buttons, and keyboard focus outlines follow the same treatment. The collection keeps its alternating screenshot features and numbered repository entries, with project-focused copy. Screenshots are local copies from the project websites and show sample data:

- `assets/smart-stage.png`: https://arizzi74.github.io/Smart-Stage/assets/admin.png
- `assets/smart-stage-remote.png`: https://arizzi74.github.io/Smart-Stage/assets/remote.png
- `assets/twarm.png`: https://arizzi74.github.io/Twarm/assets/screenshots/webui-desktop.png — actual Twarm WebUI with fictional demo sessions, copied from the Twarm project site assets on 2026-11-14.

Twarm is a coding agent control hub. Its 0.7.33 card presents current Codex and Claude Code support through dedicated workers, with session switching, reported usage, and web or Telegram access across servers. It distinguishes Codex steering from queued Claude follow-ups; shared local terminal attachment and project archive/restore are Codex features. The card links to the 0.7.33 release and the Twarm website for installation and provider details. Context visibility helps users manage their workflow; it does not imply automatic token savings.

No external fonts, analytics, client-side API calls, or third-party scripts are required.

## Legacy project links

The `MACT/` and `Codex-Telegram-Gateway/` folders forward historical project-site
URLs to `/Twarm/`. The root 404 page preserves deeper legacy paths, query strings
and fragments, while leaving unrelated missing URLs as a regular not-found page.
These routes use the existing user-site Pages deployment; compatibility
repositories retain installer/release forwarding without requiring Pages setup.
