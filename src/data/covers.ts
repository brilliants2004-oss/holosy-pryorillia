import type { GroupId } from "./types";
import { tx } from "./types";
import { natureOf, photo, type Photo } from "./photos";
import { villages } from "./villages";

export { allPhotos, photo, photoSrc, photoSrcset } from "./photos";
export type { Photo } from "./photos";

/** Accent colour per community (card borders, overlays). */
export const groupTone: Record<GroupId, string> = {
  mohyliv: "#2f6f64",
  tsarychanka: "#3b6ea5",
  kytaihorod: "#8c4a32",
  liashkivka: "#5d7d3a",
  petrykivka: "#b8402f",
  magdalynivka: "#a68456",
  poltava: "#6b5b95",
};

export const groupCoverKey: Record<GroupId, string> = {
  mohyliv: "oril-bend",
  tsarychanka: "sunflowers",
  kytaihorod: "church-kytaihorod",
  liashkivka: "oril-floodplain",
  petrykivka: "petrykivka-plate",
  magdalynivka: "feather-grass",
  poltava: "dnipro-evening",
};

export const heroPhoto: Photo = photo("oril-sunset");
export const groupCover = (g: GroupId): Photo => photo(groupCoverKey[g]);

// A distinct landscape for (nearly) every village: walk the landscape pool with a step coprime to its size.
const pool = natureOf("landscape");
const STEP = 4;
const own: Record<string, string> = {
  tsarychanka: "church-tsarychanka",
  kytaihorod: "church-kytaihorod",
  kobeliaky: "church-kobeliaky",
  petrykivka: "petrykivka-plate",
};
export function villageCover(slug: string): Photo {
  if (own[slug]) return photo(own[slug]);
  const i = Math.max(0, villages.findIndex((v) => v.slug === slug));
  return pool[(i * STEP) % pool.length];
}

/** Six nature photos per village (landscape, wild animals, farm animals), rotated by village so pages differ. */
export function villageGallery(slug: string): Photo[] {
  const i = Math.max(0, villages.findIndex((v) => v.slug === slug));
  const pick = (cat: "landscape" | "wild" | "farm", n: number, shift: number) => {
    const list = natureOf(cat);
    return Array.from({ length: n }, (_, k) => list[(i * 2 + shift + k) % list.length]);
  };
  const cover = villageCover(slug).key;
  const out = [...pick("wild", 2, 0), ...pick("landscape", 2, 3), ...pick("farm", 2, 1), ...pick("wild", 1, 5)];
  return out.filter((p, idx, a) => p.key !== cover && a.findIndex((q) => q.key === p.key) === idx);
}

export const pageCover: Record<string, string> = {
  "/villages/": "oril-july",
  "/people/": "feather-grass",
  "/traditions/": "oril-autumn",
  "/community/": "storks-nest",
  "/masters/": "sunflowers",
  "/videos/": "oril-sunset",
  "/poetry/": "misty-dawn",
  "/sources/": "oak-forest",
  "/about/": "oril-calm",
  "/social/": "oril-lilies",
  "/app/": "oril-bank",
  "/directory/": "herd",
  "/map/": "oril-bend",
  "/transparency/": "oril-river",
  "/nature/": "wild-geese",
};

export const galleryLabels = {
  all: tx("Усе", "All", "Alles"),
  landscape: tx("Краєвиди", "Landscapes", "Landschappen"),
  wild: tx("Дикі тварини й птахи", "Wild animals and birds", "Wilde dieren en vogels"),
  farm: tx("Свійські тварини", "Farm and village animals", "Huisdieren en boerderijdieren"),
  title: tx("Природа Приорілля", "Nature of Pryorillia", "Natuur van Pryorillia"),
  lead: tx(
    "Орільські плавні, степ, поля й ліси, лелеки та чаплі, лисиці й зайці, коні, кози та сільські коти.",
    "Oril backwaters, steppe, fields and forests; storks and herons, foxes and hares, horses, goats and village cats.",
    "De Oril-uiterwaarden, steppe, velden en bossen; ooievaars en reigers, vossen en hazen, paarden, geiten en dorpskatten.",
  ),
  more: tx("Усі фото", "All photos", "Alle foto’s"),
  note: tx(
    "Фото з Wikimedia Commons: природа й тварини України та сусідніх країв як ілюстрація регіону. Автори й ліцензії — на сторінці «Джерела».",
    "Photos from Wikimedia Commons: nature and animals of Ukraine and its surroundings as an illustration of the region. Authors and licences are on the Sources page.",
    "Foto’s van Wikimedia Commons: natuur en dieren uit Oekraïne en omgeving als illustratie van de streek. Auteurs en licenties staan op de pagina Bronnen.",
  ),
  close: tx("Закрити", "Close", "Sluiten"),
  photo: tx("Фото", "Photo", "Foto"),
};
