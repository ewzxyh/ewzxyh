// Writes the English source of everything that is translated by hand-off (not typed in lib/translations.ts) as
// { id: text } chunks, and merges the translated chunks back into lib/content/<locale>.json keyed by the English text.
//   bun scripts/i18n-extract.ts extract <dir>          -> <dir>/content.en.<n>.json, <dir>/messages.en.json
//   bun scripts/i18n-extract.ts merge <dir> <locale>   <- <dir>/out/content.<locale>.<n>.json
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { caseStudySlugs, getCaseStudy } from "../lib/case-studies"
import { education, projects } from "../lib/profile"
import { translations } from "../lib/translations"

const [mode, dir, locale] = process.argv.slice(2)
const CHUNK = 110

// Every { "pt-BR", "en-US" } node, in a stable order.
function collect(value: unknown, into: Set<string>) {
  if (!value || typeof value !== "object") return
  const record = value as Record<string, unknown>
  if (typeof record["en-US"] === "string" && typeof record["pt-BR"] === "string") {
    into.add(record["en-US"])
    return
  }
  for (const child of Object.values(record)) collect(child, into)
}

const strings = new Set<string>()
collect(projects, strings)
collect(education, strings)
for (const slug of caseStudySlugs) collect(getCaseStudy(slug), strings)
const source = [...strings]
const id = (index: number) => `s${String(index).padStart(4, "0")}`

if (mode === "extract") {
  for (let start = 0, n = 1; start < source.length; start += CHUNK, n++) {
    const chunk = Object.fromEntries(source.slice(start, start + CHUNK).map((text, offset) => [id(start + offset), text]))
    writeFileSync(join(dir, `content.en.${n}.json`), `${JSON.stringify(chunk, null, 1)}\n`)
  }
  writeFileSync(join(dir, "messages.en.json"), `${JSON.stringify(translations["en-US"], null, 1)}\n`)
  console.log(`${source.length} strings, ${source.join("").length} characters, ${Math.ceil(source.length / CHUNK)} chunks`)
} else if (mode === "merge") {
  const out = join(dir, "out")
  const translated: Record<string, string> = {}
  for (const file of readdirSync(out).filter((name) => name.startsWith(`content.${locale}.`))) {
    Object.assign(translated, JSON.parse(readFileSync(join(out, file), "utf8")))
  }
  const missing = source.filter((_, index) => !translated[id(index)])
  const dictionary = Object.fromEntries(source.flatMap((text, index) => (translated[id(index)] ? [[text, translated[id(index)]]] : [])))
  writeFileSync(join("lib", "content", `${locale}.json`), `${JSON.stringify(dictionary, null, 1)}\n`)
  console.log(`${locale}: ${Object.keys(dictionary).length}/${source.length} translated`, missing.length ? `missing: ${missing.slice(0, 5).join(" | ")}` : "")
  const messages = join("lib", "messages", `${locale}.json`)
  if (existsSync(messages)) {
    const have = JSON.parse(readFileSync(messages, "utf8"))
    const lacking = Object.keys(translations["en-US"]).filter((key) => !have[key])
    console.log(`${locale} messages: ${lacking.length ? `missing ${lacking.join(", ")}` : "complete"}`)
  }
}
