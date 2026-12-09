# Kalai-08 portfolio

Personal portfolio of **Jeyaganesh Kalaippiriyan** ([@Kalai-08](https://github.com/Kalai-08)).
One page, with About, Projects, Skills, Experience and Contact sections, plus a light/dark theme toggle.

## Why this stack

Plain HTML, CSS and JavaScript, with **no framework and no dependencies**:

- It's the simplest setup that does the job. There's nothing to install, update or break, and it runs on GitHub Pages as-is.
- All content lives in **one file** (`assets/js/content.js`), so updating the site never means touching the layout code.
- The fonts are self-hosted, so the site makes no third-party requests and loads quickly.
- Node.js (18+) is only used for the optional helper scripts: local server, content check and build.

## Project structure

```
.
├── index.html               Page structure, metadata, navigation
├── assets/
│   ├── js/content.js        ← YOUR CONTENT: name, bio, links, projects, skills, CV
│   ├── js/icons.js          Skill icons (Simple Icons, CC0); add an entry to give a new skill an icon
│   ├── js/main.js           Renders content, mobile menu, theme toggle, copy email
│   ├── css/styles.css       All styles; colours are CSS variables at the top
│   ├── img/                 Profile photo (jpg + webp), favicon, social preview image
│   └── fonts/               Archivo + IBM Plex Sans (SIL Open Font License)
├── scripts/
│   ├── serve.mjs            Zero-dependency local server
│   ├── check.mjs            Content checks (placeholders, URLs, missing files)
│   ├── build.mjs            Builds dist/ for deployment
│   └── load-content.mjs     Helper used by check and build
├── CHECKLIST.md             Details still to confirm or fill in
└── package.json
```

## Run it locally

```bash
npm run dev          # http://localhost:5173
```

No `npm install` is needed. You can also just double-click `index.html`, or run `python3 -m http.server`.

## Edit the content

Open `assets/js/content.js`. Each part is commented.

- **Profile:** `profile.name`, `title`, `intro`, `about` paragraphs, `currentFocus`, `location`.
- **Links:** `links.email`, `links.linkedin`, `links.github`, `links.resume`. Set any of them to `""` to hide it everywhere.
- **Projects:** each entry has `show`, `name`, `context`, `status`, `summary`, `built` (your own contributions), `tags` and `links` (`source`, `demo`, `demoLabel`, `demoNote`). Set `show: false` to hide a project without deleting it.
- **Skills, education, experience, achievements, certifications, languages:** simple lists.
- **Photo:** replace the JPG and WebP files in `assets/img/` with 4:5 images (480×600 and 360×450). Clear `profile.photo.jpg` in `content.js` to fall back to an initials placeholder.
- **Colours:** change the variables at the top of `assets/css/styles.css`. The light theme is in `:root`, the dark theme in `[data-theme="dark"]` and the media query below it.
- **Resume:** put a public CV at `assets/docs/your-cv.pdf` and set `links.resume: "assets/docs/your-cv.pdf"`. The build copies `assets/docs/` automatically. Leave out your phone number and street address in the public version.

## Test

```bash
npm run check         # same as `npm test`
npm run check:links   # also opens every URL online (needs internet; free hosts may take ~60 s to wake)
```

The check fails if a placeholder such as `[ADD …]` would appear on the site, if a project link isn't `https://`, or if a referenced image is missing. It also warns about hidden projects and empty optional fields.

Manual checks worth doing before going live:

1. Press Tab from the top of the page. The skip link appears first, and every link and button shows a visible focus ring.
2. Narrow the window to phone width. The menu becomes a "Menu" button, Escape closes it, and nothing scrolls sideways.
3. Toggle the theme and reload. Your choice is remembered.

## Build

```bash
npm run build         # writes dist/
npm run preview       # serves dist/ at http://localhost:5173
```

`dist/index.html` has the CSS and JS inlined. If `site.url` is set in `content.js`, the build makes the social-preview image and canonical URL absolute.

## Deploy (only when you're ready)

**GitHub Pages: user site (`https://kalai-08.github.io`)**

1. Create a repository named `Kalai-08.github.io`.
2. Set `site.url: "https://kalai-08.github.io"` in `content.js`, then run `npm run build`.
3. Push the **contents of `dist/`** to the repository's `main` branch. Alternatively, push the whole project and use a GitHub Actions workflow that runs `npm run build` and uploads `dist/`.
4. In the repository, go to *Settings → Pages → Source* and choose the `main` branch, root folder.

**Vercel or Netlify**

Import the repository. Set the build command to `npm run build` and the output directory to `dist`. No environment variables are needed.

The site has no backend and no secrets. The contact section uses a plain `mailto:` link, so there's no form service to configure.
