# Contributing to Ahmadreza.dev

For a bug or idea, [open an issue](https://github.com/ahmadreza-log/ahmadreza-log.github.io/issues/new/choose). A short sequence of keystrokes is often the best bug report. Leave personal information out of screenshots and logs.

## Make a change

1. Follow the [local setup](README.md#local-development) and create a branch from `master`.
2. Keep the patch focused. Personal content lives in [src/data](src/data). Keep terminal input inside the browser simulation.
3. Run `npm run build`, then `npm run preview`. Open the URL Vite prints.
4. Open a pull request against `master`. Include the steps someone else can use to verify the change.

## Check the affected behavior

| Area | Quick check |
| --- | --- |
| Terminal | Type `proj`, press Tab and Enter, recall it with ↑, then clear with Ctrl+L. The header should stay put. |
| Layout | Try a narrow phone and a wide desktop. Expand a project and check that long lines wrap. |
| Effects | Enable reduced motion, refresh, and confirm the prompt remains usable. |
| Hidden commands | Check the developer console, then confirm the command stays out of `help` and Tab completion. |

GitHub Actions runs the production build on pull requests. Merging into `master` triggers publication.
