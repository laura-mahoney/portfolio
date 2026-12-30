# Portfolio

Laura Mahoney's engineering portfolio: a static React and TypeScript site with a home page and four case studies.

## Run it

Needs Node 22.22 or newer.

```bash
npm install
npm run dev        # http://localhost:5173, reloads as you edit
npm run check      # lint, tests, production build, then checks on the built pages
npm run preview    # http://localhost:4173, serves the build like a static host
```

## Edit the content

- `src/content/projects.ts`: project cards and case studies
- `src/content/site.ts`: introduction, About section and contact links
- `src/styles/global.css`: colors, type and spacing (variables are at the top)

Only describe what a project's code actually does. Mark a diagram step `built` when it exists in the code and `planned` when it doesn't. Planned steps are drawn with dashed borders.

## Add or replace a screenshot

1. Save two JPEGs in `public/images/projects/`, 1600px and 800px wide. On a Mac: `sips -s format jpeg -Z 1600 in.png --out name.jpg`
2. Add them to the project's `screenshots`, with the real width, height, alt text and a caption.

Use real screenshots of the running app. Say so in the caption if the data is sample data.

## Deploy

Live at https://lauramahoney.dev (https://lauramahoney.onrender.com also works). Every push to `main` deploys. `render.yaml` holds the settings for a free static site on [Render](https://render.com), and `.node-version` sets the Node version. Render runs `npm run check`, so a failing check stops the deploy.

`npm run build` writes a complete HTML file for every page to `dist/`, plus `404.html`, so any static host that serves `index.html` from folders will work without redirect rules. The site expects to be at the root of its domain.
