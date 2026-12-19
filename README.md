# w8lbz.github.io

A preview of the new website for the Sandusky Radio Experimental League (W8LBZ). The official site is still
https://w8lbz.org/; this one is `noindex` and shows a "preview" banner until the domain moves here
(`pilot` in `src/data/club.ts`). Plan and open questions: jflattery/project-notes#421.

Built with [Astro](https://astro.build). Every push to `main` builds the site and deploys it to GitHub Pages
(`.github/workflows/deploy.yml`).

## Editing

- **Page text** is in `src/pages/*.md` (About, Get Licensed, Join, Links). Edit them in GitHub's web editor and open a PR.
- **Repeaters, nets, meeting times and social links** are in `src/data/club.ts`; the home, Repeaters and Events pages read them from there.
- **Photos** go in `src/assets/photos/`; they're resized and converted automatically.
- **Colors** in `src/styles/site.css` use the same variable names and values as the minutes app's theme
  (minutes.w8lbz.org `/brand/theme.css`). Change both together.

To preview on your own computer: `npm install`, then `npm run dev`, and open http://localhost:4321.

## Old addresses

- `/uvstudio/...` forwards to UV Studio+ at https://ko4cgq.github.io/uvstudio-plus/ (`public/uvstudio/`, and the script
  in `src/pages/404.astro`). `public/uvstudio/sw.js` removes the old offline copy from browsers that installed the app.
- The old w8lbz.org page addresses (`/about-w8lbz` and so on) redirect to the new pages (`astro.config.mjs`).
