import type { Village } from "../types";
import { SOURCES } from "../sources";
import { coreVillages } from "./core";
import { orilVillages } from "./oril";
import { townVillages } from "./towns";
import { restVillages } from "./rest";

export const villages: Village[] = [...coreVillages, ...restVillages, ...orilVillages, ...townVillages];

const slugs = new Set<string>();
for (const village of villages) {
  if (slugs.has(village.slug)) throw new Error(`Duplicate village slug: ${village.slug}`);
  slugs.add(village.slug);
  for (const section of village.sections) {
    for (const item of section.items) {
      if (!SOURCES[item.source]) throw new Error(`Missing source ${item.source} on ${village.slug}`);
    }
  }
  for (const item of village.links) {
    if (item.href.startsWith("/villages/")) {
      const slug = item.href.split("/").filter(Boolean).pop();
      if (slug && !villages.some((v) => v.slug === slug) && !coreVillages.concat(restVillages, orilVillages, townVillages).some((v) => v.slug === slug)) {
        throw new Error(`Broken village link ${item.href}`);
      }
    }
  }
}

export function villageBySlug(slug: string): Village | undefined {
  return villages.find((v) => v.slug === slug);
}

export function villagesInGroup(group: Village["group"]): Village[] {
  return villages.filter((v) => v.group === group);
}
