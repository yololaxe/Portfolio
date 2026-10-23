import fs from "node:fs";
import path from "node:path";

// Run after npm run build. Check the portfolio routes, not the archived reports.
const routes = [
  "/", "/pro", "/hobbies", "/pro/realisations", "/hobbies/projets",
  "/hobbies/reseaux", "/pro/realisations/2s-agency",
  "/pro/realisations/metropole-pole-energie", "/pro/realisations/mspr-wildlens",
  "/pro/realisations/renblood-ecosystem", "/hobbies/renblood",
  "/contact", "/cv", "/experiences", "/entreprise",
];
const issues = [];
let localReferences = 0;
const decode = value => value.replaceAll("&amp;", "&").replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, code) => String.fromCodePoint(code[0].toLowerCase() === "x" ? parseInt(code.slice(1), 16) : parseInt(code, 10)));
for (const route of routes) {
  const file = path.join("out", route === "/" ? "index.html" : route + ".html");
  if (!fs.existsSync(file)) { issues.push("Missing page: " + route); continue; }
  const html = fs.readFileSync(file, "utf8");
  const headings = (html.match(/<h1\b/g) || []).length;
  if (headings !== 1) issues.push(route + ": expected one h1, found " + headings);
  for (const [, raw] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = decode(raw);
    if (url.startsWith("#")) {
      if (!html.includes('id="' + url.slice(1) + '"')) issues.push(route + ": missing anchor " + url);
      continue;
    }
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    localReferences++;
    const pathname = decodeURIComponent(url.split(/[?#]/)[0]);
    const target = path.join("out", pathname);
    if (![target, target + ".html", path.join(target, "index.html")].some(candidate => fs.existsSync(candidate))) {
      issues.push(route + " → " + pathname);
    }
  }
}
console.log(JSON.stringify({ pages: routes.length, localReferences, issues: [...new Set(issues)] }, null, 2));
if (issues.length) process.exitCode = 1;
