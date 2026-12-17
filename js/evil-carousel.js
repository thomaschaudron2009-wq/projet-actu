const servants = [
    {
        name: "Galvatron",
        accent: "#ff3b4d",
        videoId: "VnpGZ-zsS9s",
        image: "https://i.pinimg.com/474x/20/89/88/2089889ad7d2a6f78dcfcd91b05eec0d.jpg",
        description: "Reforgé par Unicron à partir de Megatron, Galvatron devient son commandant et mène ses armées. Sa loyauté est souvent mise à l'épreuve par son ambition et sa volonté de régner.",
        abilities: ["Puissance de feu dévastatrice", "Commandement des forces de Unicron", "Grande résistance au combat"],
    },
    {
        name: "Cyclonus",
        accent: "#a77bff",
        videoId: "OBemXsxoOys",
        image: "https://i.pinimg.com/474x/e6/e5/c3/e6e5c36363b9b38d5793f815344e7f98.jpg",
        description: "Créé par Unicron pour servir Galvatron, Cyclonus est un guerrier discipliné et un pilote d'élite. Il reste l'un des lieutenants les plus fidèles de son maître.",
        abilities: ["Transformation en intercepteur", "Pilotage et combat aérien", "Stratégie militaire"],
    },
    {
        name: "Scourge",
        accent: "#48c9d8",
        videoId: "kMhI0UcNSKw",
        image: "https://i.pinimg.com/474x/6d/81/0d/6d810dd6c8be7023bcd00d823ce4276b.jpg",
        description: "Unicron transforme Scourge en chasseur et lui confie le commandement des Sweeps. Il traque les ennemis de son maître avec une détermination implacable.",
        abilities: ["Transformation en vaisseau de combat", "Commandement des Sweeps", "Pistage de ses cibles"],
    },
    {
        name: "Sideways",
        accent: "#e43d8b",
        videoId: "rSSNWorxiMQ",
        image: "https://i.pinimg.com/474x/20/34/b9/2034b91af1f10210d745f261edae38d1.jpg",
        description: "Dans Transformers: Armada, Sideways sert Unicron en attisant le conflit entre les Autobots et les Decepticons. Maître des intrigues, il dissimule ses véritables intentions.",
        abilities: ["Manipulation et tromperie", "Changement d'allégeance apparent", "Combat avec ses deux modes alternatifs"],
    },
    {
        name: "Nemesis Prime",
        accent: "#8c2638",
        videoId: "V8xGC42Dv6I",
        image: "https://i.pinimg.com/474x/01/c9/8c/01c98c4b095bbb1fca2ffd093b45e7a5.jpg",
        description: "Dans plusieurs récits, Nemesis Prime est une version corrompue ou un double maléfique d'Optimus Prime, parfois créé ou contrôlé par Unicron.",
        abilities: ["Force comparable à celle d'Optimus Prime", "Arsenal de combat lourd", "Résistance et endurance élevées"],
    },
    {
        name: "Thunderwing",
        accent: "#d39448",
        videoId: "-0DvOuxstgw",
        image: "https://i.pinimg.com/474x/af/8b/82/af8b82148c0e260f40815802eadc28db.jpg",
        description: "Guerrier ambitieux et extrêmement puissant, Thunderwing est associé aux machinations d'Unicron dans certains récits des comics Transformers. Son pouvoir le rend aussi dangereux pour ses alliés que pour ses ennemis.",
        abilities: ["Puissance de combat exceptionnelle", "Armure et résistance renforcées", "Grande ambition stratégique"],
    },
    {
        name: "Bludgeon",
        accent: "#66b879",
        videoId: "X3jSbuzvSmk",
        image: "https://i.pinimg.com/474x/42/a4/7e/42a47e39d0f985fc41d420993fd98234.jpg",
        description: "Bludgeon est un redoutable maître du combat et un guerrier mystique. Son rôle auprès d'Unicron varie selon les continuités, où il peut être entraîné dans les conflits liés au Chaos Bringer.",
        abilities: ["Maîtrise des arts martiaux cybertroniens", "Expertise au sabre", "Tacticien aguerri"],
    },
];

