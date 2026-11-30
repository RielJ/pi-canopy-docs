# pi-canopy docs

The documentation site for [pi-canopy](https://github.com/RielJ/pi-canopy), a web app for running
many Pi coding agents on your own machine. It's live at <https://canopy.rielj.xyz>.

The site is built with [Astro Starlight](https://starlight.astro.build). Vercel deploys `main` on
every push.

## Work on it

You need [Bun](https://bun.sh) and Node.js 24. Bun installs the packages and runs the scripts; Astro
itself runs on Node.

```sh
bun install
bun run dev       # http://localhost:4321
bun run build     # builds to dist/ and checks every internal link
bun run preview   # serves dist/
bun run lint      # oxlint
bun run fmt       # oxfmt; formats code and CSS, not Markdown
bun run check     # lint, format check and build, as CI would
```

`bun run build` fails on a broken internal link or `#anchor`, through
[starlight-links-validator](https://github.com/HiDeoo/starlight-links-validator). Links to `/demo/`
are not checked, because Astro doesn't build that path (see below).

## Layout

| Path | What it is |
| --- | --- |
| `src/content/docs/` | The pages, in four folders: `start/`, `concepts/`, `phone/` and `reference/`. Each folder is one sidebar group, and the sidebar lists its pages by their `sidebar.order`. The file path is the URL: `concepts/trees.md` is `/concepts/trees/`. |
| `src/pages/index.astro` | The home page. It is a plain Astro page, not a Starlight one. |
| `astro.config.mjs` | The sidebar, the share-card meta tags, and the site settings. |
| `src/styles/tokens.css` | The colours and fonts, shared by the home page and the docs. They come from pi-canopy's `packages/web/src/app/index.css`. |
| `src/styles/custom.css` | Starlight overrides: layout, code panels, tables, screenshots. |
| `src/assets/fonts/` | Geist and JetBrains Mono (latin and latin-ext), with their licences. |
| `src/assets/screens/` | Screenshots used by the pages, through the `Shot` component. |
| `public/media/` | The demo video on the home page. |
| `public/og.png` | The share image. `og/` has its source; see [og/README.md](og/README.md). |
| `vercel.json` | The `/demo/` rewrite. |

## The live demo

`/demo/` is not part of this site. `vercel.json` proxies `/demo` and `/demo/*` to the
`pi-canopy-demo` Vercel project (`https://pi-canopy-demo.vercel.app/demo/`). That project is the
pi-canopy web app built against mock data, and `just demo-deploy` in the pi-canopy repo builds and
deploys it. No agents run in the demo.

## Keep the docs in step with the app

The pi-canopy README covers what the app is and how to start it. This site is the reference for
everything else. When a pi-canopy change renames a command, a config key or a default, update the
page here in the same week.
