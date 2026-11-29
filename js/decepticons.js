(() => {
    "use strict";

    const categories = [
        {
            id: "leaders",
            label: "Leaders",
            title: "LES LEADERS",
            intro: "Les chefs qui imposent leur volonté aux Decepticons.",
            characters: [
                {
                    name: "Megatron",
                    mark: "M",
                    role: "Chef des Decepticons",
                    continuity: "G1 · rôle récurrent, avec des variantes selon les univers",
                    description: "Megatron mène les Decepticons dans leur guerre contre les Autobots. Stratège redoutable, il cherche à prendre le contrôle de Cybertron et à étendre son pouvoir.",
                    abilities: ["Canon fusion", "Transformation en arme dans le profil G1", "Commandement et stratégie militaire"],
                    source: "https://tfwiki.net/wiki/Megatron_(G1)",
                },
            ],
        },
        {
            id: "commandants",
            label: "Commandants",
            title: "LES COMMANDANTS",
            intro: "Officiers, stratèges et chefs d’unités de combat Decepticons.",
            characters: [
                {
                    name: "Shockwave",
                    mark: "SW",
                    role: "Commandant sur Cybertron",
                    continuity: "G1 · fonctions variables selon les médias",
                    description: "Froid et méthodique, Shockwave dirige les forces Decepticons restées sur Cybertron dans le dessin animé G1 et veille aux intérêts de Megatron.",
                    abilities: ["Calcul tactique et logique implacable", "Canon laser intégré", "Commandement à distance"],
                    source: "https://tfwiki.net/wiki/Shockwave_(G1)",
                },
                {
                    name: "Soundwave",
                    mark: "SO",
                    role: "Officier des communications",
                    continuity: "G1 · rôle récurrent",
                    description: "Fidèle lieutenant de Megatron, Soundwave collecte des renseignements et coordonne les communications. Il déploie aussi ses cassettes, dont Ravage et Laserbeak.",
                    abilities: ["Surveillance et interception des communications", "Déploiement de ses cassettes", "Armes soniques"],
                    source: "https://tfwiki.net/wiki/Soundwave_(G1)",
                },
                {
                    name: "Onslaught",
                    mark: "ON",
                    role: "Chef des Combaticons",
                    continuity: "G1 · équipe des Combaticons",
                    description: "Onslaught commande les Combaticons et privilégie la planification aux assauts improvisés. Il peut coordonner son équipe ou participer à la formation de Bruticus.",
                    abilities: ["Planification militaire", "Transformation en véhicule lance-missiles", "Combinaison avec les Combaticons"],
                    source: "https://tfwiki.net/wiki/Onslaught_(G1)",
                },
                {
                    name: "Starscream",
                    mark: "ST",
                    role: "Commandant aérien",
                    continuity: "G1 · rôle récurrent, histoires variables",
                    description: "Second de Megatron et chef des Seekers dans G1, Starscream convoite le pouvoir et tente régulièrement de renverser son supérieur.",
                    abilities: ["Transformation en jet", "Null-rays", "Commandement de l’escadrille des Seekers"],
                    source: "https://tfwiki.net/wiki/Starscream_(G1)",
                },
                {
                    name: "Predaking",
                    mark: "PK",
                    role: "Chef des Predacons · combinateur",
                    continuity: "G1 · équipe des Predacons",
                    description: "Predaking est le puissant combinateur des Predacons et dirige son équipe de chasseurs. Sa force et sa discipline en font une menace redoutable.",
                    abilities: ["Combinaison de cinq Predacons", "Commandement des Predacons", "Force et agilité de chasseur"],
                    source: "https://tfwiki.net/wiki/Predaking_(G1)",
                },
            ],
        },
        {
            id: "combineurs",
            label: "Combineurs",
            title: "LES COMBINEURS",
            intro: "Des équipes de Decepticons unissent leurs forces pour former des robots géants.",
            characters: [
                {
                    name: "Devastator",
                    mark: "DV",
                    role: "Combinateur des Constructicons",
                    continuity: "G1 · équipe des Constructicons",
                    description: "Les Constructicons s’assemblent pour former Devastator, un géant dont la force physique est l’une des plus redoutées des Decepticons.",
                    abilities: ["Combinaison de six Constructicons", "Force physique exceptionnelle", "Grande résistance au combat"],
                    source: "https://tfwiki.net/wiki/Devastator_(G1)",
                },
                {
                    name: "Bruticus",
                    mark: "BR",
                    role: "Combinateur des Combaticons",
                    continuity: "G1 · équipe des Combaticons",
                    description: "Formé par les Combaticons, Bruticus est un combattant massif dont la puissance brute compense souvent son manque de finesse tactique.",
                    abilities: ["Combinaison de cinq Combaticons", "Puissance et armement lourds", "Coordination de plusieurs modes de combat"],
                    source: "https://tfwiki.net/wiki/Bruticus_(G1)",
                },
                {
                    name: "Menasor",
                    mark: "MN",
                    role: "Combinateur des Stunticons",
                    continuity: "G1 · équipe des Stunticons",
                    description: "Les Stunticons forment Menasor. Sa puissance est considérable, mais les tensions entre ses composants rendent son contrôle difficile.",
                    abilities: ["Combinaison de cinq Stunticons", "Force de frappe élevée", "Résistance renforcée"],
                    source: "https://tfwiki.net/wiki/Menasor_(G1)",
                },
                {
                    name: "Predaking",
                    mark: "PK",
                    role: "Combinateur des Predacons",
                    continuity: "G1 · équipe des Predacons",
                    description: "Les Predacons fusionnent en Predaking, un chasseur puissant et discipliné, particulièrement dangereux au corps à corps.",
                    abilities: ["Combinaison de cinq Predacons", "Force et agilité de chasseur", "Arsenal de mêlée et de tir"],
                    source: "https://tfwiki.net/wiki/Predaking_(G1)",
                },
                {
                    name: "Abominus",
                    mark: "AB",
                    role: "Combinateur des Terrorcons",
                    continuity: "G1 · équipe des Terrorcons",
                    description: "Les Terrorcons forment Abominus, un combattant brutal dont l’instinct et la puissance en font une menace directe sur le champ de bataille.",
                    abilities: ["Combinaison de cinq Terrorcons", "Force physique élevée", "Attaques de mêlée dévastatrices"],
                    source: "https://tfwiki.net/wiki/Abominus_(G1)",
                },
            ],
        },
        {
            id: "seekers",
            label: "Seekers",
            title: "LES SEEKERS",
            intro: "Les chasseurs aériens de l’escadrille de Starscream.",
            characters: [
                {
                    name: "Starscream",
                    mark: "ST",
                    role: "Commandant aérien",
                    continuity: "G1 · rôle récurrent, histoires variables",
                    description: "Second de Megatron et chef des Seekers dans G1, Starscream convoite le pouvoir et tente régulièrement de renverser son supérieur.",
                    abilities: ["Transformation en jet", "Null-rays", "Manœuvres aériennes et ambitions politiques"],
                    source: "https://tfwiki.net/wiki/Starscream_(G1)",
                },
                {
                    name: "Thundercracker",
                    mark: "TC",
                    role: "Seeker · chasseur aérien",
                    continuity: "G1 · membre de l’escadrille de Starscream",
                    description: "Thundercracker est un Seeker puissant. Dans le dessin animé G1, il doute parfois de la cause Decepticon, sans pour autant quitter les rangs de Megatron.",
                    abilities: ["Transformation en jet", "Attaques aériennes", "Arsenal de chasseur"],
                    source: "https://tfwiki.net/wiki/Thundercracker_(G1)",
                },
                {
                    name: "Skywarp",
                    mark: "SK",
                    role: "Seeker · spécialiste des attaques surprises",
                    continuity: "G1 · membre de l’escadrille de Starscream",
                    description: "Skywarp préfère les attaques sournoises. Dans G1, il peut se téléporter pour surprendre ses adversaires et se repositionner rapidement.",
                    abilities: ["Téléportation dans le profil G1", "Transformation en jet", "Attaques surprises"],
                    source: "https://tfwiki.net/wiki/Skywarp_(G1)",
                },
                {
                    name: "Dirge",
                    mark: "DI",
                    role: "Seeker · spécialiste de l’intimidation",
                    continuity: "G1 · membre des Coneheads",
                    description: "Dirge est l’un des Coneheads, reconnaissable à son nez de jet allongé. Les récits G1 lui attribuent une présence qui sème la peur chez ses adversaires.",
                    abilities: ["Transformation en jet", "Attaques aériennes", "Intimidation au combat"],
                    source: "https://tfwiki.net/wiki/Dirge_(G1)",
                },
                {
                    name: "Thrust",
                    mark: "TH",
                    role: "Seeker · spécialiste de la vitesse",
                    continuity: "G1 · membre des Coneheads",
                    description: "Thrust est un Seeker Conehead équipé de turbines qui renforcent sa vitesse. Il exploite sa mobilité pour harceler ses adversaires.",
                    abilities: ["Transformation en jet", "Turbines de poussée", "Attaques rapides"],
                    source: "https://tfwiki.net/wiki/Thrust_(G1)",
                },
                {
                    name: "Ramjet",
                    mark: "RJ",
                    role: "Seeker · spécialiste des attaques frontales",
                    continuity: "G1 · membre des Coneheads",
                    description: "Ramjet est un Seeker Conehead connu pour ses charges aériennes et ses impacts directs contre les cibles ennemies.",
                    abilities: ["Transformation en jet", "Attaques en piqué", "Grande résistance aux impacts"],
                    source: "https://tfwiki.net/wiki/Ramjet_(G1)",
                },
            ],
        },
        {
            id: "soldats",
            label: "Soldats",
            title: "LES SOLDATS",
            intro: "Éclaireurs, troupes de choc et spécialistes au service de l’armée Decepticon.",
            characters: [
                {
                    name: "Ravage",
                    mark: "RV",
                    role: "Espion et éclaireur",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Ravage est un espion félin discret déployé par Soundwave pour infiltrer les lignes ennemies et rapporter des renseignements.",
                    abilities: ["Infiltration silencieuse", "Reconnaissance", "Armes intégrées"],
                    source: "https://tfwiki.net/wiki/Ravage_(G1)",
                },
                {
                    name: "Rumble",
                    mark: "RU",
                    role: "Soldat · spécialiste sismique",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Rumble est un combattant compact et querelleur. Il peut frapper le sol de ses bras pour provoquer des secousses et déstabiliser ses adversaires.",
                    abilities: ["Génération de secousses sismiques", "Combat rapproché", "Déploiement par Soundwave"],
                    source: "https://tfwiki.net/wiki/Rumble_(G1)",
                },
                {
                    name: "Frenzy",
                    mark: "FR",
                    role: "Soldat · spécialiste sismique",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Frenzy accompagne souvent Soundwave dans ses missions. Dans le profil G1, ses bras peuvent produire des vibrations qui perturbent le terrain.",
                    abilities: ["Attaques vibratoires", "Infiltration en format cassette", "Combat rapproché"],
                    source: "https://tfwiki.net/wiki/Frenzy_(G1)",
                },
                {
                    name: "Shrapnel",
                    mark: "SH",
                    role: "Soldat · membre des Insecticons",
                    continuity: "G1 · équipe des Insecticons",
                    description: "Shrapnel est un Insecticon capable de commander des essaims d’insectes mécaniques et d’utiliser des décharges électriques contre ses ennemis.",
                    abilities: ["Décharges électriques", "Contrôle d’insectes mécaniques", "Transformation en insecte cybertronien"],
                    source: "https://tfwiki.net/wiki/Shrapnel_(G1)",
                },
                {
                    name: "Bombshell",
                    mark: "BO",
                    role: "Soldat · spécialiste du contrôle mental",
                    continuity: "G1 · équipe des Insecticons",
                    description: "Bombshell est un Insecticon qui utilise des dispositifs cérébro-contrôleurs pour manipuler ses cibles et semer le désordre dans les rangs adverses.",
                    abilities: ["Cérébro-contrôleurs", "Infiltration et sabotage", "Transformation en insecte cybertronien"],
                    source: "https://tfwiki.net/wiki/Bombshell_(G1)",
                },
                {
                    name: "Kickback",
                    mark: "KB",
                    role: "Soldat · membre des Insecticons",
                    continuity: "G1 · équipe des Insecticons",
                    description: "Kickback mise sur la ruse et la manipulation. Il peut faire appel à des insectes mécaniques pour gêner les Autobots et servir les plans des Insecticons.",
                    abilities: ["Infiltration", "Manipulation et collecte d’informations", "Transformation en insecte cybertronien"],
                    source: "https://tfwiki.net/wiki/Kickback_(G1)",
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

    const openDialog = (character, category) => {
        const dialog = document.getElementById("decepticon-dialog");
        const abilities = document.getElementById("decepticon-dialog-abilities");
        const source = document.getElementById("decepticon-dialog-source");
        const categoryLabel = document.getElementById("decepticon-dialog-category");
        const title = document.getElementById("decepticon-dialog-title");
        const role = document.getElementById("decepticon-dialog-role");
        const continuity = document.getElementById("decepticon-dialog-continuity");
        const description = document.getElementById("decepticon-dialog-description");

        if (!(dialog instanceof HTMLDialogElement)
            || !(abilities instanceof HTMLUListElement)
            || !(source instanceof HTMLAnchorElement)
            || !(categoryLabel instanceof HTMLElement)
            || !(title instanceof HTMLElement)
            || !(role instanceof HTMLElement)
            || !(continuity instanceof HTMLElement)
            || !(description instanceof HTMLElement)) {
            throw new Error("La fiche Decepticons requiert ses éléments de dialogue.");
        }

        categoryLabel.textContent = category.title;
        title.textContent = character.name;
        role.textContent = character.role;
        continuity.textContent = character.continuity;
        description.textContent = character.description;
        abilities.replaceChildren(...character.abilities.map((ability) => makeElement("li", "", ability)));
        source.href = character.source;
        dialog.showModal();
    };

    const renderCard = (character, category) => {
        const article = makeElement("article", "decepticon-card");
        article.setAttribute("role", "listitem");

        const button = makeElement("button", "decepticon-card__button");
        button.type = "button";
        button.setAttribute("aria-haspopup", "dialog");
        button.setAttribute("aria-label", `${character.name}, ${character.role}. Ouvrir la fiche.`);

        const portrait = makeElement("span", "decepticon-card__portrait");
        portrait.setAttribute("aria-hidden", "true");
        portrait.append(makeElement("span", "decepticon-card__mark", character.mark));

        const details = makeElement("span", "decepticon-card__details");
        details.append(
            makeElement("span", "decepticon-card__role", character.role),
            makeElement("strong", "decepticon-card__name", character.name),
            makeElement("span", "decepticon-card__summary", character.description),
            makeElement("span", "decepticon-card__action", "Consulter le dossier"),
        );
        button.append(portrait, details);
        article.append(button);
        button.addEventListener("click", () => openDialog(character, category));
        return article;
    };

    const renderPage = () => {
        const navigation = document.getElementById("decepticon-category-nav");
        const roster = document.getElementById("decepticon-roster");
        if (!(navigation instanceof HTMLElement) || !(roster instanceof HTMLElement)) {
            throw new Error("La page Decepticons requiert les conteneurs de navigation et de roster.");
        }

        categories.forEach((category, index) => {
            const sectionId = `decepticon-team-${category.id}`;
            const link = makeElement("a", "decepticon-category-nav__link");
            link.href = `#${sectionId}`;
            link.append(
                makeElement("span", "decepticon-category-nav__index", String(index + 1).padStart(2, "0")),
                makeElement("span", "decepticon-category-nav__label", category.label),
            );
            navigation.append(link);

            const section = makeElement("section", `decepticon-team decepticon-team--${category.id}`);
            section.id = sectionId;
            section.setAttribute("aria-labelledby", `${sectionId}-title`);

            const heading = makeElement("h2", "decepticon-team__title", category.title);
            heading.id = `${sectionId}-title`;
            const intro = makeElement("p", "decepticon-team__intro", category.intro);
            const cards = makeElement("div", "decepticon-team__grid");
            cards.setAttribute("role", "list");
            cards.setAttribute("aria-label", category.label);
            category.characters.forEach((character) => cards.append(renderCard(character, category)));
            section.append(heading, intro, cards);
            roster.append(section);
        });
    };

    const dialog = document.getElementById("decepticon-dialog");
    if (!(dialog instanceof HTMLDialogElement)) {
        throw new Error("La page Decepticons requiert le dialogue de personnage.");
    }

    dialog.querySelectorAll("[data-dialog-dismiss]").forEach((button) => {
        button.addEventListener("click", () => dialog.close());
    });

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    renderPage();
})();
