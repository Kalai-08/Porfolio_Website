# Jeyaganesh Kalaippiriyan — Portfolio

A personal portfolio website for **Jeyaganesh Kalaippiriyan (Kalai-08)**, a Computer Science and Engineering undergraduate at the University of Moratuwa. The site introduces me, highlights selected projects and technical skills, and provides ways to get in touch.

## About the site

The portfolio is a responsive, single-page website built with plain HTML, CSS, and JavaScript. It includes a light/dark theme toggle and project technology icons, and is designed to work as a static site without a backend or external runtime dependencies.

### Sections

- **About** — background and current focus
- **Projects** — selected individual and team work, technologies, contributions, and available links
- **Skills** — programming languages, frameworks, databases, and tools
- **Experience and education** — experience, education, achievements, and certifications
- **Contact** — email and professional links

## Technology

- HTML, CSS, and vanilla JavaScript
- Self-hosted Archivo and IBM Plex Sans fonts
- No framework or third-party runtime dependencies
- Node.js 18+ helper scripts for local development, checks, and building

## Preview locally

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173). No `npm install` is required. Alternatively, open `index.html` directly or serve the project with another static server.

## Build and checks

```bash
npm run check
npm run build
npm run preview
```

The build outputs the deployable static site to `dist/`. `npm run check:links` additionally checks project and profile URLs online and requires an internet connection.

## Deployment

This is a static website and can be hosted on GitHub Pages, Vercel, Netlify, or another static hosting service. For a production build, run `npm run build` and publish the contents of `dist/`. On Vercel or Netlify, use `npm run build` as the build command and `dist` as the output directory.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── css/           Styles and theme
│   ├── fonts/         Self-hosted fonts
│   ├── img/           Profile and site images
│   └── js/            Portfolio content, rendering, and icons
├── scripts/           Local server, checks, and build helpers
├── CHECKLIST.md
└── package.json
```

## Contact

- GitHub: [@Kalai-08](https://github.com/Kalai-08)
- LinkedIn: [kalaiblazer](https://www.linkedin.com/in/kalaiblazer)
- Email: [kalaiblazer14@gmail.com](mailto:kalaiblazer14@gmail.com)
