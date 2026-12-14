import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { renderRoute, routes } from "../dist-ssr/entry-server.js";

const dist = new URL("../dist/", import.meta.url);
const template = readFileSync(new URL("index.html", dist), "utf8");
const root = '<div id="root"></div>';
const origin = "https://www.bemade.shop";

if (!template.includes(root) || !template.includes("</head>")) {
  throw new Error("Missing prerender template insertion point");
}

for (const path of routes) {
  if (!/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(path)) {
    throw new Error(`Invalid prerender route: ${path}`);
  }
  const { html, title, meta, link, script } = renderRoute(path);
  const localAssets = [...html.matchAll(/\b(?:src|poster)="(\/assets\/[^"]+)"/g)].map((match) => match[1]);
  if (!title.includes("<title") || !link.includes(`href="${origin}${path}"`) ||
      !/<h1(?:\s|>)/.test(html) ||
      localAssets.some((asset) => !existsSync(new URL(asset.slice(1), dist)))) {
    throw new Error(`Missing metadata, heading, or asset for prerender route: ${path}`);
  }

  // Remove only default route-specific SEO tags. Keep fonts, consent, trackers and
  // other head/body markup byte-for-byte unchanged.
  const shell = template
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b[^>]*\b(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*\/?>/gi, "");
  if (!meta.includes(`property="og:url" content="${origin}${path}"`) ||
      !meta.includes('property="og:image"') || !meta.includes('property="og:title"')) {
    throw new Error(`Missing route-specific share metadata: ${path}`);
  }
  const output = shell.replace("</head>", () => `${title}${meta}${link}${script}</head>`)
    .replace(root, () => `<div id="root" data-prerendered="true">${html}</div>`);
  const file = new URL(`${path.slice(1)}.html`, dist);
  mkdirSync(dirname(file.pathname), { recursive: true });
  writeFileSync(file, output);
}
console.log(`Prerendered ${routes.length} public routes.`);
