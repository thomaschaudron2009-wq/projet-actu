const primes = [
    {
        name: "Prima",
        accent: "#f8dc6b",
        videoId: "2esfW_wzXIU",
        image: "https://i.pinimg.com/736x/5a/38/89/5a38898aae50e8fb4c1d47fe85320128.jpg",
        description: "Prima est présenté comme le premier des Primes et le porteur originel du Star Saber. Il incarne la bravoure et le devoir qui inspireront les générations suivantes.",
        abilities: ["Maniement du Star Saber", "Grande force au combat", "Leadership des premiers Cybertroniens"],
    },
    {
        name: "Vector Prime",
        accent: "#55d9e8",
        videoId: "nz4kiADPT_0",
        image: "https://i.pinimg.com/474x/6e/36/37/6e3637153b764f5f0f190d30e3be6d90.jpg",
        description: "Gardien de l'espace et du temps, Vector Prime veille sur les frontières entre les époques et les dimensions. Il intervient lorsque l'équilibre de l'univers est menacé.",
        abilities: ["Voyage temporel et dimensionnel", "Connaissance des lignes temporelles", "Maîtrise d'armes cybertroniennes anciennes"],
    },
    {
        name: "Alpha Trion",
        accent: "#c27aff",
        videoId: "B17JJEoNmk8",
        image: "https://i.pinimg.com/474x/1e/c6/98/1ec69877b72bb9116bf739eaca2141d1.jpg",
        description: "Sage parmi les Primes, Alpha Trion est connu pour sa mémoire, sa sagesse et son rôle de mentor. Il transmet l'histoire de Cybertron et conseille les nouveaux dirigeants.",
        abilities: ["Connaissance approfondie de Cybertron", "Analyse stratégique", "Expérience du combat"],
    },
    {
        name: "Solus Prime",
        accent: "#ff8fb3",
        videoId: "TJpFWFBp98A",
        image: "https://i.pinimg.com/474x/b3/ff/c5/b3ffc54e11a543ea2779715a897986e3.jpg",
        description: "Solus Prime est la grande créatrice et artisane des premiers Cybertroniens. Sa Forge lui permet de façonner des artefacts capables de changer le cours de leur histoire.",
        abilities: ["Création et réparation d'artefacts", "Maîtrise de la Forge de Solus", "Grande précision technique"],
    },
    {
        name: "Micronus Prime",
        accent: "#9ce86b",
        videoId: "gzIXvxkFbnE",
        image: "https://i.pinimg.com/474x/fd/54/a1/fd54a1fdfe770576f1e1338f8ca56584.jpg",
        description: "Petit par la taille mais essentiel parmi les Treize, Micronus Prime est associé aux Mini-Cons et au partage de l'énergie. Les récits lui attribuent un esprit vif et inventif.",
        abilities: ["Partage et amplification d'énergie", "Petite taille et grande agilité", "Coordination avec les Mini-Cons"],
    },
    {
        name: "Alchemist Prime",
        accent: "#ffad5c",
        videoId: "omHINVcCxx8",
        image: "https://i.pinimg.com/474x/c7/26/20/c72620f6bc79803e84bb3c2739d51aa4.jpg",
        description: "Alchemist Prime explore les secrets de la matière et de la science cybertronienne. Curieux et patient, il cherche à comprendre les forces qui animent la vie et les artefacts.",
        abilities: ["Alchimie et transmutation", "Expertise scientifique", "Connaissance des matériaux cybertroniens"],
    },
    {
        name: "Nexus Prime",
        accent: "#68a9ff",
        videoId: "cixfqwPLkts",
        image: "https://i.pinimg.com/474x/17/46/19/174619f3c9bd526c292563281216abcc.jpg",
        description: "Nexus Prime est reconnu comme le premier des Combinateurs. Il peut réunir plusieurs composants en une seule forme puissante et coordonnée.",
        abilities: ["Combinaison de plusieurs formes", "Force accrue en forme combinée", "Maîtrise de l'Enigma of Combination"],
    },
    {
        name: "Onyx Prime",
        accent: "#c5a6ff",
        videoId: "8QiF-OFk4-w",
        image: "https://i.pinimg.com/736x/18/9b/51/189b513197dd582f6f7bade2b58ad976.jpg",
        description: "Onyx Prime est associé aux formes animales et aux premiers êtres capables d'alterner entre différentes natures. Il est souvent décrit comme un éclaireur lié au monde sauvage.",
        abilities: ["Transformation en formes animales", "Sens et réflexes améliorés", "Grande capacité de pistage"],
    },
    {
        name: "Amalgamous Prime",
        accent: "#56e0c1",
        videoId: "P1GW2F9zK_Q",
        image: "https://i.pinimg.com/474x/89/60/d5/8960d52b2125d11a228ab18ec3102bba.jpg",
        description: "Amalgamous Prime est un métamorphe dont la forme peut changer de façon imprévisible. Il représente l'adaptation et la liberté de transformation.",
        abilities: ["Changement rapide de forme", "Adaptation à son environnement", "Maîtrise de son engrenage de transformation"],
    },
    {
        name: "Quintus Prime",
        accent: "#ff7d69",
        videoId: "72hAT1pCVV4",
        image: "https://i.pinimg.com/474x/54/9b/bb/549bbb93fe99b0342f130bea40fd8212.jpg",
        description: "Quintus Prime est un visionnaire fasciné par la création de nouvelles formes de vie. L'Emberstone est l'artefact associé à ses expériences de création.",
        abilities: ["Création de formes de vie", "Utilisation de l'Emberstone", "Expertise en biologie et en évolution"],
    },
    {
        name: "Liege Maximo",
        accent: "#f2df8a",
        videoId: "88dKqJgsNsg",
        image: "https://i.pinimg.com/474x/e8/10/ef/e810efe251cf2431c59a234f1fe88705.jpg",
        description: "Liege Maximo est un stratège rusé, réputé pour son éloquence et son talent à influencer ses adversaires. Sa force réside autant dans son esprit que dans son pouvoir.",
        abilities: ["Persuasion et manipulation", "Stratégie et anticipation", "Combat cybertronien"],
    },
    {
        name: "Megatronus Prime",
        accent: "#ed5265",
        videoId: "vwl53hxmFhg",
        image: "https://i.pinimg.com/474x/13/56/a6/1356a690163aef6b212f567eb04ff658.jpg",
        description: "Aussi appelé le Fallen, Megatronus Prime est un guerrier redoutable. Son histoire varie selon les récits, mais il est souvent associé à une puissance destructrice et à une chute tragique.",
        abilities: ["Force et endurance exceptionnelles", "Maîtrise des armes de Prime", "Puissance de combat élevée"],
    },
];

