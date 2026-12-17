const riddles = [
    {
        clue: '"Freedom is the right of all sentient beings."',
        secondClue: "Dans le film de 2007, la voix originale anglaise de cet Autobot est celle de Peter Cullen.",
        answers: ["Optimus Prime", "Megatron", "Ironhide"],
        answer: "Optimus Prime"
    },
    {
        clue: "Dans la série animée originale, ce Decepticon est doublé par Frank Welker et dirige les Decepticons.",
        secondClue: "Dans la gamme de jouets G1 d'origine, son mode alternatif est un pistolet Walther P38.",
        answers: ["Soundwave", "Megatron", "Starscream"],
        answer: "Megatron"
    },
    {
        clue: "Après que sa boîte vocale a été endommagée, cet Autobot communique à l'aide d'extraits de chansons et d'émissions de radio.",
        secondClue: "Dans le film de 2007, son premier véhicule sur Terre est une Chevrolet Camaro jaune de 1976.",
        answers: ["Bumblebee", "Jazz", "Hot Rod"],
        answer: "Bumblebee"
    },
    {
        clue: "Cet ambitieux Decepticon se transforme en F-22 Raptor dans le film de 2007.",
        secondClue: "Dans la série G1 originale, son mode alternatif est un F-15 Eagle.",
        answers: ["Thundercracker", "Starscream", "Skywarp"],
        answer: "Starscream"
    },
    {
        clue: '"Soundwave superior, Autobots inferior!" — ce Decepticon loyal déploie souvent des cassettes robots.',
        secondClue: "Ravage et Laserbeak comptent parmi ses cassettes robots.",
        answers: ["Shockwave", "Blitzwing", "Soundwave"],
        answer: "Soundwave"
    }
];

const clueText = document.querySelector("#clue-text");
const extraClue = document.querySelector("#extra-clue");
const extraClueText = document.querySelector("#extra-clue-text");
const revealClueButton = document.querySelector("#reveal-clue-button");
const choices = document.querySelector("#choices");
const answerFeedback = document.querySelector("#answer-feedback");
const roundStatus = document.querySelector("#round-status");
const scoreDisplay = document.querySelector("#score");
const nextButton = document.querySelector("#next-button");
const gamePanel = document.querySelector("#game-panel");
const resultPanel = document.querySelector("#result-panel");
const finalScore = document.querySelector("#final-score");
const restartButton = document.querySelector("#restart-button");

let currentRound = 0;
let score = 0;

function showRound() {
    const riddle = riddles[currentRound];

    roundStatus.textContent = `Indice ${currentRound + 1} sur ${riddles.length}`;
    scoreDisplay.textContent = String(score);
    clueText.textContent = riddle.clue;
    extraClueText.textContent = "";
    extraClue.hidden = true;
    revealClueButton.hidden = false;
    revealClueButton.disabled = false;
    revealClueButton.setAttribute("aria-expanded", "false");
    answerFeedback.textContent = "";
    answerFeedback.classList.remove("is-correct");
    nextButton.hidden = true;
    choices.replaceChildren();

    for (const answer of riddle.answers) {
        const button = document.createElement("button");
        button.className = "character-choice";
        button.type = "button";
        button.textContent = answer;
        button.addEventListener("click", () => checkAnswer(button, answer));
        choices.append(button);
    }
}

function revealSecondClue() {
    extraClueText.textContent = riddles[currentRound].secondClue;
    extraClue.hidden = false;
    revealClueButton.hidden = true;
    revealClueButton.setAttribute("aria-expanded", "true");
    extraClueText.focus();
}

function checkAnswer(selectedButton, selectedAnswer) {
    const correctAnswer = riddles[currentRound].answer;

    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add("is-incorrect");
        selectedButton.disabled = true;
        answerFeedback.textContent = "Pas tout à fait. Réessaie avec une autre proposition.";
        return;
    }

    score += 1;
    scoreDisplay.textContent = String(score);
    answerFeedback.textContent = `Exact ! C'est ${correctAnswer}. Voici ton prochain indice.`;
    answerFeedback.classList.add("is-correct");
    revealClueButton.hidden = true;
    revealClueButton.disabled = true;

    for (const button of choices.querySelectorAll("button")) {
        button.disabled = true;
        if (button === selectedButton) {
            button.classList.add("is-correct");
        }
    }

    nextButton.textContent = currentRound === riddles.length - 1 ? "Voir le résultat" : "Indice suivant →";
    nextButton.hidden = false;
    nextButton.focus();
}

function showNextRound() {
    currentRound += 1;

    if (currentRound === riddles.length) {
        gamePanel.hidden = true;
        resultPanel.hidden = false;
        finalScore.textContent = `Tu as identifié ${score} personnage${score === 1 ? "" : "s"} sur ${riddles.length}.`;
        restartButton.focus();
        return;
    }

    showRound();
    clueText.focus();
}

function restartGame() {
    currentRound = 0;
    score = 0;
    gamePanel.hidden = false;
    resultPanel.hidden = true;
    showRound();
    clueText.focus();
}

revealClueButton.addEventListener("click", revealSecondClue);
nextButton.addEventListener("click", showNextRound);
restartButton.addEventListener("click", restartGame);
showRound();
