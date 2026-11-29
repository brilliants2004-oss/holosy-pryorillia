import type { Lang } from "../data/types";

export const LANGS: Lang[] = ["uk", "en", "nl"];

/** Unprefixed path such as `/villages/mohyliv/`. */
export function localePath(lang: Lang, path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  const prefix = lang === "uk" ? "" : `${lang}/`;
  if (!trimmed && lang === "uk") return base;
  if (!trimmed) return `${base}${lang}/`;
  return `${base}${prefix}${trimmed}/`;
}

export function stripLocale(pathname: string): { lang: Lang; path: string } {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  let p = pathname;
  if (base && p.startsWith(base)) p = p.slice(base.length) || "/";
  if (!p.startsWith("/")) p = `/${p}`;
  let lang: Lang = "uk";
  if (p === "/en" || p.startsWith("/en/")) {
    lang = "en";
    p = p.slice(3) || "/";
  } else if (p === "/nl" || p.startsWith("/nl/")) {
    lang = "nl";
    p = p.slice(3) || "/";
  }
  if (!p.endsWith("/")) p = `${p}/`;
  return { lang, path: p };
}
