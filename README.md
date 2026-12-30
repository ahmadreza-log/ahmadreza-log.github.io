# Ahmadreza.dev  ▌

[**Open the live terminal ↗**](https://ahmadreza-log.github.io/) · [Run locally](#local-development) · [Contribute](CONTRIBUTING.md)

[![Publish portfolio](https://github.com/ahmadreza-log/ahmadreza-log.github.io/actions/workflows/pages.yml/badge.svg?branch=master)](https://github.com/ahmadreza-log/ahmadreza-log.github.io/actions/workflows/pages.yml)

I'm Ahmadreza Ebrahimi, a web designer and developer based in Tehran. I put my work inside a browser terminal, gave it a clock set to my city, and left a cat in charge of the keyboard.

[![Green terminal with a Tehran clock, four service panels, a command guide and a pixel cat sitting on a CRT](.github/terminal.png)](https://ahmadreza-log.github.io/)

## A 30-second tour

Open the site, type `proj`, then press **Tab** and **Enter**. Expand a project to see what I built and which tools I used. Press **↑** to recall the command or **Ctrl+L** to clear the output.

| At the prompt | What you'll find |
| --- | --- |
| `whoami` | My background and availability |
| `xp` or `experience` | A vertical timeline of my work |
| `skills` · `services` | My toolkit and what I do with it |
| `contact` · `socials` · `resume` | Ways to reach me and my résumé |
| `sound` | Toggle keyboard clicks, muted on first visit |
| `help` | The public command list |

<details>
<summary>A note slipped under the keyboard</summary>

```text
   /\_/\     One crown went missing on the night shift.
  ( o.o )    The favicon was the last to see it.
   > ^ <     Start with View Page Source.
```

</details>

## Local development

Use **Node.js 24** and npm to match the GitHub Actions build.

```sh
git clone https://github.com/ahmadreza-log/ahmadreza-log.github.io.git
cd ahmadreza-log.github.io
npm ci
npm run dev
```

Open the URL Vite prints. For subsequent starts, run `npm run dev`. On Windows, if `npm ci` reports an `EPERM` unlink error, stop this project's Vite servers with Ctrl+C before retrying.

## Inside the shell

React and TypeScript handle the command loop. Vite bundles the site with Tailwind CSS and local assets. Commands run in a browser simulation. The site needs no backend, database, or API keys.

| To edit | Open |
| --- | --- |
| Identity, age, availability and prompt | [portfolio.ts](src/data/portfolio.ts) |
| Project order, descriptions, previews and links | [projects.ts](src/data/projects.ts) |
| Experience, clients, counters and résumé | [work.ts](src/data/work.ts) |
| Service panels and skill levels | [services.ts](src/data/services.ts) · [skills.ts](src/data/skills.ts) |
| Contact details and profiles | [contact.ts](src/data/contact.ts) |
| Command handlers and hidden command registry | [Terminal.tsx](src/Terminal.tsx) · [secrets.ts](src/secrets.ts) |

**Add a project.** Duplicate an entry in `projects`. Set `name`, `description` and `stack`. Add HTTPS links for `live` and `github` when available. For a preview, place the image in `public/` and set `preview` to `./filename.webp`. Array order controls the listing. The first entry opens automatically.

**Replace the artwork.** Use a transparent 6:5 PNG for [the cat](src/cat.png). If its pose changes, realign the ear and tail polygons and the eye, screen and cursor insets in [style.css](src/style.css). The header and favicon share [alien.svg](public/alien.svg). The terminal uses installed Consolas with a locally hosted [Inconsolata fallback](public/Inconsolata-LICENSE.txt).

**Browser storage.** [Preferences](src/preferences.ts), the game high score and up to 100 recognized commands stay in this browser under `ahmadreza_portfolio_preferences_v1`. Clearing the display leaves history intact. Avoid typing private data into the prompt.

## Build and publish

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and writes the static site to `dist/`. Preview serves that build locally.

The [Pages workflow](.github/workflows/pages.yml) builds pull requests and publishes pushes to `master`. To redeploy manually, choose **Actions → Publish portfolio → Run workflow** on `master`. For another static host, upload the contents of `dist/`. Vite uses relative asset paths.
