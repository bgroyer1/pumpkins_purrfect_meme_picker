import catsData from "./data/catsData";
import type { CatsDataType } from "./types/types";

function getEmotionsArray(cats: CatsDataType[]): string[] {
  return Array.from(new Set(cats.flatMap(cat => cat.emotionTags)))
}

console.log(getEmotionsArray(catsData))