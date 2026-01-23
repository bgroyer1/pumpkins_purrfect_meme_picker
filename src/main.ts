/* ========= Imports ========= */
import catsData from "./data/catsData";
import type { CatsDataType } from "./types/types";
import { getElement } from "./utils/getElement";
import { getElements } from "./utils/getElement";

/* ======= Dom Elements ====== */

const emotionRadios = getElement<HTMLDivElement>("#emotion-radios");

/* ======= Functions ========= */

function getEmotionsArray(cats: CatsDataType[]): string[] {
  return Array.from(new Set(cats.flatMap((cat) => cat.emotionTags)));
}

function renderEmotionsRadios(cats: CatsDataType[]): void {
  const emotions = getEmotionsArray(cats);
  let radioHTML = "";
  emotions.forEach((emotion) => {
    radioHTML += `
      <div class='radio'>
        <label for='${emotion}'>${emotion}</label>
        <input 
          id='${emotion}' 
          type='radio' 
          name='emotion'
          value='${emotion}'
        />
      </div>
    `;
  });

  emotionRadios.innerHTML = radioHTML;

}

function highlightCheckedOption(e: Event): void {
  // remove highlight class on all elements
  const radios = getElements<HTMLDivElement>('.radio')
  radios.forEach(radio => radio.classList.remove('highlight'))
  // check to see if event target is an HTMLElement
  if (!(e.target instanceof HTMLElement)) return;
  // select the parent Radio using closest
  const parentRadio = e.target?.closest('.radio')
  // add highlight to both the input and the parentRadio
  e.target.classList.add('highlight')
  parentRadio?.classList.add('highlight')
}

/* ====== Event Listeners ===== */
 
emotionRadios.addEventListener('change', highlightCheckedOption);

/* ===== Function Calls ======= */

renderEmotionsRadios(catsData);

