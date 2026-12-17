const conteneurCartes = document.getElementById("conteneurCartes");
const btnPrecedent = document.getElementById("btnReculer");
const btnSuivant = document.getElementById("btnAvancer");
const conteneurMedias = document.getElementById("Carts");
const btnMediaPrecedent = document.getElementById("btnMediaReculer");
const btnMediaSuivant = document.getElementById("btnMediaAvancer");

let audioActif;

document.querySelectorAll(".cart, .carte, .tr").forEach((carte) => {
  const lien = carte.querySelector("a, h1");
  const audio = carte.querySelector("audio");

  if (!lien || !audio) {
    return;
  }

  lien.addEventListener("mouseenter", () => {
    if (audioActif) {
      audioActif.pause();
    }

    audioActif = audio;
    audio.currentTime = 0;
    audio.play().catch((erreur) => {
      if (erreur.name !== "AbortError") {
        console.error("Impossible de lancer l'audio de cette carte :", erreur);
      }
    });
  });
});

btnAvancer.onclick = function () {
  conteneurCartes.scrollLeft += 270;
};

btnReculer.onclick = function () {
  conteneurCartes.scrollLeft -= 270;
};

btnMediaSuivant.onclick = function () {
  conteneurMedias.scrollLeft += 270;
};

btnMediaPrecedent.onclick = function () {
  conteneurMedias.scrollLeft -= 270;
};

