const wordText = document.querySelector(".word");
const hintText = document.querySelector(".hint span");
const timeText = document.querySelector(".time b");
const inputField = document.querySelector("input");
const langSelect = document.getElementById("lang");
const refreshBtn = document.querySelector(".refresh-word");
const checkBtn = document.querySelector(".check-word");

let correctWord, timer;
let lang = langSelect.value;


const initTimer = maxTime => {
    clearInterval(timer);
    timer = setInterval(() => {
        if (maxTime > 0) {
            maxTime--;
            return timeText.innerHTML = maxTime;
        }
        clearInterval(timer);
        alert(`Time off! ${correctWord.toUpperCase()} was the correct word`);
        initGame(lang);
    }, 1000)
}

const initGame = (langSelect = "en") => {
    initTimer(45);
    if (langSelect === "id") {
        words = wordsID;
    } else {
        words = wordsEN;
    }

    let randomObj = words[Math.floor(Math.random() * words.length)];
    let wordArray = randomObj.word.split("");
    for (let i = wordArray.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [wordArray[i], wordArray[j]] = [wordArray[j], wordArray[i]];
    }
    wordText.innerHTML = wordArray.join("");
    hintText.innerHTML = randomObj.hint;
    correctWord = randomObj.word.toLowerCase();
    inputField.value = "";
    inputField.setAttribute("maxlength", correctWord.length);
}


const checkWord = () => {
    let userWord = inputField.value.toLocaleLowerCase();
    if (!userWord) return alert(`Please enter a word check`);
    if (userWord !== correctWord) return alert(`Oops! ${userWord} is not a correct word`);
    alert(`Congratulation! ${userWord.toUpperCase()} is a correct word`);
    initGame(lang);
}

initGame(lang);

refreshBtn.addEventListener("click", () => initGame(lang));
checkBtn.addEventListener("click", checkWord);
langSelect.addEventListener("change", () => {
    lang = langSelect.value;
    initGame(lang);
    initTimer(45);
});
