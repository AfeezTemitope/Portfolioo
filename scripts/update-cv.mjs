#!/usr/bin/env node
// Put a new CV on your portfolio.
//
// Run from the root of your portfolio project:
//   npm run update-cv -- "path/to/your-new-cv.pdf"          copy the PDF into the site
//   npm run update-cv -- "path/to/your-new-cv.pdf" --push   copy it, then commit and push (Netlify deploys)
//
// The site always serves the CV from public/Afeez-Temitope-Bello-CV.pdf, so this is
// the only file that changes when you update your CV. The script also makes sure the
// Download CV buttons point at that file, not at a Google Docs link.

import fs from "node:fs"
import path from "node:path"
import { execSync } from "node:child_process"

const TARGET = "public/Afeez-Temitope-Bello-CV.pdf"
const CV_URL = "/Afeez-Temitope-Bello-CV.pdf"
const DATA_FILE = "src/data.ts"
const SW_FILE = "public/sw.js"

const say = (m) => console.log(`  ${m}`)
const fail = (m) => {
  console.error(`\n  Stopped: ${m}\n`)
  process.exit(1)
}

const args = process.argv.slice(2)
const push = args.includes("--push")
const source = args.find((a) => !a.startsWith("--"))

console.log("\nUpdating your CV")

// 1. Right folder?
if (!fs.existsSync("package.json") || !fs.existsSync("public"))
  fail("run this from the root of your portfolio project (the folder with package.json and public/).")
if (JSON.parse(fs.readFileSync("package.json", "utf8")).name !== "bad-afeez")
  fail("this isn't your portfolio project.")
if (!fs.existsSync(DATA_FILE))
  fail("src/data.ts is missing. Install the redesign first: node apply-portfolio-redesign.mjs")

// 2. A real PDF?
if (!source) fail('give the path to your new CV, for example: npm run update-cv -- "C:\\Users\\you\\Downloads\\cv.pdf"')
if (!fs.existsSync(source)) fail(`can't find ${source}. Check the path, and put quotes around it if it has spaces.`)
const pdf = fs.readFileSync(source)
if (pdf.subarray(0, 5).toString() !== "%PDF-") fail(`${path.basename(source)} isn't a PDF. Export your CV as PDF first.`)
if (pdf.length > 10 * 1024 * 1024) fail("that PDF is over 10 MB. Export it again with smaller images.")
// 3. Copy it in (skip if it's the same file, but still run the checks below)
if (fs.existsSync(TARGET) && Buffer.compare(fs.readFileSync(TARGET), pdf) === 0) {
  say("That PDF is already on the site.")
} else {
  fs.copyFileSync(source, TARGET)
  say(`Copied ${path.basename(source)} to ${TARGET} (${Math.round(pdf.length / 1024)} KB)`)
}

// 4. Buttons point at the file, not Google Docs
const data = fs.readFileSync(DATA_FILE, "utf8")
const fixed = data.replace(/(\bcv:\s*)["'`][^"'`]*["'`]/, `$1"${CV_URL}"`)
if (fixed !== data) {
  fs.writeFileSync(DATA_FILE, fixed)
  say(`Download CV buttons now point at ${CV_URL}`)
} else {
  say("Download CV buttons already point at the file.")
}

// 5. One-time fix: sw.js had TypeScript in it, so browsers couldn't run it
if (fs.existsSync(SW_FILE)) {
  const sw = fs.readFileSync(SW_FILE, "utf8")
  const swFixed = sw.replace(/\)\s+as\s+Promise<Response>/g, ")")
  if (swFixed !== sw) {
    fs.writeFileSync(SW_FILE, swFixed.replace(/CACHE_VERSION = "[^"]*"/, 'CACHE_VERSION = "v2.0.0"'))
    say("Fixed a syntax error in public/sw.js and refreshed its cache version.")
  }
}

// 6. Optionally publish
const pending = execSync(`git status --porcelain -- "${TARGET}" "${DATA_FILE}" "${SW_FILE}"`, { shell: true }).toString().trim()
if (!pending) {
  say("Nothing changed, so there's nothing to publish.")
  process.exit(0)
}

if (push) {
  try {
    execSync(`git add "${TARGET}" "${DATA_FILE}" "${SW_FILE}"`, { stdio: "inherit", shell: true })
    execSync('git commit -m "Update CV"', { stdio: "inherit", shell: true })
    execSync("git push", { stdio: "inherit", shell: true })
    say("Pushed. Netlify will have the new CV live in a minute or two.")
  } catch {
    fail("git couldn't commit or push. The new PDF is copied; run git add, commit and push yourself.")
  }
} else {
  console.log(`
  Done. To put it live:
    git add -A
    git commit -m "Update CV"
    git push

  Next time, add --push to do those three steps for you.
`)
}
