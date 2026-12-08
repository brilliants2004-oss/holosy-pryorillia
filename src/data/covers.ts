import type { GroupId, L } from "./types";
import { tx } from "./types";

export type Photo = {
  file: string; // file name stem in public/img (…-l.jpg, …-s.jpg)
  alt: L;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
  tone: string; // accent colour for the card overlay
  position?: string; // CSS object-position
};

const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const BYSA3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const oril = (n: string) =>
  `https://commons.wikimedia.org/wiki/File:The_Oril_(%D0%9E%D1%80%D1%96%D0%BB%D1%8C)_is_a_river_in_Ukraine,_a_left_tributary_of_Dnipro_${n}.jpg`;

export const heroPhoto: Photo = {
  file: "hero",
  alt: tx("Річка Оріль серед очерету й верб", "The Oril river among reeds and willows", "De rivier de Oril tussen riet en wilgen"),
  title: "The Oril (Оріль) is a river in Ukraine, a left tributary of Dnipro 01.jpg",
  author: "Novoklimov",
  license: "CC0",
  licenseUrl: CC0,
  page: oril("01"),
  tone: "#1b4a45",
};

export const covers: Record<GroupId, Photo> = {
  mohyliv: {
    file: "mohyliv",
    alt: tx("Оріль біля Могилева", "The Oril near Mohyliv", "De Oril bij Mohyliv"),
    title: "The Oril (Оріль) is a river in Ukraine, a left tributary of Dnipro 05.jpg",
    author: "Novoklimov", license: "CC0", licenseUrl: CC0, page: oril("05"), tone: "#2f6f64",
  },
  tsarychanka: {
    file: "tsarychanka",
    alt: tx("Покровський собор у Царичанці", "The Intercession church in Tsarychanka", "De Voorspraakkerk in Tsarytsjanka"),
    title: "Tsarychanka cathedral.JPG",
    author: "Skoropadsky", license: "CC BY-SA 4.0", licenseUrl: BYSA4,
    page: "https://commons.wikimedia.org/wiki/File:Tsarychanka_cathedral.JPG", tone: "#3b6ea5",
  },
  kytaihorod: {
    file: "kytaihorod",
    alt: tx("Успенська церква в Китайгороді", "The Dormition church in Kytaihorod", "De Ontslapeniskerk in Kytajhorod"),
    title: "Dormition Church, Kytaihorod, Tsarychanka Raion 1.jpg",
    author: "Інна Нікітіна", license: "CC BY-SA 4.0", licenseUrl: BYSA4,
    page: "https://commons.wikimedia.org/wiki/File:Dormition_Church,_Kytaihorod,_Tsarychanka_Raion_1.jpg", tone: "#8c4a32",
  },
  liashkivka: {
    file: "liashkivka",
    alt: tx("Заплава Орелі влітку", "The Oril floodplain in summer", "Het overstromingsgebied van de Oril in de zomer"),
    title: "The Oril (Оріль) is a river in Ukraine, a left tributary of Dnipro 08.jpg",
    author: "Novoklimov", license: "CC0", licenseUrl: CC0, page: oril("08"), tone: "#5d7d3a",
  },
  petrykivka: {
    file: "petrykivka",
    alt: tx("Петриківський розпис на дерев'яній тарілі", "Petrykivka painting on a wooden plate", "Petrykivka-schildering op een houten bord"),
    title: "Таріль дерев'яна \"Серпень\".jpg",
    author: "Zharko140", license: "CC BY-SA 3.0", licenseUrl: BYSA3,
    page: "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B0%D1%80%D1%96%D0%BB%D1%8C_%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%27%D1%8F%D0%BD%D0%B0_%22%D0%A1%D0%B5%D1%80%D0%BF%D0%B5%D0%BD%D1%8C%22.jpg",
    tone: "#b8402f", position: "center",
  },
  magdalynivka: {
    file: "magdalynivka",
    alt: tx("Тиха вода й дерева над Орелью", "Quiet water and trees along the Oril", "Stil water en bomen langs de Oril"),
    title: "The Oril (Оріль) is a river in Ukraine, a left tributary of Dnipro 11.jpg",
    author: "Novoklimov", license: "CC0", licenseUrl: CC0, page: oril("11"), tone: "#a68456",
  },
  poltava: {
    file: "poltava",
    alt: tx("Собор у Кобеляках", "The cathedral in Kobeliaky", "De kathedraal in Kobeliaky"),
    title: "Kobeliaky Cathedral.JPG",
    author: "Skoropadsky", license: "CC BY-SA 4.0", licenseUrl: BYSA4,
    page: "https://commons.wikimedia.org/wiki/File:Kobeliaky_Cathedral.JPG", tone: "#6b5b95",
  },
};

export const allPhotos: Photo[] = [heroPhoto, ...Object.values(covers)];

export const img = (photo: Photo, size: "l" | "s") => `${import.meta.env.BASE_URL}img/${photo.file}-${size}.jpg`;
