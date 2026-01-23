/* ========= Imports ========= */
import catsData from "./data/catsData";
import type { CatsDataType } from "./types/types";
import { getElement } from "./utils/getElement";
import { getElements } from "./utils/getElement";

/* ======= Dom Elements ====== */

const emotionRadios = getElement<HTMLDivElement>("#emotion-radios");
const getImageBtn = getElement<HTMLButtonElement>("#get-image-btn");
const memeModal = getElement<HTMLDivElement>("#meme-modal");
const memeModalInner = getElement<HTMLDivElement>("#meme-modal-inner");
const closeModalBtn = getElement<HTMLButtonElement>("#meme-modal-close-btn");
const errorDiv = getElement<HTMLSpanElement>(".error-div");
const gifsOnly = getElement<HTMLInputElement>('#gifs-only-option')

/* ======= Functions ========= */

function closeModal() {
  memeModal.style.display = "none";
}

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
  const radios = getElements<HTMLDivElement>(".radio");
  radios.forEach((radio) => radio.classList.remove("highlight"));
  // check to see if event target is an HTMLElement
  if (!(e.target instanceof HTMLElement)) return;
  // select the parent Radio using closest
  const parentRadio = e.target?.closest(".radio");
  // add highlight to both the input and the parentRadio
  parentRadio?.classList.add("highlight");
}

function getMatchingCatsArray(cats: CatsDataType[]): void {
  // clear the errorDiv
  errorDiv.textContent = "";
  // look for a checked input
  const checkedInput = document.querySelector<HTMLInputElement>(
    `input[type='radio']:checked`,
  );
  // if no checked input, update errorDiv and return
  if (!checkedInput) {
    errorDiv.innerHTML = `<p>please select a mood</p>`;
    return;
  }
  //grab the input id
  const radioInputValue = checkedInput.value;
  // filter an array based on this input
  const matchingCatsArray = gifsOnly.checked 
  ? cats.filter(cat => cat.emotionTags.includes(radioInputValue) && cat.isGif)
  : cats.filter(cat => cat.emotionTags.includes(radioInputValue))
  // call get singleCatObject
  getSingleCatObject(matchingCatsArray);
}

function getSingleCatObject(cats: CatsDataType[]): void {
  const randomIndex = Math.floor(Math.random() * cats.length);

  const singleCatObject = cats[randomIndex];

  displayCatImage(singleCatObject);
}

function displayCatImage(cat: CatsDataType): void {
  memeModal.style.display = "flex";

  const imgSRC = cat.image;

  const altText = cat.alt;

  memeModalInner.innerHTML = `
    <img class='cat-img' src="./${imgSRC}" alt ="${altText}"/> 
  `;
}

/* ====== Event Listeners ===== */

closeModalBtn.addEventListener("click", closeModal);
emotionRadios.addEventListener("change", highlightCheckedOption);
getImageBtn.addEventListener("click", () => getMatchingCatsArray(catsData));

/* ===== Function Calls ======= */

renderEmotionsRadios(catsData);
