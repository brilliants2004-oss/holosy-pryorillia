export type Lang = "uk" | "en" | "nl";

export type L = Record<Lang, string>;

export const tx = (uk: string, en: string, nl: string): L => ({ uk, en, nl });

export type Source = {
  id: string;
  title: string;
  href: string;
};

export type Fact = {
  text: L;
  source: string;
};

export type GroupId =
  | "mohyliv"
  | "tsarychanka"
  | "kytaihorod"
  | "liashkivka"
  | "petrykivka"
  | "magdalynivka"
  | "poltava";

export type VillageKind = "village" | "settlement" | "town" | "quarter";

export type VideoLink = {
  title: L;
  href: string;
};

export type VillageSection = {
  id: string;
  title: L;
  items: Fact[];
};

export type Village = {
  slug: string;
  name: L;
  kind: VillageKind;
  group: GroupId;
  lead: L;
  chips: L[];
  sections: VillageSection[];
  videos: VideoLink[];
  links: { label: L; href: string }[];
};

export type PersonCategory = "culture" | "science" | "heroes" | "community" | "makers";

export type Person = {
  id: string;
  name: L;
  years?: string;
  place: string;
  category: PersonCategory;
  role: L;
  bio?: L;
  source: string;
};

export type Tradition = {
  id: string;
  title: L;
  place: string;
  text: Fact[];
};

export type DirType = "food" | "shop" | "stay" | "agro" | "org" | "faith";

export type DirectoryItem = {
  id: string;
  name: string;
  type: DirType;
  place: string;
  address: string;
  phone: string;
  links: { label: string; href: string }[];
  source: string;
};
