const primeArtifacts = [
    {
        name: "Star Saber",
        prime: "Prima",
        description: "L’épée légendaire de Prima, symbole de lumière et de bravoure parmi les premiers Primes.",
        accent: "#f8dc6b",
        icon: "saber",
    },
    {
        name: "Blades of Time",
        prime: "Vector Prime",
        description: "Des lames anciennes liées à la maîtrise de Vector Prime sur le temps et les dimensions.",
        accent: "#55d9e8",
        icon: "twin-blades",
    },
    {
        name: "Quill of Alpha Trion",
        prime: "Alpha Trion",
        description: "Une plume de savoir utilisée pour consigner et préserver l’histoire de Cybertron.",
        accent: "#c27aff",
        icon: "quill",
    },
    {
        name: "Forge of Solus Prime",
        prime: "Solus Prime",
        description: "La forge de Solus façonne et répare des armes et des artefacts d’une puissance exceptionnelle.",
        accent: "#ff8fb3",
        icon: "forge",
    },
    {
        name: "Chimera Stone",
        prime: "Micronus Prime",
        description: "Un artefact associé à Micronus et à sa capacité de partager et d’amplifier l’énergie.",
        accent: "#9ce86b",
        icon: "stone",
    },
    {
        name: "Lenses of Alchemist Prime",
        prime: "Alchemist Prime",
        description: "Des lentilles qui révèlent les propriétés cachées de la matière et les secrets de l’alchimie.",
        accent: "#ffad5c",
        icon: "lenses",
    },
    {
        name: "Enigma of Combination",
        prime: "Nexus Prime",
        description: "Un artefact puissant lié à la combinaison de plusieurs Transformers en une seule forme.",
        accent: "#68a9ff",
        icon: "enigma",
    },
    {
        name: "Triptych Mask",
        prime: "Onyx Prime",
        description: "Un masque associé aux instincts, aux formes animales et à la perception d’Onyx Prime.",
        accent: "#c5a6ff",
        icon: "mask",
    },
    {
        name: "Transformation Cog",
        prime: "Amalgamous Prime",
        description: "Un engrenage de transformation lié au pouvoir d’adaptation et de métamorphose d’Amalgamous.",
        accent: "#56e0c1",
        icon: "cog",
    },
    {
        name: "Emberstone",
        prime: "Quintus Prime",
        description: "Une pierre de création utilisée par Quintus Prime pour donner naissance à de nouvelles formes de vie.",
        accent: "#ff7d69",
        icon: "ember",
    },
    {
        name: "Liegian Javelin",
        prime: "Liege Maximo",
        description: "Une arme ancienne associée à la ruse et au pouvoir de persuasion de Liege Maximo.",
        accent: "#f2df8a",
        icon: "javelin",
    },
    {
        name: "Requiem Blaster",
        prime: "Megatronus Prime",
        description: "Un blaster redoutable, lié à la puissance de Megatronus et à son histoire tragique.",
        accent: "#ed5265",
        icon: "blaster",
    },
];

const primusArtifacts = [
    {
        name: "Matrix of Leadership",
        prime: "Primus",
        description: "La Matrice contient ou canalise l’essence de Primus dans plusieurs continuités. Elle est aussi appelée Creation Matrix et peut transmettre la vie ou guider les dirigeants.",
        accent: "#56e0c1",
        icon: "matrix",
    },
    {
        name: "AllSpark",
        prime: "Primus",
        description: "Source de vie cybertronienne dans plusieurs univers, l’AllSpark est souvent présenté comme un réceptacle du pouvoir créateur de Primus.",
        accent: "#8cecff",
        icon: "spark",
    },
    {
        name: "Vector Sigma",
        prime: "Primus",
        description: "L’ancienne intelligence au cœur de Cybertron est liée à Primus et peut donner la vie aux Transformers dans certaines continuités.",
        accent: "#75aaff",
        icon: "sphere",
    },
    {
        name: "Key to Vector Sigma",
        prime: "Primus",
        description: "Cette clé active Vector Sigma et donne accès à son pouvoir; dans certains récits, elle peut aussi mécaniser la matière organique.",
        accent: "#d3b3ff",
        icon: "key",
    },
    {
        name: "Omega Lock",
        prime: "Primus",
        description: "Dans la continuité Cybertron, l’Omega Lock reçoit les Cyber Planet Keys et réveille la puissance de Primus.",
        accent: "#62e7d0",
        icon: "lock",
    },
    {
        name: "Cyber Planet Keys",
        prime: "Primus",
        description: "Ces quatre clés renferment chacune une part de la force vitale de Primus; réunies dans l’Omega Lock, elles peuvent le réveiller.",
        accent: "#f4d66d",
        icon: "planet-keys",
    },
    {
        name: "Covenant of Primus",
        prime: "Primus",
        description: "Ce recueil sacré rassemble des textes, des transmissions et des prophéties liés à l’histoire de Cybertron et à l’héritage des Primes.",
        accent: "#d9b3ff",
        icon: "book",
    },
    {
        name: "Angolmois Energy",
        prime: "Primus / Unicron",
        description: "Énergie divine liée à l’Oracle et à Primus dans certains récits; sa nature peut aussi devenir chaotique et être associée à Unicron selon la continuité.",
        accent: "#a7e58e",
        icon: "capsule",
    },
];

