# Theenash’s personal website

This is my personal website. It’s where I share what I’m building, document my projects, and collect highlights from my experience. The homepage brings together my introduction, featured projects, and résumé highlights. A photo gallery is available when photos have been added.

## How it works

The site uses React and TypeScript, with Vite for development and production builds. React Router handles the homepage, project pages, and gallery in the browser. The homepage uses Asciify Engine to render an interactive ASCII contour background that responds to the pointer. Static contours appear while it loads, when reduced motion is enabled, or when WebGL2 is unavailable.

| Site content | Source |
| --- | --- |
| Introduction, skills, résumé highlights, and contact links | `src/content/profile.ts` |
| Project cards and detail pages | `src/content/projects/*.md` |
| Gallery photos | `src/content/photos/` |

Vite discovers project Markdown files automatically. Each filename becomes the URL slug, so `this-site.md` is available at `/projects/this-site`. The first heading and paragraph supply the project title and card summary.


