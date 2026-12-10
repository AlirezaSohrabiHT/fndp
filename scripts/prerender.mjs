import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const htmlPath = path.join(distDir, "index.html");
const ssrEntryPath = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;

const { render } = await import(ssrEntryPath);
const appHtml = render();
const template = fs.readFileSync(htmlPath, "utf-8");

if (!template.includes('<div id="root"></div>')) {
  throw new Error("Could not find <div id=\"root\"></div> placeholder in dist/index.html");
}

const prerenderedHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
fs.writeFileSync(htmlPath, prerenderedHtml, "utf-8");
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log("Prerendered dist/index.html successfully.");
