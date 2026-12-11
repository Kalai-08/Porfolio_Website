// Content checks. Run: npm run check   (add --links to test every URL online)
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { loadContent } from "./load-content.mjs";

const checkLinks = process.argv.includes("--links");
const errors = [];
const warnings = [];
const PLACEHOLDER = /\[(ADD|WRITE|DESCRIBE)[^\]]*\]/g;

const data = await loadContent();
const p = data.profile || {};

// Required fields
for (const key of ["name", "title", "intro"]) if (!p[key]) errors.push(`profile.${key} is empty`);
if (!data.links?.github) errors.push("links.github is empty");
if (data.links?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.links.email)) errors.push(`links.email looks invalid: ${data.links.email}`);

// Placeholders anywhere in visible content
const visible = { ...data, projects: (data.projects || []).filter((x) => x.show !== false) };
const found = JSON.stringify(visible).match(PLACEHOLDER) || [];
for (const f of new Set(found)) errors.push(`Placeholder still shown on the site: ${f}`);
for (const file of ["index.html"]) {
  const html = await readFile(file, "utf8");
  for (const f of new Set(html.match(PLACEHOLDER) || [])) errors.push(`Placeholder in ${file}: ${f}`);
}

// Projects
const urls = new Set(Object.values(data.links || {}).filter((u) => /^https?:/.test(u)));
for (const pr of data.projects || []) {
  const where = `project "${pr.name}"`;
  if (pr.show === false) { warnings.push(`${where} is hidden (show: false)`); continue; }
  if (!pr.summary) errors.push(`${where} has no summary`);
  if (!pr.built?.length) warnings.push(`${where} has no "What I did" items`);
  for (const [k, u] of Object.entries(pr.links || {})) {
    if (k === "demoNote" || k === "demoLabel" || k === "sourceLabel" || !u) continue;
    if (!/^https:\/\//.test(u)) errors.push(`${where} ${k} link should start with https:// (${u})`);
    urls.add(u);
  }
  if (!pr.links?.source && !pr.links?.demo) warnings.push(`${where} has no links`);
}
for (const e of [...(data.experience || [])]) if (e.url) urls.add(e.url);

// Local assets
for (const f of [p.photo?.jpg, p.photo?.webp, p.photo?.jpgSmall, p.photo?.webpSmall, data.links?.resume].filter(Boolean)) {
  if (!/^https?:/.test(f) && !existsSync(f)) errors.push(`Missing file: ${f}`);
}

// Social metadata
if (!data.site?.url) warnings.push("site.url is empty: set it after deploying, and make og:image in index.html an absolute URL");
if (!data.links?.resume) warnings.push("links.resume is empty: no resume link is shown");

// Optional online link check
if (checkLinks) {
  console.log(`Checking ${urls.size} links...`);
  await Promise.all([...urls].map(async (u) => {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 60000); // free hosts can cold-start slowly
      const r = await fetch(u, { redirect: "follow", signal: ctrl.signal, headers: { "User-Agent": "portfolio-link-check" } });
      clearTimeout(t);
      if (r.status >= 400 && r.status !== 999) errors.push(`Link returned ${r.status}: ${u}`);
      else console.log(`  ok ${r.status}  ${u}`);
    } catch (e) {
      errors.push(`Link failed (${e.name === "AbortError" ? "timeout" : e.message}): ${u}`);
    }
  }));
}

for (const w of warnings) console.log(`warning  ${w}`);
for (const e of errors) console.log(`error    ${e}`);
console.log(errors.length ? `\n${errors.length} error(s).` : "\nAll checks passed.");
process.exit(errors.length ? 1 : 0);
