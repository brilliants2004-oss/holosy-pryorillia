import { tx, type L, type Village } from "../data/types";

export type Topic = { id: string; label: L; hue: string };

const topics: Record<string, Topic> = {
  history: { id: "history", label: tx("Історія", "History", "Geschiedenis"), hue: "clay" },
  nature: { id: "nature", label: tx("Природа", "Nature", "Natuur"), hue: "green" },
  people: { id: "people", label: tx("Люди", "People", "Mensen"), hue: "blue" },
  shops: { id: "shops", label: tx("Господарства і місця", "Farms and places", "Bedrijven en plekken"), hue: "gold" },
  school: { id: "school", label: tx("Школа", "School", "School"), hue: "blue" },
  sport: { id: "sport", label: tx("Спорт", "Sport", "Sport"), hue: "green" },
  culture: { id: "culture", label: tx("Пам'ятки", "Landmarks", "Bezienswaardigheden"), hue: "red" },
};

const byId: Record<string, string> = {
  history: "history", kalytva: "history", leliia: "nature", sights: "culture", faith: "culture", churches: "culture",
  art: "culture", school: "school", sport: "sport", farms: "shops", stay: "shops", life: "people", people: "people",
};

/** Topic tags derived from the sections a village page already has. */
export function topicTags(village: Village): Topic[] {
  const seen = new Set<string>();
  const out: Topic[] = [];
  for (const s of village.sections) {
    const key = byId[s.id];
    if (key && !seen.has(key)) {
      seen.add(key);
      out.push(topics[key]);
    }
  }
  return out;
}
