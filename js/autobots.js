(() => {
    "use strict";

    const categories = [
        {
            id: "leaders",
            label: "Leaders",
            title: "LES LEADERS DES AUTOBOTS",
            intro: "Des porteurs du Matrix aux chefs de terrain : le commandement change selon les continuités.",
            characters: [
                {
                    name: "Optimus Prime",
                    mark: "OP",
                    role: "Chef des Autobots",
                    continuity: "G1 · rôle récurrent, avec des variantes selon les univers",
                    description: "Chef des Autobots en G1, Optimus porte le Matrix et place la protection des êtres vivants au cœur de ses décisions.",
                    abilities: ["Matrix de Commandement et sens stratégique", "Canon à ions et hache énergon dans le profil G1", "Coordination des unités et protection des alliés"],
                    image: "https://i.pinimg.com/1200x/92/3d/fa/923dfae0a8581e18917b51086cf09b43.jpg",
                    video: "../Video/OPTIMUS Prime Transform - Short Flash Transformers Series.mp4",
                    source: "https://tfwiki.net/wiki/Optimus_Prime_(G1)",
                },
                {
                    name: "Rodimus Prime",
                    mark: "RP",
                    role: "Successeur d’Optimus dans G1",
                    continuity: "G1 animé · après le film de 1986",
                    description: "Anciennement Hot Rod, il prend la tête des Autobots après Optimus dans le récit animé G1. Son courage s’accompagne de doutes face au poids du commandement.",
                    abilities: ["Porte le Matrix dans cette continuité", "Combattant rapide et audacieux", "Apprend à assumer le rôle de chef"],
                    image: "https://i.pinimg.com/736x/c5/bb/39/c5bb3995ce327e26b252c03fda21f9fb.jpg",
                    video: "../Video/SFM - Rodimus Prime Transformation! Transformers Animation!.mp4",
                    source: "https://tfwiki.net/wiki/Rodimus_Prime_(G1)",
                },
                {
                    name: "Sentinel Prime",
                    mark: "SP",
                    role: "Ancien Prime · portrait variable",
                    continuity: "G1, Animated, films et Transformers One · histoires distinctes",
                    description: "Plusieurs personnages portent ce nom. Certaines versions G1 le présentent comme prédécesseur d’Optimus; d’autres continuités lui donnent un rôle et une morale différents.",
                    abilities: ["Titre de Prime dans plusieurs versions", "Rôle politique ou militaire selon l’univers", "À distinguer des autres Sentinel Prime"],
                    image: "https://i.pinimg.com/736x/83/1d/e4/831de491e061b83878ca0eeaa1957bb6.jpg",
                    video: "../Video/SENTINEL PRIME - Short Flash Transformers Series.mp4",
                    source: "https://tfwiki.net/wiki/Sentinel_Prime",
                    caution: true,
                },
            ],
        },
        {
            id: "lieutenants",
            label: "Lieutenants",
            title: "LES LIEUTENANTS DES AUTOBOTS",
            intro: "Stratèges, bras droits et commandants de terrain — le grade précis dépend de la version.",
            characters: [
                {
                    name: "Ultra Magnus",
                    mark: "UM",
                    role: "Commandant de terrain",
                    continuity: "G1 animé · fonction de commandement, selon le récit",
                    description: "Soldat courageux et fiable, Ultra Magnus commande les Autobots sur le terrain dans plusieurs récits G1, tout en se considérant d’abord comme un soldat.",
                    abilities: ["Leadership en situation de crise", "Force et armement lourd", "Courage et sens du sacrifice"],
                    image: "https://i.pinimg.com/1200x/dd/c1/e8/ddc1e8cf53a9ed4e35fbe434766ec9ab.jpg",
                    video: "../Video/Ultra Magnus Transforming.mp4",
                    source: "https://tfwiki.net/wiki/Ultra_Magnus_(G1)",
                },
                {
                    name: "Prowl",
                    mark: "PW",
                    role: "Stratège militaire",
                    continuity: "G1 · rôle récurrent",
                    description: "Prowl conseille le commandement grâce à sa logique et à son sens de la planification. Il préfère les opérations ordonnées aux décisions improvisées.",
                    abilities: ["Analyse tactique", "Planification des opérations", "Projectiles acides dans le profil G1"],
                    source: "https://tfwiki.net/wiki/Prowl_(G1)",
                },
                {
                    name: "Jazz",
                    mark: "JZ",
                    role: "Bras droit · opérations spéciales",
                    continuity: "G1 · rôle récurrent",
                    description: "Bras droit d’Optimus dans le profil G1, Jazz dirige les opérations spéciales et sait s’adapter quand le plan ne se déroule pas comme prévu.",
                    abilities: ["Infiltration et opérations spéciales", "Improvisation sur le terrain", "Pilotage et sens du rythme"],
                    source: "https://tfwiki.net/wiki/Jazz_(G1)",
                },
                {
                    name: "Elita-1",
                    mark: "E1",
                    role: "Commandante de la résistance",
                    continuity: "G1 animé · les autres versions diffèrent",
                    description: "Dans le dessin animé G1, Elita-1 dirige sur Cybertron un groupe d’Autobots resté derrière pour résister à l’occupation decepticonne.",
                    abilities: ["Commandement d’une unité de résistance", "Combattante expérimentée", "Capacité spéciale liée au temps dans le récit G1 animé"],
                    source: "https://tfwiki.net/wiki/Elita_One_(G1)",
                },
            ],
        },
        {
            id: "soldats",
            label: "Soldats",
            title: "LES SOLDATS DES AUTOBOTS",
            intro: "Combattants de première ligne, vétérans et spécialistes de l’intervention.",
            characters: [
                {
                    name: "Ironhide",
                    mark: "IH",
                    role: "Vétéran de première ligne",
                    continuity: "G1 · rôle récurrent",
                    description: "L’un des vétérans les plus robustes de l’équipe, Ironhide accompagne Optimus depuis longtemps et préfère l’action aux longs discours.",
                    abilities: ["Grande endurance au combat", "Armes à eau capables de projeter différents liquides dans G1", "Expérience et protection rapprochée"],
                    source: "https://tfwiki.net/wiki/Ironhide_(G1)",
                },
                {
                    name: "Arcee",
                    mark: "AR",
                    role: "Guerrière et tireuse d’élite",
                    continuity: "G1 · personnalité et histoire réinterprétées selon les versions",
                    description: "Arcee est une combattante redoutable qui se distingue par sa maîtrise du combat rapproché et sa précision au tir, tout en protégeant les Autobots et leurs alliés humains.",
                    abilities: ["Combat rapproché", "Tir de précision", "Intervention rapide pour protéger ses alliés"],
                    source: "https://tfwiki.net/wiki/Arcee_(G1)",
                },
                {
                    name: "Springer",
                    mark: "SG",
                    role: "Triple changeur · chef des Wreckers",
                    continuity: "G1 · film animé et récits associés",
                    description: "Springer passe entre plusieurs modes et mène les Wreckers dans des missions difficiles. Son assurance cache le poids des responsabilités qu’il porte.",
                    abilities: ["Modes robot, voiture et hélicoptère dans G1", "Mobilité sur le champ de bataille", "Commandement des Wreckers"],
                    source: "https://tfwiki.net/wiki/Springer_(G1)",
                },
            ],
        },
        {
            id: "eclaireurs",
            label: "Éclaireurs",
            title: "LES ÉCLAIREURS",
            intro: "Reconnaissance, infiltration et observation du terrain avant l’arrivée du gros des troupes.",
            characters: [
                {
                    name: "Bumblebee",
                    mark: "BB",
                    role: "Éclaireur et agent de liaison",
                    continuity: "G1 · rôle récurrent, histoires variables",
                    description: "Petit mais courageux, Bumblebee est à l’aise dans les missions de reconnaissance et noue facilement des liens avec les humains.",
                    abilities: ["Reconnaissance discrète", "Agilité et faible encombrement", "Communication avec les alliés humains"],
                    source: "https://tfwiki.net/wiki/Bumblebee_(G1)",
                },
                {
                    name: "Hound",
                    mark: "HD",
                    role: "Éclaireur et spécialiste holographique",
                    continuity: "G1 · rôle récurrent",
                    description: "Hound aime explorer les paysages terrestres. Il met ses talents de pisteur et ses hologrammes au service des missions de reconnaissance.",
                    abilities: ["Pistage de formes de vie et de machines", "Projection d’hologrammes", "Exploration et repérage"],
                    source: "https://tfwiki.net/wiki/Hound_(G1)",
                },
                {
                    name: "Mirage",
                    mark: "MR",
                    role: "Éclaireur et infiltrateur",
                    continuity: "G1 · capacités et tempérament variables selon les médias",
                    description: "Mirage apporte aux missions de reconnaissance ses talents de discrétion et, dans le profil G1, un pouvoir d’invisibilité. Malgré ses réserves sur la guerre, il reste un allié précieux.",
                    abilities: ["Invisibilité dans le profil G1", "Infiltration et observation", "Vitesse de véhicule élevée"],
                    source: "https://tfwiki.net/wiki/Mirage_(G1)",
                },
            ],
        },
        {
            id: "combiners",
            label: "Combineurs",
            title: "LES COMBINEURS",
            intro: "Des équipes d’Autobots réunissent leurs corps et leurs forces en un seul robot géant.",
            characters: [
                {
                    name: "Superion",
                    mark: "SU",
                    role: "Combiner des Aerialbots",
                    continuity: "G1 · équipe Aerialbots",
                    description: "Formé par les Aerialbots, Superion est le premier combiner Autobot de la continuité G1 et concentre sa puissance contre les Decepticons.",
                    abilities: ["Combinaison de cinq Aerialbots", "Capacité de vol et puissance de frappe", "Force accrue contre les combiners adverses"],
                    source: "https://tfwiki.net/wiki/Superion_(G1)",
                },
                {
                    name: "Defensor",
                    mark: "DF",
                    role: "Combiner des Protectobots",
                    continuity: "G1 · équipe Protectobots",
                    description: "Les Protectobots forment Defensor, un géant dont la priorité est la protection des humains et des civils.",
                    abilities: ["Combinaison de cinq Protectobots", "Bouclier de force dans le profil G1", "Défense et évacuation des civils"],
                    source: "https://tfwiki.net/wiki/Defensor_(G1)",
                },
                {
                    name: "Computron",
                    mark: "CP",
                    role: "Combiner des Technobots",
                    continuity: "G1 · équipe Technobots",
                    description: "Les Technobots partagent leurs connaissances en se combinant en Computron. Son intelligence collective peut toutefois ralentir ses décisions quand la situation est complexe.",
                    abilities: ["Combinaison de cinq Technobots", "Analyse et calcul tactique", "Grande résistance au combat"],
                    source: "https://tfwiki.net/wiki/Computron_(G1)",
                },
            ],
        },
        {
            id: "scientifiques",
            label: "Équipe scientifique",
            title: "L’ÉQUIPE SCIENTIFIQUE",
            intro: "Inventeurs, analystes et réparateurs : la technologie soutient chaque mission.",
            characters: [
                {
                    name: "Wheeljack",
                    mark: "WJ",
                    role: "Inventeur et ingénieur",
                    continuity: "G1 · rôle récurrent",
                    description: "Wheeljack conçoit des gadgets pour donner un avantage aux Autobots. Ses inventions sont parfois aussi imprévisibles que son enthousiasme.",
                    abilities: ["Conception de dispositifs et d’armes", "Réparation et ingénierie", "Conduite acrobatique"],
                    source: "https://tfwiki.net/wiki/Wheeljack_(G1)",
                },
                {
                    name: "Perceptor",
                    mark: "PE",
                    role: "Scientifique et analyste",
                    continuity: "G1 · rôle récurrent",
                    description: "Perceptor est un chercheur polyvalent dont les connaissances scientifiques aident les Autobots à comprendre et résoudre des problèmes complexes.",
                    abilities: ["Recherche et analyse", "Métallurgie et ingénierie électrique dans G1", "Observation à longue portée"],
                    source: "https://tfwiki.net/wiki/Perceptor_(G1)",
                },
                {
                    name: "Ratchet",
                    mark: "RA",
                    role: "Médecin en chef et réparateur",
                    continuity: "G1 · rôle récurrent",
                    description: "Ratchet soigne et répare les Autobots. Il n’est pas un chercheur de laboratoire au même titre que Wheeljack ou Perceptor, mais son expertise médicale est essentielle à l’équipe.",
                    abilities: ["Diagnostic et soins des Cybertroniens", "Réparation des systèmes mécaniques", "Intervention médicale en zone de combat"],
                    video: "../Video/RATCHET Transform - Short Flash Transformers Series.mp4",
                    source: "https://tfwiki.net/wiki/Ratchet_(G1)",
                },
            ],
        },
    ];

    const makeElement = (tagName, className, text) => {
        const element = document.createElement(tagName);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    };

    const renderCard = (character, category) => {
        const article = makeElement("article", `autobot-card${character.caution ? " autobot-card--caution" : ""}`);
        article.setAttribute("role", "listitem");

        const button = makeElement("button", "autobot-card__button");
        button.type = "button";
        button.setAttribute("aria-haspopup", "dialog");
        button.setAttribute("aria-label", `${character.name}, ${character.role}. Ouvrir la fiche.`);

        const portrait = makeElement("span", "autobot-card__portrait");
        portrait.setAttribute("aria-hidden", "true");
        portrait.append(makeElement("span", "autobot-card__mark", character.mark));

        if (character.image) {
            const image = makeElement("img", "autobot-card__image");
            image.src = character.image;
            image.alt = "";
            image.loading = "lazy";
            image.decoding = "async";
            portrait.classList.add("autobot-card__portrait--with-image");
            image.addEventListener("error", () => {
                image.remove();
                portrait.classList.remove("autobot-card__portrait--with-image");
            }, { once: true });
            portrait.append(image);
        }

        const details = makeElement("span", "autobot-card__details");
        details.append(
            makeElement("span", "autobot-card__role", character.role),
            makeElement("strong", "autobot-card__name", character.name),
            makeElement("span", "autobot-card__summary", character.description),
            makeElement("span", "autobot-card__action", "Consulter le dossier"),
        );
        button.append(portrait, details);
        article.append(button);
        button.addEventListener("click", () => openDialog(character, category));
        return article;
    };

    const renderPage = () => {
        const navigation = document.getElementById("autobot-category-nav");
        const roster = document.getElementById("autobot-roster");
        if (!(navigation instanceof HTMLElement) || !(roster instanceof HTMLElement)) {
            throw new Error("La page Autobots requiert les conteneurs de navigation et de roster.");
        }

        categories.forEach((category, index) => {
            const sectionId = `autobot-team-${category.id}`;
            const link = makeElement("a", "autobot-category-nav__link");
            link.href = `#${sectionId}`;
            link.append(
                makeElement("span", "autobot-category-nav__index", String(index + 1).padStart(2, "0")),
                makeElement("span", "autobot-category-nav__label", category.label),
            );
            navigation.append(link);

            const section = makeElement("section", `autobot-team autobot-team--${category.id}`);
            section.id = sectionId;
            section.setAttribute("aria-labelledby", `${sectionId}-title`);

            const heading = makeElement("h2", "autobot-team__title", category.title);
            heading.id = `${sectionId}-title`;
            const intro = makeElement("p", "autobot-team__intro", category.intro);
            const cards = makeElement("div", "autobot-team__grid");
            cards.setAttribute("role", "list");
            cards.setAttribute("aria-label", category.label);
            category.characters.forEach((character) => cards.append(renderCard(character, category)));
            section.append(heading, intro, cards);
            roster.append(section);
        });
    };

    const openDialog = (character, category) => {
        const dialog = document.getElementById("autobotDialog");
        const videoPanel = document.getElementById("autobot-dialog-video-panel");
        const video = document.getElementById("autobot-dialog-video");
        const abilities = document.getElementById("autobot-dialog-abilities");
        const source = document.getElementById("autobot-dialog-source");

        if (!(dialog instanceof HTMLDialogElement)
            || !(videoPanel instanceof HTMLElement)
            || !(video instanceof HTMLVideoElement)
            || !(abilities instanceof HTMLUListElement)
            || !(source instanceof HTMLAnchorElement)) {
            throw new Error("La fiche Autobots requiert ses éléments de dialogue.");
        }

        document.getElementById("autobot-dialog-category").textContent = category.title;
        document.getElementById("autobot-dialog-title").textContent = character.name;
        document.getElementById("autobot-dialog-role").textContent = character.role;
        document.getElementById("autobot-dialog-continuity").textContent = character.continuity;
        document.getElementById("autobot-dialog-description").textContent = character.description;
        abilities.replaceChildren(...character.abilities.map((ability) => makeElement("li", "", ability)));
        source.href = character.source;
        videoPanel.hidden = !character.video;

        if (character.video) {
            video.src = character.video;
            video.load();
        }

        dialog.showModal();
    };

    const closeDialog = () => {
        const dialog = document.getElementById("autobotDialog");
        if (dialog instanceof HTMLDialogElement && dialog.open) {
            dialog.close();
        }
    };

    const dialog = document.getElementById("autobotDialog");
    if (!(dialog instanceof HTMLDialogElement)) {
        throw new Error("La page Autobots requiert le dialogue de personnage.");
    }

    dialog.querySelectorAll("[data-dialog-dismiss]").forEach((button) => {
        button.addEventListener("click", closeDialog);
    });

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            closeDialog();
        }
    });

    dialog.addEventListener("close", () => {
        const video = document.getElementById("autobot-dialog-video");
        if (video instanceof HTMLVideoElement) {
            video.pause();
            video.removeAttribute("src");
            video.load();
        }
    });

    renderPage();
})();