const unicronArtifacts = [
    {
        name: "Dark Energon",
        prime: "Unicron",
        description: "Aussi appelée le sang ou les étincelles d’Unicron dans certaines continuités, cette énergie peut corrompre les Transformers et réanimer les morts.",
        accent: "#da315d",
        icon: "dark-energon",
    },
    {
        name: "Matrix of Conquest",
        prime: "Unicron",
        description: "Aussi nommée Anti-Matrix ou Matrix of Chaos, cette matrice contient l’essence d’Unicron et s’oppose à la Matrix de Primus.",
        accent: "#ed5265",
        icon: "dark-matrix",
    },
    {
        name: "Dark Spark",
        prime: "Unicron",
        description: "Relique obscure décrite comme l’opposé de la Matrix of Leadership; elle est liée à l’Energon noir et peut soumettre ou réanimer des êtres.",
        accent: "#b55cff",
        icon: "dark-spark",
    },
    {
        name: "Dark Star Saber",
        prime: "Unicron",
        description: "Dans Transformers: Prime, Megatron forge cette lame avec de l’Energon noir. Elle est la contrepartie sombre du Star Saber.",
        accent: "#ff3b50",
        icon: "dark-saber",
    },
    {
        name: "Angolmois Capsules",
        prime: "Unicron / Primus",
        description: "Les capsules contiennent l’énergie Angolmois. Selon sa nature et la continuité, cette énergie est liée à l’Oracle, à Primus ou à Unicron.",
        accent: "#b64d8f",
        icon: "capsule",
    },
];

const artifactCarouselConfigs = [
    {
        carouselId: "prime-artifacts-carousel",
        counterId: "prime-artifacts-counter",
        artifacts: [...primeArtifacts, ...primusArtifacts],
        label: "artefacts liés à Primus",
    },
    {
        carouselId: "unicron-artifacts-carousel",
        counterId: "unicron-artifacts-counter",
        artifacts: unicronArtifacts,
        label: "artefacts liés à Unicron",
    },
];

const svgNamespace = "http://www.w3.org/2000/svg";

