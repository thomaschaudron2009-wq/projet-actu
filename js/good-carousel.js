const primes = [
    {
        name: "Prima",
        accent: "#f8dc6b",
        description: "Prima est présenté comme le premier des Primes et le porteur originel du Star Saber. Il incarne la bravoure et le devoir qui inspireront les générations suivantes.",
        abilities: ["Maniement du Star Saber", "Grande force au combat", "Leadership des premiers Cybertroniens"],
    },
    {
        name: "Vector Prime",
        accent: "#55d9e8",
        description: "Gardien de l'espace et du temps, Vector Prime veille sur les frontières entre les époques et les dimensions. Il intervient lorsque l'équilibre de l'univers est menacé.",
        abilities: ["Voyage temporel et dimensionnel", "Connaissance des lignes temporelles", "Maîtrise d'armes cybertroniennes anciennes"],
    },
    {
        name: "Alpha Trion",
        accent: "#c27aff",
        description: "Sage parmi les Primes, Alpha Trion est connu pour sa mémoire, sa sagesse et son rôle de mentor. Il transmet l'histoire de Cybertron et conseille les nouveaux dirigeants.",
        abilities: ["Connaissance approfondie de Cybertron", "Analyse stratégique", "Expérience du combat"],
    },
    {
        name: "Solus Prime",
        accent: "#ff8fb3",
        description: "Solus Prime est la grande créatrice et artisane des premiers Cybertroniens. Sa Forge lui permet de façonner des artefacts capables de changer le cours de leur histoire.",
        abilities: ["Création et réparation d'artefacts", "Maîtrise de la Forge de Solus", "Grande précision technique"],
    },
    {
        name: "Micronus Prime",
        accent: "#9ce86b",
        description: "Petit par la taille mais essentiel parmi les Treize, Micronus Prime est associé aux Mini-Cons et au partage de l'énergie. Les récits lui attribuent un esprit vif et inventif.",
        abilities: ["Partage et amplification d'énergie", "Petite taille et grande agilité", "Coordination avec les Mini-Cons"],
    },
    {
        name: "Alchemist Prime",
        accent: "#ffad5c",
        description: "Alchemist Prime explore les secrets de la matière et de la science cybertronienne. Curieux et patient, il cherche à comprendre les forces qui animent la vie et les artefacts.",
        abilities: ["Alchimie et transmutation", "Expertise scientifique", "Connaissance des matériaux cybertroniens"],
    },
    {
        name: "Nexus Prime",
        accent: "#68a9ff",
        description: "Nexus Prime est reconnu comme le premier des Combinateurs. Il peut réunir plusieurs composants en une seule forme puissante et coordonnée.",
        abilities: ["Combinaison de plusieurs formes", "Force accrue en forme combinée", "Maîtrise de l'Enigma of Combination"],
    },
    {
        name: "Onyx Prime",
        accent: "#c5a6ff",
        description: "Onyx Prime est associé aux formes animales et aux premiers êtres capables d'alterner entre différentes natures. Il est souvent décrit comme un éclaireur lié au monde sauvage.",
        abilities: ["Transformation en formes animales", "Sens et réflexes améliorés", "Grande capacité de pistage"],
    },
    {
        name: "Amalgamous Prime",
        accent: "#56e0c1",
        description: "Amalgamous Prime est un métamorphe dont la forme peut changer de façon imprévisible. Il représente l'adaptation et la liberté de transformation.",
        abilities: ["Changement rapide de forme", "Adaptation à son environnement", "Maîtrise de son engrenage de transformation"],
    },
    {
        name: "Quintus Prime",
        accent: "#ff7d69",
        description: "Quintus Prime est un visionnaire fasciné par la création de nouvelles formes de vie. L'Emberstone est l'artefact associé à ses expériences de création.",
        abilities: ["Création de formes de vie", "Utilisation de l'Emberstone", "Expertise en biologie et en évolution"],
    },
    {
        name: "Liege Maximo",
        accent: "#f2df8a",
        description: "Liege Maximo est un stratège rusé, réputé pour son éloquence et son talent à influencer ses adversaires. Sa force réside autant dans son esprit que dans son pouvoir.",
        abilities: ["Persuasion et manipulation", "Stratégie et anticipation", "Combat cybertronien"],
    },
    {
        name: "Megatronus Prime",
        accent: "#ed5265",
        description: "Aussi appelé le Fallen, Megatronus Prime est un guerrier redoutable. Son histoire varie selon les récits, mais il est souvent associé à une puissance destructrice et à une chute tragique.",
        abilities: ["Force et endurance exceptionnelles", "Maîtrise des armes de Prime", "Puissance de combat élevée"],
    },
];

const carousel = document.getElementById("prime-carousel");
const counter = document.getElementById("prime-counter");
const previousButton = document.querySelector(".prime-carousel__previous");
const nextButton = document.querySelector(".prime-carousel__next");
const detailsButton = document.getElementById("prime-details-button");
const detailsDialog = document.getElementById("prime-details-dialog");
const detailsTitle = document.getElementById("prime-details-title");
const detailsImage = document.getElementById("prime-details-image");
const detailsDescription = document.getElementById("prime-details-description");
const detailsAbilities = document.getElementById("prime-details-abilities");