const carousel = document.getElementById("evil-carousel");
const counter = document.getElementById("evil-counter");
const previousButton = document.querySelector(".evil-carousel__previous");
const nextButton = document.querySelector(".evil-carousel__next");
const detailsButton = document.getElementById("evil-details-button");
const detailsDialog = document.getElementById("evil-details-dialog");
const detailsTitle = document.getElementById("evil-details-title");
const detailsImage = document.getElementById("evil-details-image");
const detailsVideo = document.getElementById("evil-details-video");
const detailsVideoLink = document.getElementById("evil-details-video-link");
const detailsDescription = document.getElementById("evil-details-description");
const detailsAbilities = document.getElementById("evil-details-abilities");

if (
    !(carousel instanceof HTMLElement)
    || !(counter instanceof HTMLElement)
    || !(previousButton instanceof HTMLButtonElement)
    || !(nextButton instanceof HTMLButtonElement)
    || !(detailsButton instanceof HTMLButtonElement)
    || !(detailsDialog instanceof HTMLDialogElement)
    || !(detailsTitle instanceof HTMLElement)
    || !(detailsImage instanceof HTMLElement)
    || !(detailsVideo instanceof HTMLIFrameElement)
    || !(detailsVideoLink instanceof HTMLAnchorElement)
    || !(detailsDescription instanceof HTMLElement)
    || !(detailsAbilities instanceof HTMLElement)
) {
    throw new Error("Le carrousel des serviteurs d'Unicron ne trouve pas ses éléments HTML.");
}

const portrait = (index, accent, instance = "carousel") => {
    const portraitId = `${instance}-${index}`;
    return `
    <svg class="evil-card__portrait" viewBox="0 0 240 300" role="img" aria-label="Portrait illustré de ${servants[index].name}" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="evil-metal-${portraitId}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f2f1f6"/>
                <stop offset=".42" stop-color="#697080"/>
                <stop offset="1" stop-color="#201822"/>
            </linearGradient>
            <radialGradient id="evil-glow-${portraitId}">
                <stop stop-color="${accent}" stop-opacity=".6"/>
                <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
            </radialGradient>
        </defs>
        <rect width="240" height="300" fill="#09070c"/>
        <circle cx="120" cy="116" r="112" fill="url(#evil-glow-${portraitId})"/>
        <path d="M37 273 49 222 80 197 84 163 66 138 77 91 103 61 120 48 137 61 163 91 174 138 156 163 160 197 191 222 203 273Z" fill="url(#evil-metal-${portraitId})" stroke="${accent}" stroke-width="3"/>
        <path d="m67 137 18-51 26-21 9 23 9-23 26 21 18 51-19-9-13 12h-42l-13-12Z" fill="#30303c" stroke="#dbe0e9" stroke-width="3"/>
        <path d="m86 132 28-8-4 14-24 5Zm68 0-28-8 4 14 24 5Z" fill="${accent}"/>
        <path d="m101 160 19-9 19 9-6 28-13 11-13-11Z" fill="#302b37" stroke="#e1e4ec" stroke-width="3"/>
        <path d="M86 210h68l25 23-10 40H71l-10-40Z" fill="#292532" stroke="${accent}" stroke-width="3"/>
        <path d="m98 224 22 12 22-12-8 29h-28Z" fill="${accent}" opacity=".85"/>
        <path d="M51 118 34 145l18 37 19-17m118-47 17 27-18 37-19-17" fill="none" stroke="#b7bdca" stroke-width="8" stroke-linejoin="round"/>
        <path d="M94 96 120 77l26 19M89 178l31 14 31-14" fill="none" stroke="#f4f2f7" stroke-opacity=".55" stroke-width="3"/>
        <circle cx="120" cy="246" r="9" fill="${accent}"/>
    </svg>`;
};

    const setCharacterPortrait = (container, character) => {
        const image = document.createElement("img");
        image.className = "evil-details-photo";
        image.src = character.image;
        image.alt = `Image de ${character.name}`;
        image.loading = "lazy";
        container.replaceChildren(image);
    };