const makeArtifactIcon = (type) => {
    const svg = document.createElementNS(svgNamespace, "svg");
    svg.setAttribute("viewBox", "0 0 320 360");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    const add = (tagName, attributes) => {
        const element = document.createElementNS(svgNamespace, tagName);
        Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
        svg.append(element);
        return element;
    };

    add("circle", {
        cx: "160",
        cy: "180",
        r: "122",
        fill: "none",
        stroke: "currentColor",
        "stroke-opacity": ".2",
        "stroke-width": "2",
    });

    switch (type) {
        case "saber":
            add("path", { d: "M160 35 185 193 160 229 135 193Z", fill: "currentColor", "fill-opacity": ".82", stroke: "#fff", "stroke-opacity": ".7", "stroke-width": "3" });
            add("path", { d: "M160 48v157", stroke: "#fff", "stroke-opacity": ".8", "stroke-width": "3" });
            add("path", { d: "M101 219q59 25 118 0l-12 18q-47 20-94 0Z", fill: "currentColor", stroke: "#fff", "stroke-width": "3" });
            add("path", { d: "M147 239h26v61h-26z", fill: "#252b3b", stroke: "currentColor", "stroke-width": "4" });
            add("path", { d: "m145 301 15 23 15-23Z", fill: "currentColor" });
            break;
        case "twin-blades":
            add("path", { d: "M92 282 130 72l23-30-4 44-38 210Z", fill: "currentColor", "fill-opacity": ".82", stroke: "#fff", "stroke-opacity": ".7", "stroke-width": "3" });
            add("path", { d: "m168 42 23 30 38 210-19 14-38-210Z", fill: "currentColor", "fill-opacity": ".82", stroke: "#fff", "stroke-opacity": ".7", "stroke-width": "3" });
            add("path", { d: "m83 277 53 10m45-10 53 10", stroke: "#fff", "stroke-width": "7", "stroke-linecap": "round" });
            add("circle", { cx: "160", cy: "175", r: "20", fill: "currentColor", "fill-opacity": ".45", stroke: "#fff", "stroke-width": "3" });
            break;
        case "quill":
            add("path", { d: "M91 273C84 155 167 73 253 42c8 104-37 204-162 240Z", fill: "currentColor", "fill-opacity": ".4", stroke: "#fff", "stroke-width": "4" });
            add("path", { d: "M73 318 215 78M118 251l-4-62m44 19-9-67m47 20-3-47m-98 163-47-24m78-25-54-29m83 4-52-30", fill: "none", stroke: "currentColor", "stroke-width": "6", "stroke-linecap": "round" });
            add("path", { d: "m73 318 17-11-8-9Z", fill: "#fff" });
            break;
        case "forge":
            add("path", { d: "m85 100 149 0 0 51-149 0Z", fill: "currentColor", "fill-opacity": ".72", stroke: "#fff", "stroke-width": "4" });
            add("path", { d: "M148 151h25v113h-25zM124 264h73v28h-73z", fill: "#252b3b", stroke: "currentColor", "stroke-width": "5" });
            add("path", { d: "M101 82h118v-34H101Zm47 0h24v159h-24z", fill: "currentColor", "fill-opacity": ".82", stroke: "#fff", "stroke-width": "4" });
            add("path", { d: "M108 324q52-29 104 0", fill: "none", stroke: "currentColor", "stroke-width": "9", "stroke-linecap": "round" });
            break;
        case "stone":
            add("path", { d: "m160 42 94 58-19 135-75 81-75-81-19-135Z", fill: "currentColor", "fill-opacity": ".4", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            add("path", { d: "m66 100 94 30 94-30m-169 135 75-105 75 105m-75-105v186", fill: "none", stroke: "#fff", "stroke-opacity": ".65", "stroke-width": "3" });
            add("circle", { cx: "160", cy: "170", r: "22", fill: "#fff", "fill-opacity": ".72" });
            break;
        case "lenses":
            add("circle", { cx: "105", cy: "162", r: "51", fill: "currentColor", "fill-opacity": ".2", stroke: "#fff", "stroke-width": "7" });
            add("circle", { cx: "215", cy: "162", r: "51", fill: "currentColor", "fill-opacity": ".2", stroke: "#fff", "stroke-width": "7" });
            add("path", { d: "M156 154q4-17 8 0m-110-4 25-35m170 35-25-35M91 218l-22 60m160-60 22 60", fill: "none", stroke: "currentColor", "stroke-width": "8", "stroke-linecap": "round" });
            add("circle", { cx: "105", cy: "162", r: "16", fill: "#fff", "fill-opacity": ".7" });
            add("circle", { cx: "215", cy: "162", r: "16", fill: "#fff", "fill-opacity": ".7" });
            break;
        case "enigma":
            add("path", { d: "m160 45 93 52v116l-93 54-93-54V97Z", fill: "currentColor", "fill-opacity": ".22", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            add("path", { d: "m160 45 0 105 93-53m-93 53-93-53m93 53v117m0-117 66 40v75m-66-115-66 40v75", fill: "none", stroke: "currentColor", "stroke-width": "5", "stroke-linejoin": "round" });
            add("circle", { cx: "160", cy: "150", r: "23", fill: "currentColor", stroke: "#fff", "stroke-width": "4" });
            break;
        case "mask":
            add("path", { d: "M65 91q95-65 190 0l-18 159-77 61-77-61Z", fill: "currentColor", "fill-opacity": ".3", stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "m87 160 45-18-9 29-34 7Zm101-18 45 18-2 18-34-7Zm-28 3v94l-25-24", fill: "#151a29", stroke: "currentColor", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "M160 94v51m-71 84 34 14m108-14-34 14", fill: "none", stroke: "#fff", "stroke-opacity": ".7", "stroke-width": "4" });
            break;
        case "cog": {
            const points = Array.from({ length: 32 }, (_, index) => {
                const angle = (Math.PI * 2 * index) / 32 - Math.PI / 2;
                const radius = index % 4 === 0 || index % 4 === 1 ? 108 : 88;
                return `${160 + Math.cos(angle) * radius},${180 + Math.sin(angle) * radius}`;
            }).join(" ");
            add("polygon", { points, fill: "currentColor", "fill-opacity": ".3", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            add("circle", { cx: "160", cy: "180", r: "53", fill: "#171b29", stroke: "currentColor", "stroke-width": "9" });
            add("circle", { cx: "160", cy: "180", r: "18", fill: "currentColor", stroke: "#fff", "stroke-width": "4" });
            break;
        }
        case "ember":
            add("path", { d: "M160 38c10 57 74 68 68 144-4 52-36 104-68 139-36-35-65-84-68-139-3-46 22-74 38-105 4 35 17 45 17 45 13-27 21-52 13-84Z", fill: "currentColor", "fill-opacity": ".55", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            add("path", { d: "M160 159c-27 36-36 65-19 91 8 13 14 19 19 25 24-27 34-51 26-75-4-14-14-28-26-41Z", fill: "#fff", "fill-opacity": ".72" });
            break;
        case "javelin":
            add("path", { d: "m160 38 42 78-42 41-42-41Z", fill: "currentColor", "fill-opacity": ".8", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            add("path", { d: "M154 144h12v165h-12z", fill: "#d8dce8", stroke: "currentColor", "stroke-width": "3" });
            add("path", { d: "m111 118 49-18 49 18m-67 70-31 16 31 16m12-32 31 16-31 16", fill: "none", stroke: "currentColor", "stroke-width": "7", "stroke-linejoin": "round" });
            add("path", { d: "m140 309 20 24 20-24Z", fill: "currentColor" });
            break;
        case "blaster":
            add("path", { d: "M63 119h131l24 26h46v55h-66l-16 31H94l-31-30Z", fill: "currentColor", "fill-opacity": ".5", stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "M119 230h63l-15 76h-38Zm65-88h61v32h-61Z", fill: "#242a3b", stroke: "currentColor", "stroke-width": "5" });
            add("path", { d: "M63 151h30v28H63Zm152-2h49v24h-49Z", fill: "#fff", "fill-opacity": ".7" });
            add("circle", { cx: "104", cy: "168", r: "10", fill: "currentColor" });
            break;
        case "matrix":
        case "dark-matrix":
            add("path", { d: "m160 42 91 55v133l-91 88-91-88V97Z", fill: "currentColor", "fill-opacity": ".35", stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "m160 42v91m0 0 91-36m-91 36L69 97m91 36v149m-61-119 61 39 61-39", fill: "none", stroke: "#fff", "stroke-opacity": ".8", "stroke-width": "4", "stroke-linejoin": "round" });
            add("circle", { cx: "160", cy: "172", r: "28", fill: "currentColor", stroke: "#fff", "stroke-width": "4" });
            if (type === "dark-matrix") {
                add("path", { d: "m116 80 27 34-18 25 36 28-24 34 31 37-21 45", fill: "none", stroke: "#21111d", "stroke-width": "10", "stroke-linejoin": "round" });
            }
            break;
        case "spark":
        case "dark-spark":
            add("path", { d: "m160 38 24 83 72 39-72 38-24 124-25-124-71-38 71-39Z", fill: "currentColor", "fill-opacity": ".55", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            add("path", { d: "m160 38 0 122 96 0m-96 0-96 0m96 0v162", fill: "none", stroke: "#fff", "stroke-opacity": ".75", "stroke-width": "4" });
            if (type === "dark-spark") {
                add("circle", { cx: "160", cy: "160", r: "34", fill: "#1b1020", stroke: "currentColor", "stroke-width": "7" });
            } else {
                add("circle", { cx: "160", cy: "160", r: "24", fill: "#fff", "fill-opacity": ".75" });
            }
            break;
        case "sphere":
            add("circle", { cx: "160", cy: "180", r: "100", fill: "currentColor", "fill-opacity": ".2", stroke: "#fff", "stroke-width": "6" });
            add("ellipse", { cx: "160", cy: "180", rx: "48", ry: "100", fill: "none", stroke: "#fff", "stroke-opacity": ".7", "stroke-width": "4" });
            add("path", { d: "M60 180h200M78 130q82 42 164 0M78 230q82-42 164 0", fill: "none", stroke: "currentColor", "stroke-width": "5" });
            add("circle", { cx: "160", cy: "180", r: "20", fill: "#fff", "fill-opacity": ".85" });
            break;
        case "key":
            add("circle", { cx: "105", cy: "115", r: "49", fill: "none", stroke: "currentColor", "stroke-width": "20" });
            add("path", { d: "m143 150 102 102-23 23-22-22-20 20-20-20 20-20-44-44", fill: "currentColor", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            add("circle", { cx: "105", cy: "115", r: "18", fill: "none", stroke: "#fff", "stroke-width": "4" });
            break;
        case "lock":
            add("path", { d: "M88 151v-38a72 72 0 0 1 144 0v38", fill: "none", stroke: "#fff", "stroke-width": "18", "stroke-linecap": "round" });
            add("path", { d: "M66 144h188v156H66Z", fill: "currentColor", "fill-opacity": ".45", stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "m160 181 34 27-21 27 14 31h-54l14-31-21-27Z", fill: "#171b29", stroke: "#fff", "stroke-width": "4", "stroke-linejoin": "round" });
            break;
        case "planet-keys":
            add("path", { d: "M90 95a24 24 0 1 1 0 48 24 24 0 0 1 0-48m0 48v112h25v-23h22v-24h-22v-65M230 95a24 24 0 1 1 0 48 24 24 0 0 1 0-48m0 48v112h-25v-23h-22v-24h22v-65M135 47a24 24 0 1 1 0 48 24 24 0 0 1 0-48m0 48v202m50-250a24 24 0 1 1 0 48 24 24 0 0 1 0-48m0 48v202", fill: "none", stroke: "currentColor", "stroke-width": "10", "stroke-linecap": "round", "stroke-linejoin": "round" });
            add("circle", { cx: "160", cy: "180", r: "21", fill: "#fff", "fill-opacity": ".85" });
            break;
        case "book":
            add("path", { d: "M54 83q60-22 106 18 46-40 106-18v194q-60-22-106 18-46-40-106-18Z", fill: "currentColor", "fill-opacity": ".28", stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "M160 101v194M78 128q36-8 64 6m-64 29q36-8 64 6m-64 29q36-8 64 6m100-76q-36-8-64 6m64 29q-36-8-64 6m64 29q-36-8-64 6", fill: "none", stroke: "currentColor", "stroke-width": "5", "stroke-linecap": "round" });
            break;
        case "capsule":
            add("path", { d: "M117 47h86a44 44 0 0 1 44 44v178a44 44 0 0 1-44 44h-86a44 44 0 0 1-44-44V91a44 44 0 0 1 44-44Z", fill: "currentColor", "fill-opacity": ".32", stroke: "#fff", "stroke-width": "5" });
            add("path", { d: "M73 151h174v88H73Z", fill: "currentColor", "fill-opacity": ".65", stroke: "#fff", "stroke-width": "4" });
            add("path", { d: "m160 163 17 33-17 33-17-33Z", fill: "#fff", "fill-opacity": ".85" });
            add("circle", { cx: "160", cy: "91", r: "11", fill: "#fff", "fill-opacity": ".8" });
            break;
        case "dark-energon":
            add("path", { d: "m160 35 47 72 45 14-30 65 12 74-74-17-60 61-18-79-54-42 64-39Z", fill: "currentColor", "fill-opacity": ".4", stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "m160 35 1 123 101-37m-101 37-132-5m132 5 14 108", fill: "none", stroke: "#fff", "stroke-opacity": ".7", "stroke-width": "4" });
            add("circle", { cx: "161", cy: "158", r: "20", fill: "#21101c" });
            break;
        case "dark-saber":
            add("path", { d: "M160 34 188 193 160 229 132 193Z", fill: "currentColor", "fill-opacity": ".85", stroke: "#fff", "stroke-opacity": ".8", "stroke-width": "4" });
            add("path", { d: "M160 49v154M95 218q65 28 130 0l-14 20q-51 20-102 0Z", fill: "none", stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" });
            add("path", { d: "M147 239h26v61h-26z", fill: "#25111c", stroke: "currentColor", "stroke-width": "4" });
            add("path", { d: "m145 301 15 23 15-23Z", fill: "currentColor" });
            break;
        default:
            throw new Error(`Illustration d’artefact inconnue : ${type}`);
    }

    return svg;
};

let initializedCarouselCount = 0;

artifactCarouselConfigs.forEach((config) => {
    const artifactCarousel = document.getElementById(config.carouselId);
    if (!artifactCarousel) {
        return;
    }

    const artifactCounter = document.getElementById(config.counterId);
    const artifactPrevious = artifactCarousel.querySelector(".prime-artifacts__previous");
    const artifactNext = artifactCarousel.querySelector(".prime-artifacts__next");

    if (
        !(artifactCarousel instanceof HTMLElement)
        || !(artifactCounter instanceof HTMLElement)
        || !(artifactPrevious instanceof HTMLButtonElement)
        || !(artifactNext instanceof HTMLButtonElement)
    ) {
        throw new Error(`Le carrousel ${config.label} ne trouve pas ses éléments HTML.`);
    }

    initializedCarouselCount += 1;
    const slides = config.artifacts.map((artifact, index) => {
        const wrapper = document.createElement("div");
        wrapper.className = "prime-artifact-slide-wrapper";
        wrapper.setAttribute("aria-hidden", "true");

        const slide = document.createElement("article");
        slide.className = "prime-artifact-slide";
        slide.style.setProperty("--artifact-accent", artifact.accent);
        slide.setAttribute("aria-label", `${artifact.name}, artefact de ${artifact.prime}`);

        const visual = document.createElement("div");
        visual.className = "prime-artifact-slide__visual";
        visual.setAttribute("aria-hidden", "true");
        visual.append(makeArtifactIcon(artifact.icon));

        const copy = document.createElement("div");
        copy.className = "prime-artifact-slide__copy";
        const eyebrow = document.createElement("p");
        eyebrow.className = "prime-artifact-slide__eyebrow";
        eyebrow.textContent = `ARTEFACT ${String(index + 1).padStart(2, "0")} / ${String(config.artifacts.length).padStart(2, "0")}`;
        const name = document.createElement("h3");
        name.className = "prime-artifact-slide__name";
        name.textContent = artifact.name;
        const prime = document.createElement("p");
        prime.className = "prime-artifact-slide__prime";
        prime.textContent = artifact.prime;
        const description = document.createElement("p");
        description.className = "prime-artifact-slide__description";
        description.textContent = artifact.description;
        copy.append(eyebrow, name, prime, description);
        slide.append(visual, copy);
        wrapper.append(slide);
        artifactCarousel.append(wrapper);
        return wrapper;
    });

    let artifactIndex = 0;

    const showArtifact = (index) => {
        artifactIndex = (index + config.artifacts.length) % config.artifacts.length;
        const artifact = config.artifacts[artifactIndex];

        artifactCarousel.style.setProperty("--artifact-accent", artifact.accent);
        artifactCarousel.style.setProperty("--artifact-glow", `${artifact.accent}55`);
        slides.forEach((slide, slideIndex) => {
            const isCurrent = slideIndex === artifactIndex;
            slide.classList.toggle("is-active", isCurrent);
            slide.setAttribute("aria-hidden", String(!isCurrent));
        });

        artifactCounter.textContent = `${String(artifactIndex + 1).padStart(2, "0")} / ${String(config.artifacts.length).padStart(2, "0")}`;
        artifactPrevious.setAttribute("aria-label", `Afficher ${config.artifacts[(artifactIndex + config.artifacts.length - 1) % config.artifacts.length].name}`);
        artifactNext.setAttribute("aria-label", `Afficher ${config.artifacts[(artifactIndex + 1) % config.artifacts.length].name}`);
    };

    artifactPrevious.addEventListener("click", () => showArtifact(artifactIndex - 1));
    artifactNext.addEventListener("click", () => showArtifact(artifactIndex + 1));
    artifactCarousel.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            showArtifact(artifactIndex - 1);
        } else if (event.key === "ArrowRight") {
            showArtifact(artifactIndex + 1);
        }
    });

    showArtifact(artifactIndex);
});

if (initializedCarouselCount === 0) {
    throw new Error("Aucun carrousel d’artefacts n’a été trouvé sur cette page.");
}
