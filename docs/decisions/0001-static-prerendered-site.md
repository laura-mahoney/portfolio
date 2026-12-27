# 0001: A prerendered React site

**Problem.** The site needs fast pages, working direct links, and link previews with the right title, on a free static host.

**Options**

1. A single-page React app. Simple, but direct links need host-specific redirects and pages are blank without JavaScript.
2. Astro or a static Next.js export. Both prerender, but add a framework for five pages.
3. React and Vite, with a short script that renders each route to HTML at build time.

**Choice.** Option 3. `scripts/prerender.mjs` is about 40 lines and uses React's own server renderer.

**Tradeoffs.** We maintain that script, and page metadata lives in `src/content/meta.ts` instead of a framework convention. If the site gains a blog or many pages, Astro becomes the better choice.

**Validation.** `npm run check:dist` opens every built page and checks links, anchors, images, headings and private strings. `npm run preview` returns real 404s, which `vite preview` would hide.

**Interview question.** What is hydration, and what goes wrong if the server and browser render different HTML?
