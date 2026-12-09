// Builds a deployable copy into dist/:
//   dist/index.html  with CSS and JS inlined (fewer requests)
//   dist/assets/img  copied as-is
//   dist/*.pdf       any CV file placed in the project root's assets/ is copied too
// If site.url is set in content.js, og:image and og:url become absolute.
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { loadContent } from "./load-content.mjs";

const data = await loadContent();
let html = await readFile("index.html", "utf8");
const css = await readFile("assets/css/styles.css", "utf8");
const content = await readFile("assets/js/content.js", "utf8");
const icons = await readFile("assets/js/icons.js", "utf8");
const main = await readFile("assets/js/main.js", "utf8");

const safeScript = (s) => s.replace(/<\/script/gi, "<\\/script");
html = html
  .replace('<link rel="stylesheet" href="assets/css/styles.css">', () => `<style>\n${css.replace(/\.\.\/fonts\//g, "assets/fonts/")}\n</style>`)
  .replace('<script src="assets/js/content.js"></script>', () => `<script>\n${safeScript(content)}\n</script>`)
  .replace('<script src="assets/js/icons.js"></script>', () => `<script>\n${safeScript(icons)}\n</script>`)
  .replace('<script src="assets/js/main.js"></script>', () => `<script>\n${safeScript(main)}\n</script>`);

const site = (data.site?.url || "").replace(/\/$/, "");
if (site) {
  html = html
    .replace('content="assets/img/og-image.jpg"', `content="${site}/assets/img/og-image.jpg"`)
    .replace('<meta property="og:type" content="website">', `<meta property="og:type" content="website">\n  <meta property="og:url" content="${site}/">\n  <link rel="canonical" href="${site}/">`);
}

await rm("dist", { recursive: true, force: true });
await mkdir("dist/assets", { recursive: true });
await cp("assets/img", "dist/assets/img", { recursive: true });
await cp("assets/fonts", "dist/assets/fonts", { recursive: true });
if (existsSync("assets/docs")) await cp("assets/docs", "dist/assets/docs", { recursive: true });
await writeFile("dist/index.html", html);
await writeFile("dist/.nojekyll", "");
console.log(`Built dist/ (${(html.length / 1024).toFixed(1)} KB index.html)${site ? "" : ". Tip: set site.url in content.js for absolute share links."}`);
