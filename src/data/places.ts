import raw from "./places.csv?raw";
import { tx, type L } from "./types";
import { villages } from "./villages";

export type Place = {
  folder: string;
  name: string;
  village: string;
  lat: number;
  lon: number;
  address: string;
  source: string;
  slug: string;
};

export const FOLDERS = [
  "Села",
  "Магазини",
  "Підприємства та ферми",
  "Школи",
  "Церкви",
  "Памʼятки",
  "Інше",
] as const;

export const folderLabel: Record<string, L> = {
  "Села": tx("Села", "Villages", "Dorpen"),
  "Магазини": tx("Магазини", "Shops", "Winkels"),
  "Підприємства та ферми": tx("Підприємства та ферми", "Businesses and farms", "Bedrijven en boerderijen"),
  "Школи": tx("Школи", "Schools", "Scholen"),
  "Церкви": tx("Церкви", "Churches", "Kerken"),
  "Памʼятки": tx("Памʼятки", "Landmarks", "Bezienswaardigheden"),
  "Інше": tx("Інше", "Other", "Overig"),
};

const slugByVillage = new Map(villages.map((village) => [village.name.uk, village.slug]));

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
      continue;
    }
    if (char === ",") {
      row.push(field);
      field = "";
      continue;
    }
    if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      continue;
    }
    field += char;
  }
  if (field !== "" || row.length) {
    row.push(field);
    if (row.some((cell) => cell !== "")) rows.push(row);
  }
  return rows;
}

const table = parseCsv(raw.trim());
const header = table[0];
if (header.join(",") !== "folder,name,village,lat,lon,address,source") {
  throw new Error(`Unexpected places header: ${header.join(",")}`);
}

export const places: Place[] = table.slice(1).map((cells, index) => {
  const [folder, name, village, lat, lon, address, source] = cells;
  if (cells.length !== 7) throw new Error(`Place row ${index + 2} has ${cells.length} columns`);
  if (!FOLDERS.includes(folder as (typeof FOLDERS)[number])) throw new Error(`Unknown folder: ${folder}`);
  const slug = slugByVillage.get(village);
  if (!slug) throw new Error(`No village page for “${village}”`);
  const latitude = Number(lat);
  const longitude = Number(lon);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) throw new Error(`Bad coordinates for ${name}`);
  return { folder, name, village, lat: latitude, lon: longitude, address, source, slug };
});

export function placesForSlug(slug: string): Place[] {
  return places.filter((place) => place.slug === slug);
}

export function osmUrl(lat: number, lon: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;
}

export function googleUrl(lat: number, lon: number): string {
  return `https://www.google.com/maps?q=${lat},${lon}`;
}
