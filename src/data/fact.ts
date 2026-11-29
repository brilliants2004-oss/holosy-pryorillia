import { tx, type Fact, type L, type VillageSection } from "./types";

export const f = (uk: string, en: string, nl: string, source: string): Fact => ({
  text: tx(uk, en, nl),
  source,
});

export const sec = (id: string, uk: string, en: string, nl: string, items: Fact[]): VillageSection => ({
  id,
  title: tx(uk, en, nl),
  items,
});

export const link = (uk: string, en: string, nl: string, href: string): { label: L; href: string } => ({
  label: tx(uk, en, nl),
  href,
});
