# Ahmadreza.dev

Static React + Vite + TypeScript + Tailwind portfolio. Use Node 22.12+ or Node 24 and npm.

## Local development

On Windows, stop all running Vite servers for this project with Ctrl+C before
running `npm ci`. Vite holds native modules such as Lightning CSS open, which
can cause an EPERM unlink error. For everyday starts, just run `npm run dev`.

Run `npm ci` and `npm run dev`. Open the local URL printed by Vite.
Use `npm run build` to type-check and generate the production site in `dist/`.
Use `npm run preview` to test the build locally.

## Personalize

Edit files under `src/data/`. Use `portfolio.ts` for identity, age and availability, `work.ts` for counters, clients, timeline and links, `services.ts` for the hero and terminal descriptions, `skills.ts` for percentages and `contact.ts` for contact details. Age and counters are snapshots of the Vercel profile.

Replace `src/cat.png` with a transparent 6:5 PNG. For different poses, align
the tail and ear polygons and eyes, cursor and screen insets in `src/style.css`.
The favicon and header icon share `public/alien.svg`.

## Terminal checks

Type help. Try proj + Tab, Enter, Arrow Up and Down, Ctrl+L, matrix twice,
meow and clear. Reload to verify history and skip the boot animation.
The last 100 commands stay in this browser's localStorage under shell.history.
Clear removes output only. Avoid entering secrets.

## Deployment

The site uses installed Consolas first and serves Inconsolata from the same host
when needed. See public/Inconsolata-LICENSE.txt for the font license.

GitHub Pages builds and publishes dist on each push to master. For a manual
deployment, open Actions → Publish portfolio → Run workflow.
Alternatively upload the contents of dist to any static HTTPS host.
Vite uses relative URLs so the same build supports project subpaths.