if (
    !(carousel instanceof HTMLElement)
    || !(counter instanceof HTMLElement)
    || !(previousButton instanceof HTMLButtonElement)
    || !(nextButton instanceof HTMLButtonElement)
    || !(detailsButton instanceof HTMLButtonElement)
    || !(detailsDialog instanceof HTMLDialogElement)
    || !(detailsTitle instanceof HTMLElement)
    || !(detailsImage instanceof HTMLElement)
    || !(detailsDescription instanceof HTMLElement)
    || !(detailsAbilities instanceof HTMLElement)
) {
    throw new Error("Le carrousel des Primes ne trouve pas ses éléments HTML.");
}

const portrait = (index, accent, instance = "carousel") => {
    const portraitId = `${instance}-${index}`;
    return `
    <svg class="prime-card__portrait" viewBox="0 0 240 300" role="img" aria-label="Portrait illustré de ${primes[index].name}" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="prime-metal-${portraitId}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f2f6ff"/>
                <stop offset=".42" stop-color="#77849c"/>
                <stop offset="1" stop-color="#202638"/>
            </linearGradient>
            <radialGradient id="prime-glow-${portraitId}">
                <stop stop-color="${accent}" stop-opacity=".55"/>
                <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
            </radialGradient>
        </defs>
        <rect width="240" height="300" fill="#090c15"/>
        <circle cx="120" cy="116" r="112" fill="url(#prime-glow-${portraitId})"/>
        <path d="M37 273 49 222 80 197 84 163 66 138 77 91 103 61 120 48 137 61 163 91 174 138 156 163 160 197 191 222 203 273Z" fill="url(#prime-metal-${portraitId})" stroke="${accent}" stroke-width="3"/>
        <path d="m67 137 18-51 26-21 9 23 9-23 26 21 18 51-19-9-13 12h-42l-13-12Z" fill="#30394c" stroke="#dbe4f3" stroke-width="3"/>
        <path d="m86 132 28-8-4 14-24 5Zm68 0-28-8 4 14 24 5Z" fill="${accent}"/>
        <path d="m101 160 19-9 19 9-6 28-13 11-13-11Z" fill="#333c4f" stroke="#e1e9f4" stroke-width="3"/>
        <path d="M86 210h68l25 23-10 40H71l-10-40Z" fill="#293246" stroke="${accent}" stroke-width="3"/>
        <path d="m98 224 22 12 22-12-8 29h-28Z" fill="${accent}" opacity=".85"/>
        <path d="M51 118 34 145l18 37 19-17m118-47 17 27-18 37-19-17" fill="none" stroke="#b7c3d6" stroke-width="8" stroke-linejoin="round"/>
        <path d="M94 96 120 77l26 19M89 178l31 14 31-14" fill="none" stroke="#f4f6fb" stroke-opacity=".55" stroke-width="3"/>
        <circle cx="120" cy="246" r="9" fill="${accent}"/>
    </svg>`;
};

const cards = primes.map((prime, index) => {
    const card = document.createElement("article");
    card.className = "prime-card";
    card.style.setProperty("--prime-accent", prime.accent);
    card.setAttribute("aria-label", `${prime.name}, Prime ${index + 1} sur ${primes.length}`);
    card.innerHTML = `${portrait(index, prime.accent)}<h3 class="prime-card__name">${prime.name}</h3>`;
    carousel.append(card);
    return card;
});

let currentIndex = 0;

const showPrime = (index) => {
    currentIndex = (index + primes.length) % primes.length;

    cards.forEach((card, cardIndex) => {
        card.classList.remove("is-previous", "is-current", "is-next");
        card.removeAttribute("hidden");

        if (cardIndex === currentIndex) {
            card.classList.add("is-current");
            card.setAttribute("aria-hidden", "false");
        } else if (cardIndex === (currentIndex + primes.length - 1) % primes.length) {
            card.classList.add("is-previous");
            card.setAttribute("aria-hidden", "false");
        } else if (cardIndex === (currentIndex + 1) % primes.length) {
            card.classList.add("is-next");
            card.setAttribute("aria-hidden", "false");
        } else {
            card.setAttribute("hidden", "");
            card.setAttribute("aria-hidden", "true");
        }
    });

    counter.textContent = `${currentIndex + 1} / ${primes.length}`;
    detailsButton.setAttribute("aria-label", `En savoir plus sur ${primes[currentIndex].name}`);
};

previousButton.addEventListener("click", () => showPrime(currentIndex - 1));
nextButton.addEventListener("click", () => showPrime(currentIndex + 1));
detailsButton.addEventListener("click", () => {
    const prime = primes[currentIndex];
    detailsTitle.textContent = prime.name;
    detailsImage.style.setProperty("--prime-accent", prime.accent);
    detailsImage.innerHTML = portrait(currentIndex, prime.accent, "details");
    detailsDescription.textContent = prime.description;
    detailsAbilities.replaceChildren(
        ...prime.abilities.map((ability) => {
            const item = document.createElement("li");
            item.textContent = ability;
            return item;
        }),
    );
    detailsDialog.showModal();
});

detailsDialog.querySelectorAll("[data-prime-dialog-close]").forEach((button) => {
    button.addEventListener("click", () => detailsDialog.close());
});

showPrime(currentIndex);
