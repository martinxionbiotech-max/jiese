// Post-build: markdown sidecars + full-coverage llms.txt.
// Run after `astro build`:  npm run build  (which chains this file).
import fs from "node:fs";
import path from "node:path";

const DIST = "dist";

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (e.name === "index.html") out.push(p);
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

function inline(html) {
  // links -> [text](href), bold/italic, then strip remaining tags
  let s = html.replace(/<a\b[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gis, (_, href, text) => {
    const t = text.replace(/<[^>]+>/g, "").trim();
    return t ? `[${decode(t)}](${href})` : "";
  });
  s = s.replace(/<strong\b[^>]*>(.*?)<\/strong>/gis, "**$1**");
  s = s.replace(/<em\b[^>]*>(.*?)<\/em>/gis, "*$1*");
  s = s.replace(/<code\b[^>]*>(.*?)<\/code>/gis, "`$1`");
  s = s.replace(/<br\s*\/?>/gi, "\n");
  s = s.replace(/<[^>]+>/g, "");
  return decode(s).replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim();
}

function tableToMd(tbl) {
  const rows = [...tbl.matchAll(/<tr\b[^>]*>(.*?)<\/tr>/gis)].map((m) =>
    [...m[1].matchAll(/<t[hd]\b[^>]*>(.*?)<\/t[hd]>/gis)].map((c) => inline(c[1]).replace(/\n/g, " ").replace(/\|/g, "\\|"))
  );
  if (!rows.length) return "";
  const head = rows[0];
  return "\n\n| " + head.join(" | ") + " |\n| " + head.map(() => "---").join(" | ") + " |\n" +
    rows.slice(1).map((r) => "| " + r.join(" | ") + " |").join("\n") + "\n\n";
}

function htmlToMarkdown(html) {
  let s = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  s = s.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (m) => tableToMd(m));
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => "\n\n" + "#".repeat(Number(n)) + " " + inline(t) + "\n\n");
  s = s.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => "\n- " + inline(t));
  s = s.replace(/<(p|div|section|blockquote)\b[^>]*>/gi, "\n\n");
  s = s.replace(/<\/(p|div|section|blockquote)>/gi, "\n\n");
  s = s.replace(/<[^>]+>/g, " ");
  s = decode(s);
  return s.replace(/\n{3,}/g, "\n\n").replace(/[ \t]+\n/g, "\n").trim() + "\n";
}

// --- markdown sidecars + alternate link ---
const htmlFiles = walk(DIST).filter((p) => !p.endsWith("404.html"));
let sidecars = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const body = main ? main[1] : html;
  const md = htmlToMarkdown(body);
  const mdPath = path.join(path.dirname(file), "index.md");
  fs.writeFileSync(mdPath, md);
  sidecars++;

  const urlPath = "/" + path.relative(DIST, path.dirname(file)).split(path.sep).join("/") + "/";
  const rel = (urlPath === "/./" ? "/" : urlPath);
  const href = (rel === "/" ? "/index.md" : rel + "index.md");
  if (!html.includes('type="text/markdown"')) {
    const link = `<link rel="alternate" type="text/markdown" href="${href}" />`;
    fs.writeFileSync(file, html.replace("</head>", `  ${link}\n</head>`));
  }
}

// --- llms.txt: append every sitemap URL not already listed ---
const sm = fs.readFileSync(path.join(DIST, "sitemap-0.xml"), "utf8");
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
let llms = fs.readFileSync(path.join(DIST, "llms.txt"), "utf8");
const present = new Set([...llms.matchAll(/https:\/\/selfcontrolatlas\.com[^\s)]*/g)].map((m) => m[0]));
const missing = urls.filter((u) => !present.has(u));
if (missing.length) {
  llms = llms.trimEnd() + "\n\n## All pages\n\n" + missing.map((u) => `- ${u}`).join("\n") + "\n";
  fs.writeFileSync(path.join(DIST, "llms.txt"), llms);
}

console.log(`postbuild: ${sidecars} markdown sidecars, llms.txt +${missing.length} urls (of ${urls.length})`);