const successors = [
    {
        name: "Nova Prime",
        accent: "#8fb7ff",
        videoId: "_ytJSjYQRSY",
        image: "https://i.pinimg.com/474x/ee/86/c2/ee86c2f954844c5ca66474ada7757fce.jpg",
        tag: "Porteur du titre — avant-guerre",
        allegiance: "IDW : dirigeant de Cybertron avant la guerre; ses conquêtes le rendent très différent d'un héros neutre.",
        description: "Nova Prime appartient à une génération antérieure de détenteurs du titre. Dans la continuité IDW, son règne précède la guerre civile et son ambition expansionniste marque durablement l'histoire cybertronienne.",
        abilities: ["Leadership cybertronien", "Stratégie et planification", "Grande puissance de combat"],
    },
    {
        name: "Nominus Prime",
        accent: "#d8b6ff",
        videoId: "jXSYXik2eAg",
        image: "https://i.pinimg.com/474x/9f/70/2c/9f702c0f53d10fcb0d12a0f3f3a1b72f.jpg",
        tag: "Porteur du titre — IDW",
        allegiance: "IDW : Prime d'une période antérieure aux factions modernes.",
        description: "Nominus Prime est un ancien détenteur du titre dans la continuité IDW. Son histoire s'inscrit dans les institutions de Cybertron avant que la guerre entre Autobots et Decepticons ne définisse les camps.",
        abilities: ["Autorité de Prime", "Connaissance des traditions cybertroniennes", "Leadership"],
    },
    {
        name: "Sentinel Prime",
        accent: "#ff9f70",
        videoId: "eJ_ld6bMlIs",
        image: "https://i.pinimg.com/474x/72/2b/75/722b75bed27c6720049e67e01d5b206a.jpg",
        tag: "Porteur du titre — allégeance variable",
        allegiance: "Selon la continuité : ancien dirigeant cybertronien, parfois associé aux Autobots.",
        description: "Sentinel Prime est un ancien porteur du titre. Ses incarnations diffèrent fortement : certaines le présentent comme un dirigeant autoritaire, d'autres comme un prédécesseur d'Optimus.",
        abilities: ["Expérience de commandement", "Force et endurance", "Maîtrise des armes cybertroniennes"],
    },
    {
        name: "Zeta Prime",
        accent: "#73d9ff",
        videoId: "sPwV5yBT-Gc",
        image: "https://i.pinimg.com/474x/10/94/9a/10949a35a28640c68ac15d99e3013331.jpg",
        tag: "Porteur du titre — Autobots",
        allegiance: "Transformers: Prime / jeux associés : dirigeant des Autobots avant Optimus.",
        description: "Zeta Prime est présenté dans certaines continuités comme le prédécesseur d'Optimus à la tête des Autobots. Son histoire relie les anciens dirigeants à la guerre moderne.",
        abilities: ["Leadership des Autobots", "Combattant expérimenté", "Défense de Cybertron"],
    },
    {
        name: "The Last Autobot",
        accent: "#a8d7ce",
        videoId: "I4cuz20LlOU",
        image: "https://tfwiki.net/mediawiki/images2/thumb/f/fe/LastAutobot.jpg/250px-LastAutobot.jpg",
        tag: "Gardien indépendant lié à Primus",
        allegiance: "Gardien distinct des factions; il vient toutefois en aide aux Autobots dans les comics Marvel.",
        description: "Dans les comics Marvel, le Last Autobot est un gardien créé par Primus et réveillé lors d'une période de crise. Il n'est pas un successeur officiel du titre Prime, mais constitue une figure indépendante liée à l'héritage de Primus.",
        abilities: ["Grande puissance et endurance", "Gardien de l'héritage de Primus", "Réparation et restauration"],
    },
    {
        name: "Optimus Prime",
        accent: "#ff666e",
        videoId: "h31VAK3ioZ0",
        image: "https://i.pinimg.com/736x/49/dc/e3/49dce3abcb9f50e4df8666f666104f86.jpg",
        tag: "Héritier du titre — Autobots",
        allegiance: "Autobot dans la plupart des continuités.",
        description: "Optimus Prime porte la Matrix et devient le symbole de la résistance Autobot dans de nombreuses continuités. Il représente l'un des héritiers les plus connus de l'héritage des Primes.",
        abilities: ["Leadership des Autobots", "Grande force au combat", "Porteur de la Matrix dans de nombreuses continuités"],
    },
    {
        name: "Rodimus Prime",
        accent: "#ffad69",
        videoId: "nPoGOtTwDSQ",
        image: "https://i.pinimg.com/474x/17/9e/70/179e704e962b0317f9e3816e5d64b373.jpg",
        tag: "Porteur ultérieur du titre — Autobots",
        allegiance: "Autobot dans les continuités où il hérite du titre.",
        description: "Rodimus Prime, auparavant Hot Rod, devient le porteur de la Matrix et succède à Optimus dans certaines histoires. Son parcours est celui d'un héros qui apprend à assumer le poids du commandement.",
        abilities: ["Porteur de la Matrix selon la continuité", "Agilité et réflexes", "Commandement des Autobots"],
    },
    {
        name: "Leo Prime",
        accent: "#f7d56c",
        videoId: "tcH2pdlmano",
        image: "https://i.pinimg.com/474x/52/4a/9c/524a9cee16c45910e9f3b48bc1e49902.jpg",
        tag: "Porteur du titre — autre continuité",
        allegiance: "Beast Wars II : chef des Cybertrons, faction alliée des Autobots.",
        description: "Leo Prime, aussi connu sous le nom de Lio Convoy, est un porteur du titre Prime dans la continuité Beast Wars II. Il dirige les Cybertrons, équivalents des Autobots dans cette série.",
        abilities: ["Commandement des Cybertrons", "Transformation en lion", "Combattant tactique"],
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
const detailsVideo = document.getElementById("prime-details-video");
const detailsVideoLink = document.getElementById("prime-details-video-link");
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
    || !(detailsVideo instanceof HTMLIFrameElement)
    || !(detailsVideoLink instanceof HTMLAnchorElement)
    || !(detailsDescription instanceof HTMLElement)
    || !(detailsAbilities instanceof HTMLElement)
) {
    throw new Error("Le carrousel des Primes ne trouve pas ses éléments HTML.");
}

const portrait = (character, index, instance = "carousel") => {
    const portraitId = `${instance}-${index}`;
    return `
    <svg class="prime-card__portrait" viewBox="0 0 240 300" role="img" aria-label="Portrait illustré de ${character.name}" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="prime-metal-${portraitId}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f2f6ff"/>
                <stop offset=".42" stop-color="#77849c"/>
                <stop offset="1" stop-color="#202638"/>
            </linearGradient>
            <radialGradient id="prime-glow-${portraitId}">
                <stop stop-color="${character.accent}" stop-opacity=".55"/>
                <stop offset="1" stop-color="${character.accent}" stop-opacity="0"/>
            </radialGradient>
        </defs>
        <rect width="240" height="300" fill="#090c15"/>
        <circle cx="120" cy="116" r="112" fill="url(#prime-glow-${portraitId})"/>
        <path d="M37 273 49 222 80 197 84 163 66 138 77 91 103 61 120 48 137 61 163 91 174 138 156 163 160 197 191 222 203 273Z" fill="url(#prime-metal-${portraitId})" stroke="${character.accent}" stroke-width="3"/>
        <path d="m67 137 18-51 26-21 9 23 9-23 26 21 18 51-19-9-13 12h-42l-13-12Z" fill="#30394c" stroke="#dbe4f3" stroke-width="3"/>
        <path d="m86 132 28-8-4 14-24 5Zm68 0-28-8 4 14 24 5Z" fill="${character.accent}"/>
        <path d="m101 160 19-9 19 9-6 28-13 11-13-11Z" fill="#333c4f" stroke="#e1e9f4" stroke-width="3"/>
        <path d="M86 210h68l25 23-10 40H71l-10-40Z" fill="#293246" stroke="${character.accent}" stroke-width="3"/>
        <path d="m98 224 22 12 22-12-8 29h-28Z" fill="${character.accent}" opacity=".85"/>
        <path d="M51 118 34 145l18 37 19-17m118-47 17 27-18 37-19-17" fill="none" stroke="#b7c3d6" stroke-width="8" stroke-linejoin="round"/>
        <path d="M94 96 120 77l26 19M89 178l31 14 31-14" fill="none" stroke="#f4f6fb" stroke-opacity=".55" stroke-width="3"/>
        <circle cx="120" cy="246" r="9" fill="${character.accent}"/>
    </svg>`;
};

    const setCharacterPortrait = (container, character) => {
        const image = document.createElement("img");
        image.className = "prime-details-photo";
        image.src = character.image;
        image.alt = `Image de ${character.name}`;
        image.loading = "lazy";
        container.replaceChildren(image);
    };

const addHoverPhoto = (card, character) => {
    const showPhoto = () => {
        if (card.querySelector(".prime-card__photo")) {
            return;
        }

        const image = document.createElement("img");
        image.className = "prime-card__photo";
        image.src = character.image;
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        image.loading = "lazy";
        image.addEventListener("load", () => card.classList.add("has-photo"), { once: true });
        image.addEventListener("error", () => {
            console.error(`Impossible de charger l'image de ${character.name}: ${character.image}`);
            image.remove();
        }, { once: true });
        card.insertBefore(image, card.querySelector(".prime-card__name"));
    };

    card.addEventListener("pointerenter", showPhoto, { once: true });
    card.addEventListener("focusin", showPhoto, { once: true });
};

const cards = primes.map((prime, index) => {
    const card = document.createElement("article");
    card.className = "prime-card";
    card.style.setProperty("--prime-accent", prime.accent);
    card.setAttribute("aria-label", `${prime.name}, Prime ${index + 1} sur ${primes.length}`);
    card.tabIndex = 0;
    card.innerHTML = `${portrait(prime, index)}<h3 class="prime-card__name">${prime.name}</h3>`;
    addHoverPhoto(card, prime);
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
    setCharacterPortrait(detailsImage, prime);
    detailsVideo.src = `https://www.youtube-nocookie.com/embed/${prime.videoId}`;
    detailsVideo.title = `Vidéo sur ${prime.name}`;
    detailsVideoLink.href = `https://www.youtube.com/watch?v=${prime.videoId}`;
    detailsVideoLink.textContent = `Voir la vidéo sur YouTube — ${prime.name}`;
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
detailsDialog.addEventListener("close", () => {
    detailsVideo.src = "about:blank";
});

showPrime(currentIndex);

const successorCarousel = document.getElementById("successor-carousel");
const successorCounter = document.getElementById("successor-counter");
const successorPreviousButton = document.querySelector(".successor-carousel__previous");
const successorNextButton = document.querySelector(".successor-carousel__next");
const successorDetailsButton = document.getElementById("successor-details-button");
const successorDetailsDialog = document.getElementById("successor-details-dialog");
const successorDetailsTitle = document.getElementById("successor-details-title");
const successorDetailsImage = document.getElementById("successor-details-image");
const successorDetailsVideo = document.getElementById("successor-details-video");
const successorDetailsVideoLink = document.getElementById("successor-details-video-link");
const successorDetailsDescription = document.getElementById("successor-details-description");
const successorDetailsAllegiance = document.getElementById("successor-details-allegiance");
const successorDetailsAbilities = document.getElementById("successor-details-abilities");

if (
    !(successorCarousel instanceof HTMLElement)
    || !(successorCounter instanceof HTMLElement)
    || !(successorPreviousButton instanceof HTMLButtonElement)
    || !(successorNextButton instanceof HTMLButtonElement)
    || !(successorDetailsButton instanceof HTMLButtonElement)
    || !(successorDetailsDialog instanceof HTMLDialogElement)
    || !(successorDetailsTitle instanceof HTMLElement)
    || !(successorDetailsImage instanceof HTMLElement)
    || !(successorDetailsVideo instanceof HTMLIFrameElement)
    || !(successorDetailsVideoLink instanceof HTMLAnchorElement)
    || !(successorDetailsDescription instanceof HTMLElement)
    || !(successorDetailsAllegiance instanceof HTMLElement)
    || !(successorDetailsAbilities instanceof HTMLElement)
) {
    throw new Error("Le carrousel des héritiers des Primes ne trouve pas ses éléments HTML.");
}

const successorCards = successors.map((character, index) => {
    const card = document.createElement("article");
    card.className = "prime-card successor-card";
    card.style.setProperty("--prime-accent", character.accent);
    card.setAttribute("aria-label", `${character.name}, ${character.tag}`);
    card.tabIndex = 0;
    card.innerHTML = `${portrait(character, index, "successor")}<h3 class="prime-card__name">${character.name}</h3><p class="successor-card__tag">${character.tag}</p>`;
    addHoverPhoto(card, character);
    successorCarousel.append(card);
    return card;
});

let currentSuccessorIndex = 0;

const showSuccessor = (index) => {
    currentSuccessorIndex = (index + successors.length) % successors.length;

    successorCards.forEach((card, cardIndex) => {
        card.classList.remove("is-previous", "is-current", "is-next");
        card.removeAttribute("hidden");

        if (cardIndex === currentSuccessorIndex) {
            card.classList.add("is-current");
            card.setAttribute("aria-hidden", "false");
        } else if (cardIndex === (currentSuccessorIndex + successors.length - 1) % successors.length) {
            card.classList.add("is-previous");
            card.setAttribute("aria-hidden", "false");
        } else if (cardIndex === (currentSuccessorIndex + 1) % successors.length) {
            card.classList.add("is-next");
            card.setAttribute("aria-hidden", "false");
        } else {
            card.setAttribute("hidden", "");
            card.setAttribute("aria-hidden", "true");
        }
    });

    successorCounter.textContent = `${currentSuccessorIndex + 1} / ${successors.length}`;
    successorDetailsButton.setAttribute("aria-label", `En savoir plus sur ${successors[currentSuccessorIndex].name}`);
};

successorPreviousButton.addEventListener("click", () => showSuccessor(currentSuccessorIndex - 1));
successorNextButton.addEventListener("click", () => showSuccessor(currentSuccessorIndex + 1));
successorDetailsButton.addEventListener("click", () => {
    const character = successors[currentSuccessorIndex];
    successorDetailsTitle.textContent = character.name;
    successorDetailsImage.style.setProperty("--prime-accent", character.accent);
    setCharacterPortrait(successorDetailsImage, character);
    successorDetailsVideo.src = `https://www.youtube-nocookie.com/embed/${character.videoId}`;
    successorDetailsVideo.title = `Vidéo sur ${character.name}`;
    successorDetailsVideoLink.href = `https://www.youtube.com/watch?v=${character.videoId}`;
    successorDetailsVideoLink.textContent = `Voir la vidéo sur YouTube — ${character.name}`;
    successorDetailsDescription.textContent = character.description;
    successorDetailsAllegiance.textContent = character.allegiance;
    successorDetailsAbilities.replaceChildren(
        ...character.abilities.map((ability) => {
            const item = document.createElement("li");
            item.textContent = ability;
            return item;
        }),
    );
    successorDetailsDialog.showModal();
});

successorDetailsDialog.querySelectorAll("[data-successor-dialog-close]").forEach((button) => {
    button.addEventListener("click", () => successorDetailsDialog.close());
});
successorDetailsDialog.addEventListener("close", () => {
    successorDetailsVideo.src = "about:blank";
});

showSuccessor(currentSuccessorIndex);
