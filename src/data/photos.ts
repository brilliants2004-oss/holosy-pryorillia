import raw from "./photos.json";
import type { L } from "./types";

export type PhotoCat = "landscape" | "wild" | "farm" | "place";

export type Photo = {
  key: string;
  cat: PhotoCat;
  alt: L;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
  w: number;
  h: number;
  widths: number[];
};

export const allPhotos: Photo[] = raw as Photo[];
const byKey = new Map(allPhotos.map((p) => [p.key, p]));

export function photo(key: string): Photo {
  const p = byKey.get(key);
  if (!p) throw new Error(`Unknown photo ${key}`);
  return p;
}

export const natureOf = (cat: PhotoCat) => allPhotos.filter((p) => p.cat === cat);
export const naturePhotos = allPhotos.filter((p) => p.cat !== "place");

const base = () => import.meta.env.BASE_URL;
export const photoSrc = (p: Photo, w: number) => {
  const best = p.widths.includes(w) ? w : p.widths[p.widths.length - 1];
  return `${base()}img/p/${p.key}-${best}.webp`;
};
export const photoSrcset = (p: Photo) => p.widths.map((w) => `${base()}img/p/${p.key}-${w}.webp ${w}w`).join(", ");
