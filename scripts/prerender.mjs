// After `vite build`, render the page to HTML and put it inside dist/index.html.
import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const htmlPath = path.resolve("dist/index.html")
const entry = pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href

const { render } = await import(entry)
const html = fs.readFileSync(htmlPath, "utf8")
if (!html.includes("<!--app-html-->")) {
  console.error("prerender: <!--app-html--> placeholder missing from index.html")
  process.exit(1)
}
fs.writeFileSync(htmlPath, html.replace("<!--app-html-->", render()))
fs.rmSync("dist-ssr", { recursive: true, force: true })
console.log("prerender: wrote the full page into dist/index.html")
