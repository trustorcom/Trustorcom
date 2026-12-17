import type { Locale } from "./config";
import en from "./dictionaries/en";
import vi from "./dictionaries/vi";
import ja from "./dictionaries/ja";
import ko from "./dictionaries/ko";

const dictionaries = { en, vi, ja, ko } as const;

export type Dictionary = typeof en;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
