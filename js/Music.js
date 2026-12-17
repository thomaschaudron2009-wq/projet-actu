const answerOptions = [
    { title: "The Transformers (thème de la série G1)", author: "Robert J. Walsh", correct: true },
    { title: "The Touch", author: "Stan Bush et Jim Vallance", correct: false },
    { title: "Arrival to Earth", author: "Steve Jablonsky", correct: false },
    { title: "Dare to Be Stupid", author: '"Weird Al" Yankovic', correct: false }
];

const musicOptions = document.querySelector("#music-options");
const musicFeedback = document.querySelector("#music-feedback");
const musicScore = document.querySelector("#music-score");
const musicResult = document.querySelector("#music-result");
const musicAnswer = document.querySelector("#music-answer");
const musicReplay = document.querySelector("#music-replay");
const musicAudio = document.querySelector("#music-audio");

function renderOptions() {
    musicOptions.replaceChildren();

    answerOptions.forEach((option, index) => {
        const button = document.createElement("button");
        const label = document.createElement("span");
        const title = document.createElement("span");
        const author = document.createElement("span");
        const number = document.createElement("span");

        button.className = "music-choice";
        button.type = "button";
        label.className = "music-choice__label";
        title.className = "music-choice__title";
        author.className = "music-choice__author";
        number.className = "music-choice__number";
        number.setAttribute("aria-hidden", "true");
        title.textContent = option.title;
        author.textContent = `Compositeur : ${option.author}`;
        number.textContent = String(index + 1).padStart(2, "0");

        label.append(title, author);
        button.append(label, number);
        button.addEventListener("click", () => selectAnswer(button, option));
        musicOptions.append(button);
    });
}

function selectAnswer(button, option) {
    if (option.correct) {
        button.classList.add("is-correct");
        musicFeedback.textContent = "Exact ! Tu as identifié le générique original de Transformers G1.";
        musicFeedback.classList.add("is-correct");
        musicScore.textContent = "1";
        musicAnswer.textContent = `« ${option.title} » — composé par ${option.author}.`;
        musicResult.hidden = false;

        for (const choice of musicOptions.querySelectorAll("button")) {
            choice.disabled = true;
        }

        musicReplay.focus();
        return;
    }

    button.classList.add("is-incorrect");
    button.disabled = true;
    musicFeedback.textContent = "Ce n'est pas la bonne combinaison. Réessaie : il n'y a pas de pénalité.";
}

function replayChallenge() {
    musicFeedback.textContent = "";
    musicFeedback.classList.remove("is-correct");
    musicScore.textContent = "0";
    musicAnswer.textContent = "";
    musicResult.hidden = true;
    musicAudio.pause();
    musicAudio.currentTime = 0;
    renderOptions();
}

musicAudio.addEventListener("error", () => {
    musicFeedback.classList.remove("is-correct");
    musicFeedback.textContent = "L'extrait audio n'a pas pu être chargé. Vérifie que le fichier est présent dans le dossier music.";
});
musicReplay.addEventListener("click", replayChallenge);
renderOptions();
