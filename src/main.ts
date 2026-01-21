import catsData from "./data/catsData";
import type { CatsDataType } from "./types/types";

const emotionRadios = getElement<HTMLDivElement>("#emotion-radios");

function getElement<T extends Element>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);
  return el;
}

function getEmotionsArray(cats: CatsDataType[]): string[] {
  return Array.from(new Set(cats.flatMap((cat) => cat.emotionTags)));
}

function renderEmotionsRadios(cats: CatsDataType[]): void {
  const emotions = getEmotionsArray(cats);
  let emotionsHTML = "";
  emotions.forEach((emotion) => {
    emotionsHTML += `
      <div class="flex items-center justify-between border-b border-b-solid border-b-gray-border py-1 px-2">
        <label for='${emotion}'>
          ${emotion}
        </label>
        <input id='${emotion}' name='emotion' type='radio' class='peer cursor-pointer'>
      </div>
    `;
  });
  emotionRadios.innerHTML = emotionsHTML;
}

renderEmotionsRadios(catsData);
