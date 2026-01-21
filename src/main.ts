import catsData from "./data/catsData";
import type { CatsDataType } from "./types/types";

const emotionRadios = getElement<HTMLDivElement>('#emotion-radios')

function getElement<T extends Element>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Element not found: ${selector}`)
  return el;
}

function getEmotionsArray(cats: CatsDataType[]): string[] {
  return Array.from(new Set(cats.flatMap(cat => cat.emotionTags)))
}

function renderEmotionsRadios(cats: CatsDataType[]):void {
  const emotions = getEmotionsArray(cats);
  let emotionsHTML = ''
  emotions.forEach(emotion => {
    emotionsHTML += `<p>${emotion}</p>`
  })
  emotionRadios.innerHTML = emotionsHTML
}

renderEmotionsRadios(catsData)