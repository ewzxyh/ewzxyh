// Server-only: turns the content written in Portuguese and English (lib/profile.ts, lib/case-studies) into plain
// strings in the language of the page. Spanish, Chinese and Japanese come from lib/content/<locale>.json, dictionaries
// keyed by the English sentence (scripts/i18n-extract.ts builds them); a sentence without a translation stays in
// English. Client components receive the result, so no dictionary is ever sent to the browser.

import es from "./content/es.json"
import ja from "./content/ja.json"
import zhCN from "./content/zh-CN.json"
import type { Text } from "./profile"
import type { DocLocale, SiteLocale } from "./site"

const dictionaries: Partial<Record<SiteLocale, Record<string, string>>> = { es, "zh-CN": zhCN, ja }

export function translate(text: Text, locale: SiteLocale): string {
  if (typeof text === "string") return text
  const dictionary = dictionaries[locale]
  return dictionary ? (dictionary[text["en-US"]] ?? text["en-US"]) : text[locale as DocLocale]
}

// The same value with every { "pt-BR", "en-US" } pair inside it replaced by the string of one language.
export type Resolved<T> = T extends Record<DocLocale, string> ? string : T extends (infer Item)[] ? Resolved<Item>[] : T extends object ? { [Key in keyof T]: Resolved<T[Key]> } : T

export function resolveTexts<T>(value: T, locale: SiteLocale): Resolved<T> {
  if (Array.isArray(value)) return value.map((item) => resolveTexts(item, locale)) as Resolved<T>
  if (!value || typeof value !== "object") return value as Resolved<T>
  const record = value as Record<string, unknown>
  if (typeof record["pt-BR"] === "string" && typeof record["en-US"] === "string") return translate(record as Record<DocLocale, string>, locale) as Resolved<T>
  return Object.fromEntries(Object.entries(record).map(([key, child]) => [key, resolveTexts(child, locale)])) as Resolved<T>
}
