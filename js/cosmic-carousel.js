const allCosmicFigures = [
    {
        name: "Primus",
        title: "LE CRÉATEUR DE CYBERTRON",
        description: "Le créateur des Transformers et l'architecte de leur monde.",
        accent: "#48e4d2",
        glow: "#176fc4",
        hoverSound: "https://cdn.freesound.org/previews/877/877982_19512113-lq.mp3",
        image: "https://i.pinimg.com/736x/60/9d/95/609d95e4ff8ae5dbad527a776c2b74ef.jpg",
        videoId: "TqvxKVqi2RA",
        abilities: ["Création des Transformers", "Transformation en planète Cybertron", "Pouvoirs cosmiques liés à la Matrice"],
    },
    {
        name: "Unicron",
        title: "LE DÉVOREUR DE MONDES",
        description: "Le colosse du Chaos, menace de tous les univers.",
        accent: "#ff3b50",
        glow: "#861344",
        hoverSound: "https://cdn.freesound.org/previews/879/879267_19512113-lq.mp3",
        image: "https://i.pinimg.com/1200x/6c/e8/76/6ce876edb4fd5cbede2994356a530ae5.jpg",
        videoId: "VKqaHbRB_AQ",
        abilities: ["Transformation en planète", "Dévoration de mondes", "Création et commandement de serviteurs"],
    },
];

const cosmicCarousel = document.getElementById("cosmic-carousel");
const cosmicCounter = document.getElementById("cosmic-counter");
const cosmicPrevious = document.querySelector(".cosmic-carousel__previous");
const cosmicNext = document.querySelector(".cosmic-carousel__next");
const cosmicSection = cosmicCarousel?.closest(".cosmic-carousel");
const cosmicFigures = allCosmicFigures.filter((figure) => figure.name.toLowerCase() === cosmicCarousel?.dataset.figure);
const cosmicDetailsDialog = document.getElementById("cosmic-details-dialog");
const cosmicDetailsTitle = document.getElementById("cosmic-details-title");
const cosmicDetailsVideo = document.getElementById("cosmic-details-video");
const cosmicDetailsDescription = document.getElementById("cosmic-details-description");
const cosmicDetailsAbilities = document.getElementById("cosmic-details-abilities");

if (
    !(cosmicCarousel instanceof HTMLElement)
    || !(cosmicCounter instanceof HTMLElement)
    || !(cosmicPrevious instanceof HTMLButtonElement)
    || !(cosmicNext instanceof HTMLButtonElement)
    || !(cosmicSection instanceof HTMLElement)
    || !(cosmicDetailsDialog instanceof HTMLDialogElement)
    || !(cosmicDetailsTitle instanceof HTMLElement)
    || !(cosmicDetailsVideo instanceof HTMLIFrameElement)
    || !(cosmicDetailsDescription instanceof HTMLElement)
    || !(cosmicDetailsAbilities instanceof HTMLElement)
    || cosmicFigures.length !== 1
) {
    throw new Error("Le carrousel cosmique ne trouve pas la figure attendue et ses éléments HTML.");
}

const figureMarkup = (figure) => `
    <article class="cosmic-slide" style="--cosmic-accent: ${figure.accent}; --cosmic-glow: ${figure.glow}; --cosmic-image: url('${figure.image}')" aria-label="${figure.name}">
        <div class="cosmic-slide__copy">
            <p class="cosmic-slide__eyebrow">TRANSFORMERS · ENTITÉ COSMIQUE</p>
            <h2 class="cosmic-slide__heading"><button class="cosmic-slide__name" type="button" aria-haspopup="dialog" aria-controls="cosmic-details-dialog">${figure.name}</button></h2>
            <p class="cosmic-slide__title">${figure.title}</p>
            <p class="cosmic-slide__description">${figure.description}</p>
        </div>
        <audio class="cosmic-slide__audio" src="${figure.hoverSound}" preload="auto"></audio>
    </article>`;

let activeCosmicAudio;
const cosmicSlides = cosmicFigures.map((figure) => {
    const slide = document.createElement("div");
    slide.className = "cosmic-slide-wrapper";
    slide.innerHTML = figureMarkup(figure);
    cosmicCarousel.append(slide);

    const nameButton = slide.querySelector(".cosmic-slide__name");
    const audio = slide.querySelector(".cosmic-slide__audio");

    nameButton.addEventListener("mouseenter", () => {
        if (activeCosmicAudio) {
            activeCosmicAudio.pause();
        }

        activeCosmicAudio = audio;
        audio.currentTime = 0;
        audio.play().catch((error) => {
            if (error.name !== "AbortError") {
                console.error(`Impossible de lancer l'audio de ${figure.name} :`, error);
            }
        });
    });

    return slide;
});

const openCosmicDetails = () => {
    const figure = cosmicFigures[cosmicIndex];
    cosmicDetailsDialog.style.setProperty("--cosmic-accent", figure.accent);
    cosmicDetailsTitle.textContent = figure.name;
    cosmicDetailsVideo.src = `https://www.youtube-nocookie.com/embed/${figure.videoId}`;
    cosmicDetailsVideo.title = `Vidéo de ${figure.name}`;
    cosmicDetailsDescription.textContent = figure.description;
    cosmicDetailsAbilities.replaceChildren(
        ...figure.abilities.map((ability) => {
            const item = document.createElement("li");
            item.textContent = ability;
            return item;
        }),
    );
    cosmicDetailsDialog.showModal();
};

cosmicSlides.forEach((slide) => {
    slide.querySelector(".cosmic-slide__name").addEventListener("click", openCosmicDetails);
});

cosmicDetailsDialog.querySelectorAll("[data-cosmic-dialog-close]").forEach((button) => {
    button.addEventListener("click", () => cosmicDetailsDialog.close());
});
cosmicDetailsDialog.addEventListener("close", () => {
    cosmicDetailsVideo.src = "about:blank";
});

let cosmicIndex = 0;

const showCosmicFigure = (index) => {
    cosmicIndex = (index + cosmicFigures.length) % cosmicFigures.length;
    cosmicSection.classList.toggle("is-single", cosmicFigures.length === 1);
    cosmicCarousel.style.setProperty("--cosmic-accent", cosmicFigures[cosmicIndex].accent);
    cosmicCarousel.style.setProperty("--cosmic-glow", cosmicFigures[cosmicIndex].glow);
    cosmicSlides.forEach((slide, slideIndex) => {
        const isCurrent = slideIndex === cosmicIndex;
        slide.classList.toggle("is-active", isCurrent);
        slide.setAttribute("aria-hidden", String(!isCurrent));
    });
    cosmicCounter.textContent = `${cosmicFigures[cosmicIndex].name} · ${cosmicIndex + 1} / ${cosmicFigures.length}`;
    if (cosmicFigures.length > 1) {
        cosmicPrevious.setAttribute("aria-label", `Afficher ${cosmicFigures[(cosmicIndex + cosmicFigures.length - 1) % cosmicFigures.length].name}`);
        cosmicNext.setAttribute("aria-label", `Afficher ${cosmicFigures[(cosmicIndex + 1) % cosmicFigures.length].name}`);
    }
};

if (cosmicFigures.length > 1) {
    cosmicPrevious.addEventListener("click", () => showCosmicFigure(cosmicIndex - 1));
    cosmicNext.addEventListener("click", () => showCosmicFigure(cosmicIndex + 1));
}
showCosmicFigure(cosmicIndex);