const addHoverPhoto = (card, character) => {
    const showPhoto = () => {
        if (card.querySelector(".evil-card__photo")) {
            return;
        }

        const image = document.createElement("img");
        image.className = "evil-card__photo";
        image.src = character.image;
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        image.loading = "lazy";
        image.addEventListener("load", () => card.classList.add("has-photo"), { once: true });
        image.addEventListener("error", () => {
            console.error(`Impossible de charger l'image de ${character.name}: ${character.image}`);
            image.remove();
        }, { once: true });
        card.insertBefore(image, card.querySelector(".evil-card__name"));
    };

    card.addEventListener("pointerenter", showPhoto, { once: true });
    card.addEventListener("focusin", showPhoto, { once: true });
};

const cards = servants.map((servant, index) => {
    const card = document.createElement("article");
    card.className = "evil-card";
    card.style.setProperty("--evil-accent", servant.accent);
    card.setAttribute("aria-label", `${servant.name}, serviteur ${index + 1} sur ${servants.length}`);
    card.tabIndex = 0;
    card.innerHTML = `${portrait(index, servant.accent)}<h3 class="evil-card__name">${servant.name}</h3>`;
    addHoverPhoto(card, servant);
    carousel.append(card);
    return card;
});

let currentIndex = 0;

const showServant = (index) => {
    currentIndex = (index + servants.length) % servants.length;

    cards.forEach((card, cardIndex) => {
        card.classList.remove("is-previous", "is-current", "is-next");
        card.removeAttribute("hidden");

        if (cardIndex === currentIndex) {
            card.classList.add("is-current");
            card.setAttribute("aria-hidden", "false");
        } else if (cardIndex === (currentIndex + servants.length - 1) % servants.length) {
            card.classList.add("is-previous");
            card.setAttribute("aria-hidden", "false");
        } else if (cardIndex === (currentIndex + 1) % servants.length) {
            card.classList.add("is-next");
            card.setAttribute("aria-hidden", "false");
        } else {
            card.setAttribute("hidden", "");
            card.setAttribute("aria-hidden", "true");
        }
    });

    counter.textContent = `${currentIndex + 1} / ${servants.length}`;
    detailsButton.setAttribute("aria-label", `En savoir plus sur ${servants[currentIndex].name}`);
};

previousButton.addEventListener("click", () => showServant(currentIndex - 1));
nextButton.addEventListener("click", () => showServant(currentIndex + 1));
detailsButton.addEventListener("click", () => {
    const servant = servants[currentIndex];
    detailsTitle.textContent = servant.name;
    detailsImage.style.setProperty("--evil-accent", servant.accent);
    setCharacterPortrait(detailsImage, servant);
    detailsVideo.src = `https://www.youtube-nocookie.com/embed/${servant.videoId}`;
    detailsVideo.title = `Vidéo sur ${servant.name}`;
    detailsVideoLink.href = `https://www.youtube.com/watch?v=${servant.videoId}`;
    detailsVideoLink.textContent = `Voir la vidéo sur YouTube — ${servant.name}`;
    detailsDescription.textContent = servant.description;
    detailsAbilities.replaceChildren(
        ...servant.abilities.map((ability) => {
            const item = document.createElement("li");
            item.textContent = ability;
            return item;
        }),
    );
    detailsDialog.showModal();
});

detailsDialog.querySelectorAll("[data-evil-dialog-close]").forEach((button) => {
    button.addEventListener("click", () => detailsDialog.close());
});
detailsDialog.addEventListener("close", () => {
    detailsVideo.src = "about:blank";
});

showServant(currentIndex);
