# CS50x Nepal

The CS50x Nepal website shares information about the program, its curriculum, and the people who teach and support it. Visitors can explore the course, read learner stories, review the code of conduct, and find enrollment information.

## Website

- Home page with an introduction to the program
- About, course, and full syllabus pages
- Instructor information
- Learner stories and frequently asked questions
- Enrollment information and code of conduct
- Responsive layout with light and dark themes

## Run locally

Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. To create the static production site:

```bash
npm run build
```

The exported site is written to `out/`.

## Content and assets

Page content is maintained in `src/data/`. Shared images are configured in `src/config/images.js` and stored in `public/images/`. To use a new image, add it under `public/images/` and update its path in the relevant data or image configuration file.

The site uses Next.js, React, and Tailwind CSS. Its pages and shared layout are in `src/app/`, and reusable page sections are in `src/components/`.

## Deployment

Vercel keeps its standard Next.js build and deployment. The GitHub Pages settings are enabled only in the Pages workflow, so they do not set a base path or static export mode for Vercel.

The workflow in `.github/workflows/deploy.yml` builds and publishes the static site to GitHub Pages whenever `main` is updated. In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow configures the project URL and repository path for `nitikrauniyar1.github.io/cs50x-nepal`. If the repository or Pages domain changes, update `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` in the workflow.
