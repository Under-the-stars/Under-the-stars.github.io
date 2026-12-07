# Portfolio site

A personal site built with Vite and React. It has an intro, experience, research (a published paper and the founder-age study, with a clickable causal diagram and a step-by-step data pipeline), and an "Off the clock" section with an F1 reaction game and a car build log.

## Run it on your computer

You need Node 18 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Change the content

Almost everything you see lives in `src/data.js`:

- `profile`: your name, email, links, and photo. Drop the image in the `public` folder and set `photo: 'photo.jpg'`.
- `hero`, `about`, `toolkit`, `certifications`: the top of the page.
- `experience`: your jobs. Add a `role` or `when` to any entry to show a title or dates.
- `paper`: the published paper and its citation.
- `project`, `projectResult`, `pipelineSteps`, `methods`: the founder-age study.
- `benchmarkProject` and `benchmark`: the agent benchmark, its five agents, and the MCC scores behind the chart.
- `forecastingProject`: the Transformer forecasting project.
- `dag`: the causal diagram. The nodes there are illustrative. Replace them with the team's final diagram, then set `illustrative` to `false` to remove the draft note.
- `fun` and `carBuild`: the "Off the clock" section. Add favorite shows or teams to the `favorites` lists, and flip `done` to `true` as you hit each car-build stage.

The look (graph paper, with automatic light and dark) is a set of colors, fonts, and borders at the top of `src/styles.css`. The chart colors were checked for color-blind safety and contrast, so re-check them if you change them.

## Put it on GitHub Pages

1. Create a public repo. Name it `YOUR-USERNAME.github.io` for a site at the root, or any name for a site at `YOUR-USERNAME.github.io/repo-name`.
2. Push this folder to the `main` branch.
3. In the repo, go to Settings, then Pages, and set the source to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

## Before you make it public

- Check with your advisor that the project, numbers, and diagram can be shown publicly.
- This site shows counts only. Do not add founder-level records, names, or LinkedIn profile data. That information belongs to the lab and to the people in it.
- Never commit API keys or tokens.
