// Builds dist/ (the framework) and site/ (docs + demos). Run: npm run build
import { cpSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { bundle } from "lightningcss";
import MarkdownIt from "markdown-it";
import ICONS from "./docs/icons.mjs";
import { createCssVariablesTheme, createHighlighter } from "shiki";

process.chdir(import.meta.dirname);

// Docs navigation. Each slug is docs/pages/<slug>.md; its title is the page's H1.
const NAV = {
  Start: ["getting-started", "customize", "color-modes"],
  Foundation: ["layout", "typography", "surfaces", "colors"],
  "Buttons and forms": ["button", "form", "select", "input-group", "chips", "rating", "dropzone"],
  Navigation: ["nav", "navbar", "tabs", "steps"],
  Overlays: ["dialog", "menu", "tooltip", "toast"],
  Content: ["card", "details", "chat", "note", "badge", "avatar", "icon"],
  Data: ["table", "calendar", "list", "tree", "timeline", "progress"],
  "Landing page": ["cta", "stats", "carousel", "compare", "review", "mockup", "reveal"],
};

// The navbar: each label and the page it opens.
const MAIN = { Components: "components", Docs: "getting-started", Blocks: "blocks", Templates: "templates" };

const read = (path) => readFileSync(path, "utf8");
const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const slugify = (text) => text.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");

/* ---------- dist/ ---------- */

mkdirSync("dist", { recursive: true });
const css = (minify) => bundle({ filename: "src/angelside.css", minify }).code;
writeFileSync("dist/angelside.css", css(false));
writeFileSync("dist/angelside.min.css", css(true));
const weigh = (...files) => `${(gzipSync(files.map((file) => bundle({ filename: `src/${file}`, minify: true }).code).join("")).length / 1024).toFixed(1)} kB`;
const size = weigh("angelside.css");

/* ---------- Markdown ---------- */

const theme = createCssVariablesTheme({ name: "angelside", variablePrefix: "--code-", fontStyle: false });
const shiki = await createHighlighter({ themes: [theme], langs: ["html", "css", "js", "shell"] });
const highlight = (code, lang) => shiki.codeToHtml(code.trim(), { lang: lang || "text", theme: "angelside" });

const md = new MarkdownIt({ html: true, typographer: true });

// ```html demo          renders the snippet above its source
// ```html block         the same, with the source folded away
// ```html frame 12rem   a block in an iframe of that height, for what only works directly in <body>
md.renderer.rules.fence = (tokens, i) => {
  const [lang, flag, height] = tokens[i].info.trim().split(/\s+/);
  const code = tokens[i].content;
  const source = `<div class="code" data-theme="dark">${highlight(code, lang)}</div>`;
  if (flag === "block" || flag === "frame") {
    const title = tokens.slice(0, i).findLast((token, j) => tokens[j - 1]?.type === "heading_open").content;
    const page = `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>${title}</title><link rel="stylesheet" href="dist/angelside.css"><body>${code}`;
    const preview = flag === "block" ? `<div class="preview">${code}</div>` : `<iframe title="${escape(title)}" srcdoc="${escape(page)}" style="height: ${height}"></iframe>`;
    return `<div class="demo">${preview}<details><summary>Code</summary>${source}</details></div>`;
  }
  return flag === "demo" ? `<div class="demo"><div class="preview">${code}</div>${source}</div>` : source;
};

md.renderer.rules.heading_open = (tokens, i) => {
  const { tag } = tokens[i];
  return tag === "h1" ? "<h1>" : `<${tag} id="${slugify(tokens[i + 1].content)}">`;
};
md.renderer.rules.heading_close = (tokens, i) => {
  const { tag } = tokens[i];
  const text = tokens[i - 1].content;
  return tag === "h1" ? "</h1>" : ` <a class="anchor" href="#${slugify(text)}" aria-label="Link to ${escape(text.replaceAll("`", ""))}">#</a></${tag}>\n`;
};

md.renderer.rules.table_open = () => "<figure><table>";
md.renderer.rules.table_close = () => "</table></figure>";

// Splits a page into sections, one search entry per heading.
function sections(tokens, slug) {
  const found = [];
  tokens.forEach((token, i) => {
    if (token.type === "heading_open") {
      const title = tokens[i + 1].content.replaceAll("`", "");
      const h1 = token.tag === "h1";
      found.push({ title, level: token.tag, page: found[0]?.title ?? title, url: `${slug}.html${h1 ? "" : `#${slugify(title)}`}`, text: "" });
    } else if (["inline", "fence", "html_block"].includes(token.type) && tokens[i - 1]?.type !== "heading_open") {
      found.at(-1).text += ` ${token.content.replaceAll("`", "")}`;
    }
  });
  return found.map((s) => ({ ...s, text: s.text.replace(/\s+/g, " ").trim() }));
}

/* ---------- site/ ---------- */

rmSync("site", { recursive: true, force: true });
mkdirSync("site/assets", { recursive: true });
cpSync("demos", "site/demos", { recursive: true });
// The Markdown template shows what any converter produces, so the README gets a plain one without the rules above.
// Its relative paths only work in the repository.
const readme = read("README.md")
  .replace('src="docs/', 'src="../')
  .replace(/\]\((?!https?:|#)/g, "](https://github.com/dagnelies/angelside-css/blob/main/");
writeFileSync("site/demos/markdown.html", `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>README · Angelside</title>
<link rel="stylesheet" href="../dist/angelside.css">
</head>
<body style="--as-width: 46rem">
<main>
${new MarkdownIt({ html: true }).render(readme)}</main>
</body>
</html>
`);
cpSync("dist", "site/dist", { recursive: true });
cpSync("docs/assets", "site/assets", { recursive: true });

const template = read("docs/template.html");
const fill = (html, values) => html.replace(/\{\{(\w+)\}\}/g, (all, key) => values[key] ?? all);
const lineCount = globSync("src/**/*.css").reduce((sum, file) => sum + read(file).split("\n").length - 1, 0);
const lines = (Math.round(lineCount / 100) * 100).toLocaleString("en-GB");
const shared = { size, lines, playground: read("docs/playground.html") };

const pages = Object.values(NAV).flat().map((slug) => {
  const source = read(`docs/pages/${slug}.md`);
  const parts = sections(md.parse(source, {}), slug);
  return { slug, source, parts, title: parts[0].title };
});
const bySlug = Object.fromEntries(pages.map((page) => [page.slug, page]));

const icon = (slug) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[slug] ?? ""}"/></svg>`;

// Rendered twice per page, in the sidebar and the phone menu, so each needs its own accordion name.
const navigation = (current, name) =>
  `<nav aria-label="Documentation">${Object.entries(NAV).map(([group, slugs], i) =>
    `<details name="${name}"${slugs.includes(current) || (i === 0 && !bySlug[current]) ? " open" : ""}><summary>${group}</summary><ul>${slugs.map((slug) =>
      `<li><a href="${slug}.html"${slug === current ? ' aria-current="page"' : ""}>${icon(slug)}${bySlug[slug].title}</a></li>`).join("")}</ul></details>`).join("")}</nav>`;

function write(slug, title, content) {
  const main = `<ul>${Object.entries(MAIN).map(([label, target]) =>
    `<li><a href="${target}.html"${target === slug ? ' aria-current="page"' : label === "Docs" && bySlug[slug] ? ' aria-current="true"' : ""}>${label}</a></li>`).join("")}</ul>`;
  const html = fill(template, { ...shared, title, content, main, navigation: navigation(slug, "menu") });
  // Headings and demos share one page, so their ids can clash and silently break a demo.
  const ids = [...html.matchAll(/<[^>]*\sid="([^"]+)"/g)].map((match) => match[1]);
  const clash = ids.find((id, i) => ids.indexOf(id) !== i);
  if (clash) throw new Error(`${slug}: duplicate id "${clash}"`);
  writeFileSync(`site/${slug}.html`, html);
}

pages.forEach(({ slug, source, parts, title }, i) => {
  const toc = parts.filter((s) => s.level === "h2");
  const link = (page, rel, text) => page ? `<a class="button soft" rel="${rel}" href="${page.slug}.html">${text}</a>` : "";
  const [prev, next] = [pages[i - 1], pages[i + 1]];
  write(slug, `${title} · Angelside`, `<main class="with-sidebar">
<aside class="site-nav">${navigation(slug, "sidebar")}</aside>
<div class="doc">
<div>${fill(md.render(source), shared)}
<nav class="row pager" aria-label="Previous and next page">${link(prev, "prev", `<span aria-hidden="true">←</span> ${prev?.title}`)}${link(next, "next", `${next?.title} <span aria-hidden="true">→</span>`)}</nav></div>
<aside class="toc">${toc.length > 1 ? `<nav aria-label="On this page"><h2>On this page</h2><ul>${toc.map((s) => `<li><a href="${s.url}">${escape(s.title)}</a></li>`).join("")}</ul></nav>` : ""}</aside>
</div></main>`);
});

// The home page marks its code samples with <script type="text/html">…</script>.
const home = read("docs/home.html").replace(/<script type="text\/(\w+)">([^]*?)<\/script>/g, (_, lang, code) => `<div class="code" data-theme="dark">${highlight(code, lang)}</div>`);
const { Start, ...categories } = NAV;
const { Foundation, ...groups } = categories;
categories.Foundation = Foundation.filter((slug) => slug !== "layout"); // nothing to look at on the components page
const components = Object.values(groups).flat().map((slug) => `<a href="${slug}.html">${icon(slug)}${bySlug[slug].title}</a>`).join("\n");
// One page, with and without the stylesheet, for the slider at the top.
const compare = (head) => escape(`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Just plain HTML</title>${head}<body>${read("docs/compare.html")}`);
write("index", "Angelside CSS", fill(home, {
  ...shared,
  components,
  comparePlain: compare(""),
  compareStyled: compare('<link rel="stylesheet" href="dist/angelside.css">'),
  coreSize: weigh("core.css"),
  someSize: weigh("core.css", "components/button.css", "components/form.css"),
}));

// The components page has a card per docs category. In it, <!-- component: button --> marks
// an example, to check that none is missing, and <!-- docs: Overlays --> becomes the footer linking to the docs.
const shown = [];
const gallery = read("docs/components.html")
  .replace(/<!-- component: (.+?) -->/g, (_, slug) => {
    shown.push(slug);
    return "";
  })
  .replace(/<!-- docs: (.+?) -->/g, (_, category) =>
    `<footer class="docs-links">Docs: ${categories[category].map((slug) => `<a href="${slug}.html">${bySlug[slug].title}</a>`).join(" ")}</footer>`);
const expected = Object.values(categories).flat();
const wrong = expected.findIndex((slug, i) => slug !== shown[i]);
if (wrong >= 0 || shown.length > expected.length) {
  const at = wrong >= 0 ? wrong : expected.length;
  throw new Error(`docs/components.html: expected ${expected[at] ?? "no more components"}, found ${shown[at] ?? "nothing"}. Follow the order of NAV.`);
}
write("components", "Components · Angelside", gallery);
write("templates", "Templates · Angelside", read("docs/templates.html"));

const blocks = md.parse(read("docs/blocks.md"), {});
const blockParts = sections(blocks, "blocks");
const blockLinks = blockParts.slice(1).map(({ level, title, url }) =>
  level === "h2" ? `</ul><h2>${title}</h2><ul>` : `<li><a href="${url}">${title}</a></li>`).join("").replace("</ul>", "");
write("blocks", "Blocks · Angelside", `<main class="with-sidebar">
<aside class="site-nav"><nav aria-label="On this page">${blockLinks}</ul></nav></aside>
<div class="gallery">${md.renderer.render(blocks, md.options, {})}</div></main>`);

// A script rather than JSON, so search also works from file://
const index = [...pages.flatMap((page) => page.parts), ...blockParts].map(({ level, ...entry }) => entry);
writeFileSync("site/assets/search-index.js", `window.searchIndex = ${JSON.stringify(index)};`);

console.log(`Built ${pages.length + 4} pages. angelside.min.css is ${size} gzipped.`);
