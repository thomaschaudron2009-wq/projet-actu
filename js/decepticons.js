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
                    image: "https://i.pinimg.com/474x/3e/b2/41/3eb2417fcf342928062196aa19b7e137.jpg",
                    videoLink: "https://www.youtube.com/watch?v=AKbTCP4S3xo",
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
                    image: "https://i.pinimg.com/474x/a8/e9/a0/a8e9a0a6845ccddc3f59af147bd8249f.jpg",
                    videoLink: "https://www.youtube.com/watch?v=6Y7GPutkzOQ",
                    source: "https://tfwiki.net/wiki/Shockwave_(G1)",
                },
                {
                    name: "Soundwave",
                    mark: "SO",
                    role: "Officier des communications",
                    continuity: "G1 · rôle récurrent",
                    description: "Fidèle lieutenant de Megatron, Soundwave collecte des renseignements et coordonne les communications. Il déploie aussi ses cassettes, dont Ravage, Laserbeak et Buzzsaw.",
                    abilities: ["Surveillance et interception des communications", "Déploiement de ses cassettes", "Armes soniques"],
                    image: "https://i.pinimg.com/474x/c8/c4/b9/c8c4b9ba44fb497cae04e54e877ef413.jpg",
                    videoLink: "https://www.youtube.com/watch?v=i-eLdE2pyww",
                    source: "https://tfwiki.net/wiki/Soundwave_(G1)",
                },
                {
                    name: "Onslaught",
                    mark: "ON",
                    role: "Chef des Combaticons",
                    continuity: "G1 · équipe des Combaticons",
                    description: "Onslaught commande les Combaticons et privilégie la planification aux assauts improvisés. Il peut coordonner son équipe ou participer à la formation de Bruticus.",
                    abilities: ["Planification militaire", "Transformation en véhicule lance-missiles", "Combinaison avec les Combaticons"],
                    image: "https://i.pinimg.com/474x/14/94/fa/1494fae78c448d56f0030367087506c2.jpg",
                    videoLink: "https://www.youtube.com/watch?v=zx6Sz3_s2rM",
                    source: "https://tfwiki.net/wiki/Onslaught_(G1)",
                },
                {
                    name: "Starscream",
                    mark: "ST",
                    role: "Commandant aérien",
                    continuity: "G1 · rôle récurrent, histoires variables",
                    description: "Second de Megatron et chef des Seekers dans G1, Starscream convoite le pouvoir et tente régulièrement de renverser son supérieur.",
                    abilities: ["Transformation en jet", "Null-rays", "Commandement de l’escadrille des Seekers"],
                    image: "https://i.pinimg.com/474x/53/50/e5/5350e5c1fa45ca7158d8ce7bc63ca72a.jpg",
                    videoLink: "https://www.youtube.com/watch?v=Y90O2G0UPlM",
                    source: "https://tfwiki.net/wiki/Starscream_(G1)",
                },
                {
                    name: "Predaking",
                    mark: "PK",
                    role: "Chef des Predacons · combinateur",
                    continuity: "G1 · équipe des Predacons",
                    description: "Predaking est le puissant combinateur des Predacons et dirige son équipe de chasseurs. Sa force et sa discipline en font une menace redoutable.",
                    abilities: ["Combinaison de cinq Predacons", "Commandement des Predacons", "Force et agilité de chasseur"],
                    image: "https://i.pinimg.com/236x/f6/47/7c/f6477c2a864801fa21a71bf677112365.jpg",
                    videoLink: "https://www.youtube.com/watch?v=HHFFuHpvTxk",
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
                    image: "https://i.pinimg.com/474x/33/e0/cf/33e0cff55619a9cccc8e81ea28a78de2.jpg",
                    videoLink: "https://www.youtube.com/watch?v=S3wRuwkcWIc",
                    source: "https://tfwiki.net/wiki/Devastator_(G1)",
                },
                {
                    name: "Bruticus",
                    mark: "BR",
                    role: "Combinateur des Combaticons",
                    continuity: "G1 · équipe des Combaticons",
                    description: "Formé par les Combaticons, Bruticus est un combattant massif dont la puissance brute compense souvent son manque de finesse tactique.",
                    abilities: ["Combinaison de cinq Combaticons", "Puissance et armement lourds", "Coordination de plusieurs modes de combat"],
                    image: "https://i.pinimg.com/474x/b6/ca/11/b6ca1171320409d9daebffa8542fe6fc.jpg",
                    videoLink: "https://www.youtube.com/watch?v=Iq9_oMQnYnI",
                    source: "https://tfwiki.net/wiki/Bruticus_(G1)",
                },
                {
                    name: "Menasor",
                    mark: "MN",
                    role: "Combinateur des Stunticons",
                    continuity: "G1 · équipe des Stunticons",
                    description: "Les Stunticons forment Menasor. Sa puissance est considérable, mais les tensions entre ses composants rendent son contrôle difficile.",
                    abilities: ["Combinaison de cinq Stunticons", "Force de frappe élevée", "Résistance renforcée"],
                    image: "https://i.pinimg.com/474x/e0/68/c9/e068c9569d9686718fe8f8696808c0c3.jpg",
                    videoLink: "https://www.youtube.com/watch?v=UThyftbBWiI",
                    source: "https://tfwiki.net/wiki/Menasor_(G1)",
                },
                {
                    name: "Predaking",
                    mark: "PK",
                    role: "Combinateur des Predacons",
                    continuity: "G1 · équipe des Predacons",
                    description: "Les Predacons fusionnent en Predaking, un chasseur puissant et discipliné, particulièrement dangereux au corps à corps.",
                    abilities: ["Combinaison de cinq Predacons", "Force et agilité de chasseur", "Arsenal de mêlée et de tir"],
                    image: "https://i.pinimg.com/236x/f6/47/7c/f6477c2a864801fa21a71bf677112365.jpg",
                    videoLink: "https://www.youtube.com/watch?v=HHFFuHpvTxk",
                    source: "https://tfwiki.net/wiki/Predaking_(G1)",
                },
                {
                    name: "Abominus",
                    mark: "AB",
                    role: "Combinateur des Terrorcons",
                    continuity: "G1 · équipe des Terrorcons",
                    description: "Les Terrorcons forment Abominus, un combattant brutal dont l’instinct et la puissance en font une menace directe sur le champ de bataille.",
                    abilities: ["Combinaison de cinq Terrorcons", "Force physique élevée", "Attaques de mêlée dévastatrices"],
                    image: "https://i.pinimg.com/474x/61/4b/40/614b409138bdadefdebac0ff3755c1ec.jpg",
                    videoLink: "https://www.youtube.com/watch?v=hplCYqXZ5yk",
                    source: "https://tfwiki.net/wiki/Abominus_(G1)",
                },
            ],
        },
        {
            id: "predacons",
            label: "Predacons",
            title: "LES PREDACONS",
            intro: "Les cinq Decepticons bestiaux qui s’unissent pour former Predaking, déjà présenté parmi les combineurs.",
            characters: [
                {
                    name: "Razorclaw",
                    mark: "RZ",
                    role: "Chef des Predacons · lion",
                    continuity: "G1 · chef de l’équipe des Predacons",
                    description: "Razorclaw dirige les Predacons et se transforme en lion mécanique. Calme et discipliné, il devient le torse de Predaking lorsque l’équipe se combine.",
                    abilities: ["Mode lion et attaques de chasse", "Leadership et tactique", "Combinaison en Predaking"],
                    image: "https://i.pinimg.com/236x/04/ac/15/04ac1508839fcfad4143ddf747cf6bd7.jpg",
                    videoLink: "https://www.youtube.com/watch?v=jzhMzocwHnU",
                    source: "https://tfwiki.net/wiki/Razorclaw_(G1)",
                },
                {
                    name: "Divebomb",
                    mark: "DB",
                    role: "Predacon · aigle",
                    continuity: "G1 · équipe des Predacons",
                    description: "Divebomb se transforme en aigle et attaque depuis les airs. Il apporte aux Predacons une capacité de reconnaissance et de frappe aérienne.",
                    abilities: ["Mode aigle et vol", "Attaques en piqué", "Combinaison en Predaking"],
                    image: "https://i.pinimg.com/236x/01/6f/2c/016f2ce2435c275633881fa8a1351bb9.jpg",
                    videoLink: "https://www.youtube.com/watch?v=YmNqKMNy8W4",
                    source: "https://tfwiki.net/wiki/Divebomb_(G1)",
                },
                {
                    name: "Rampage",
                    mark: "RP",
                    role: "Predacon · tigre",
                    continuity: "G1 · équipe des Predacons",
                    description: "Rampage prend la forme d’un tigre mécanique et mise sur sa vitesse et sa férocité pour traquer ses adversaires.",
                    abilities: ["Mode tigre et grande agilité", "Attaques rapides au corps à corps", "Combinaison en Predaking"],
                    image: "https://i.pinimg.com/474x/cc/e5/82/cce5826ce8a48355f3eae3a81ab9370b.jpg",
                    videoLink: "https://www.youtube.com/watch?v=scG-2qpzVv8",
                    source: "https://tfwiki.net/wiki/Rampage_(G1)",
                },
                {
                    name: "Tantrum",
                    mark: "TN",
                    role: "Predacon · taureau",
                    continuity: "G1 · équipe des Predacons",
                    description: "Tantrum se transforme en taureau mécanique et fonce sur ses ennemis. Sa colère alimente sa puissance, mais le rend parfois imprudent.",
                    abilities: ["Mode taureau et charges puissantes", "Force physique", "Combinaison en Predaking"],
                    image: "https://i.pinimg.com/474x/41/cc/6d/41cc6d64b1482472c0cd0f30da6e952d.jpg",
                    videoLink: "https://www.youtube.com/watch?v=vf8EZswl-xc",
                    source: "https://tfwiki.net/wiki/Tantrum_(G1)",
                },
                {
                    name: "Headstrong",
                    mark: "HS",
                    role: "Predacon · rhinocéros",
                    continuity: "G1 · équipe des Predacons",
                    description: "Headstrong est un combattant obstiné qui se transforme en rhinocéros mécanique. Il compte sur sa robustesse et sa corne pour percer les défenses adverses.",
                    abilities: ["Mode rhinocéros et charge frontale", "Grande résistance", "Combinaison en Predaking"],
                    image: "https://i.pinimg.com/236x/f0/ac/74/f0ac748f3d1cfe1709db2bd4bb22b558.jpg",
                    videoLink: "https://www.youtube.com/watch?v=mSE6GtJyl4Q",
                    source: "https://tfwiki.net/wiki/Headstrong_(G1)",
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
                    image: "https://i.pinimg.com/474x/53/50/e5/5350e5c1fa45ca7158d8ce7bc63ca72a.jpg",
                    videoLink: "https://www.youtube.com/watch?v=Y90O2G0UPlM",
                    source: "https://tfwiki.net/wiki/Starscream_(G1)",
                },
                {
                    name: "Thundercracker",
                    mark: "TC",
                    role: "Seeker · chasseur aérien",
                    continuity: "G1 · membre de l’escadrille de Starscream",
                    description: "Thundercracker est un Seeker puissant. Dans le dessin animé G1, il doute parfois de la cause Decepticon, sans pour autant quitter les rangs de Megatron.",
                    abilities: ["Transformation en jet", "Attaques aériennes", "Arsenal de chasseur"],
                    image: "https://i.pinimg.com/474x/f9/63/2e/f9632edd1b4d669f9d187051a08fc8d8.jpg",
                    videoLink: "https://www.youtube.com/watch?v=YWvzi3y8SKI",
                    source: "https://tfwiki.net/wiki/Thundercracker_(G1)",
                },
                {
                    name: "Skywarp",
                    mark: "SK",
                    role: "Seeker · spécialiste des attaques surprises",
                    continuity: "G1 · membre de l’escadrille de Starscream",
                    description: "Skywarp préfère les attaques sournoises. Dans G1, il peut se téléporter pour surprendre ses adversaires et se repositionner rapidement.",
                    abilities: ["Téléportation dans le profil G1", "Transformation en jet", "Attaques surprises"],
                    image: "https://i.pinimg.com/474x/43/07/6e/43076e9af578741c87be875b36a02ef8.jpg",
                    videoLink: "https://www.youtube.com/watch?v=th8rkgMVk-Q",
                    source: "https://tfwiki.net/wiki/Skywarp_(G1)",
                },
                {
                    name: "Dirge",
                    mark: "DI",
                    role: "Seeker · spécialiste de l’intimidation",
                    continuity: "G1 · membre des Coneheads",
                    description: "Dirge est l’un des Coneheads, reconnaissable à son nez de jet allongé. Les récits G1 lui attribuent une présence qui sème la peur chez ses adversaires.",
                    abilities: ["Transformation en jet", "Attaques aériennes", "Intimidation au combat"],
                    image: "https://i.pinimg.com/474x/2a/34/5b/2a345b349702b0abc765b0485c3cc41d.jpg",
                    videoLink: "https://www.youtube.com/watch?v=OhmphyvAhZ4",
                    source: "https://tfwiki.net/wiki/Dirge_(G1)",
                },
                {
                    name: "Thrust",
                    mark: "TH",
                    role: "Seeker · spécialiste de la vitesse",
                    continuity: "G1 · membre des Coneheads",
                    description: "Thrust est un Seeker Conehead équipé de turbines qui renforcent sa vitesse. Il exploite sa mobilité pour harceler ses adversaires.",
                    abilities: ["Transformation en jet", "Turbines de poussée", "Attaques rapides"],
                    image: "https://i.pinimg.com/474x/de/b5/17/deb517faf086c953b590c8e47131595d.jpg",
                    videoLink: "https://www.youtube.com/watch?v=6lpuGFrSlEY",
                    source: "https://tfwiki.net/wiki/Thrust_(G1)",
                },
                {
                    name: "Ramjet",
                    mark: "RJ",
                    role: "Seeker · spécialiste des attaques frontales",
                    continuity: "G1 · membre des Coneheads",
                    description: "Ramjet est un Seeker Conehead connu pour ses charges aériennes et ses impacts directs contre les cibles ennemies.",
                    abilities: ["Transformation en jet", "Attaques en piqué", "Grande résistance aux impacts"],
                    image: "https://i.pinimg.com/474x/e5/9c/65/e59c6575b2a1e50e9c7a123560eae416.jpg",
                    videoLink: "https://www.youtube.com/watch?v=zobDsEd15-4",
                    source: "https://tfwiki.net/wiki/Ramjet_(G1)",
                },
            ],
        },
        {
            id: "soldats",
            label: "Soldats",
            title: "LES SOLDATS",
            intro: "Troupes de choc et spécialistes de terrain au service de l’armée Decepticon.",
            characters: [
                {
                    name: "Rumble",
                    mark: "RU",
                    role: "Soldat · spécialiste sismique",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Rumble est un combattant compact et querelleur. Il peut frapper le sol de ses bras pour provoquer des secousses et déstabiliser ses adversaires.",
                    abilities: ["Génération de secousses sismiques", "Combat rapproché", "Déploiement par Soundwave"],
                    image: "https://i.pinimg.com/474x/f2/c3/26/f2c326bc82e418dcfb4d2c6aa209946c.jpg",
                    videoLink: "https://www.youtube.com/watch?v=_axyUx61agw",
                    source: "https://tfwiki.net/wiki/Rumble_(G1)",
                },
                {
                    name: "Frenzy",
                    mark: "FR",
                    role: "Soldat · spécialiste sismique",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Frenzy accompagne souvent Soundwave dans ses missions. Dans le profil G1, ses bras peuvent produire des vibrations qui perturbent le terrain.",
                    abilities: ["Attaques vibratoires", "Infiltration en format cassette", "Combat rapproché"],
                    image: "https://i.pinimg.com/474x/87/7e/8c/877e8c15dbc27b384fbdc8cfff2df3b0.jpg",
                    videoLink: "https://www.youtube.com/watch?v=Szc5_J9NNNQ",
                    source: "https://tfwiki.net/wiki/Frenzy_(G1)",
                },
                {
                    name: "Shrapnel",
                    mark: "SH",
                    role: "Soldat · membre des Insecticons",
                    continuity: "G1 · équipe des Insecticons",
                    description: "Shrapnel est un Insecticon capable de commander des essaims d’insectes mécaniques et d’utiliser des décharges électriques contre ses ennemis.",
                    abilities: ["Décharges électriques", "Contrôle d’insectes mécaniques", "Transformation en insecte cybertronien"],
                    image: "https://i.pinimg.com/474x/52/7e/9c/527e9cb6269832576734a74baad388eb.jpg",
                    videoLink: "https://www.youtube.com/watch?v=6iQ7VNiADHY",
                    source: "https://tfwiki.net/wiki/Shrapnel_(G1)",
                },
                {
                    name: "Bombshell",
                    mark: "BO",
                    role: "Soldat · spécialiste du contrôle mental",
                    continuity: "G1 · équipe des Insecticons",
                    description: "Bombshell est un Insecticon qui utilise des dispositifs cérébro-contrôleurs pour manipuler ses cibles et semer le désordre dans les rangs adverses.",
                    abilities: ["Cérébro-contrôleurs", "Infiltration et sabotage", "Transformation en insecte cybertronien"],
                    image: "https://i.pinimg.com/474x/5d/75/47/5d75476ea0d894f970df057ec3203e9b.jpg",
                    videoLink: "https://www.youtube.com/watch?v=ggDUVdrlwdE",
                    source: "https://tfwiki.net/wiki/Bombshell_(G1)",
                },
                {
                    name: "Kickback",
                    mark: "KB",
                    role: "Soldat · membre des Insecticons",
                    continuity: "G1 · équipe des Insecticons",
                    description: "Kickback mise sur la ruse et la manipulation. Il peut faire appel à des insectes mécaniques pour gêner les Autobots et servir les plans des Insecticons.",
                    abilities: ["Infiltration", "Manipulation et collecte d’informations", "Transformation en insecte cybertronien"],
                    image: "https://i.pinimg.com/474x/d2/22/31/d2223150ed86d0d8e448ec2fb5db76be.jpg",
                    videoLink: "https://www.youtube.com/watch?v=ZeEHPiNx6k0",
                    source: "https://tfwiki.net/wiki/Kickback_(G1)",
                },
            ],
        },
        {
            id: "espions",
            label: "Espions",
            title: "ESPIONS ET ÉCLAIREURS",
            intro: "Les cassettes de Soundwave, spécialistes de l’infiltration et de la reconnaissance.",
            characters: [
                {
                    name: "Ravage",
                    mark: "RV",
                    role: "Espion et éclaireur",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Ravage est un espion félin discret déployé par Soundwave pour infiltrer les lignes ennemies et rapporter des renseignements.",
                    abilities: ["Infiltration silencieuse", "Reconnaissance", "Armes intégrées"],
                    image: "https://i.pinimg.com/474x/de/ce/0a/dece0a39e661ff4360620d1c4bd6ff9e.jpg",
                    videoLink: "https://www.youtube.com/watch?v=1LTox6YMmmM",
                    source: "https://tfwiki.net/wiki/Ravage_(G1)",
                },
                {
                    name: "Laserbeak",
                    mark: "LB",
                    role: "Espion aérien · cassette de Soundwave",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Laserbeak se transforme en condor mécanique et surveille les positions ennemies depuis les airs. Il transmet ses renseignements à Soundwave et Megatron.",
                    abilities: ["Reconnaissance aérienne", "Infiltration sous forme de cassette", "Transmission de renseignements"],
                    image: "https://i.pinimg.com/236x/56/6c/e3/566ce316bdbc1bee206294416a699fd3.jpg",
                    videoLink: "https://www.youtube.com/watch?v=TTZkrsnSSOA",
                    source: "https://tfwiki.net/wiki/Laserbeak_(G1)",
                },
                {
                    name: "Buzzsaw",
                    mark: "BZ",
                    role: "Espion aérien · cassette de Soundwave",
                    continuity: "G1 · cassette de Soundwave",
                    description: "Buzzsaw est un condor mécanique déployé par Soundwave pour repérer les Autobots. Il alterne entre son mode cassette et sa forme volante pour observer sans se faire remarquer.",
                    abilities: ["Reconnaissance aérienne", "Infiltration en mode cassette", "Attaques depuis les airs"],
                    image: "https://i.pinimg.com/236x/a7/fd/a6/a7fda64b4afd1044a1f512a8fc1bdacc.jpg",
                    videoLink: "https://www.youtube.com/watch?v=3VUheHd_tyw",
                    source: "https://tfwiki.net/wiki/Buzzsaw_(G1)",
                },
            ],
        },
        {
            id: "titans",
            label: "Titans",
            title: "LES TITANS DECEPTICONS",
            intro: "Des forteresses colossales capables de se transformer et de soutenir la guerre des Decepticons.",
            characters: [
                {
                    name: "Trypticon",
                    mark: "TR",
                    role: "Titan Decepticon et ville-forteresse",
                    continuity: "G1 · modes dinosaure, robot et ville",
                    description: "Trypticon est un titan Decepticon qui passe de sa forme de dinosaure mécanique à celles de robot et de ville. Il sert de base mobile et d’arme de siège contre les Autobots.",
                    abilities: ["Transformation en dinosaure, robot et ville", "Artillerie et puissance de siège", "Base mobile pour les forces Decepticons"],
                    image: "https://i.pinimg.com/474x/23/0b/e9/230be94168b9e9276fb805761ace0ea5.jpg",
                    videoLink: "https://www.youtube.com/watch?v=0eKQ2kwbIig",
                    source: "https://tfwiki.net/wiki/Trypticon_(G1)",
                },
                {
                    name: "Scorponok",
                    mark: "SC",
                    role: "Titan Decepticon et chef des Headmasters",
                    continuity: "G1 · The Headmasters et jouets",
                    description: "Scorponok est un titan Decepticon qui peut devenir un robot, un scorpion géant et une forteresse. Dans The Headmasters, il mène les Decepticons depuis sa base mobile.",
                    abilities: ["Transformation en robot, scorpion et forteresse", "Puissance de feu et défense de sa base", "Commandement des Decepticons dans The Headmasters"],
                    image: "https://i.pinimg.com/474x/d0/f2/30/d0f2306376061386f1755d3b97fb9542.jpg",
                    videoLink: "https://www.youtube.com/watch?v=gxZiGoSm0Hc",
                    source: "https://tfwiki.net/wiki/Scorponok_(G1)",
                },
            ],
        },
        {
            id: "decepticon-justice-division",
            label: "Decepticon Justice Division",
            title: "LA DECEPTICON JUSTICE DIVISION",
            intro: "La DJD traque les Decepticons qui trahissent leur faction. Dans les comics IDW, ses membres connus comprennent Tarn, Vos, Kaon, Tesarus, Helex et Nickel.",
            characters: [
                {
                    name: "Tarn",
                    mark: "TA",
                    role: "Chef de la DJD",
                    continuity: "Comics IDW · More than Meets the Eye",
                    description: "Tarn dirige la Decepticon Justice Division et mène la traque des Decepticons considérés comme des traîtres à leur faction.",
                    abilities: ["Commandement de la DJD", "Traque des déserteurs", "Puissance de combat élevée"],
                    image: "https://i.pinimg.com/236x/09/f4/dc/09f4dcd4d1c92148411471968cb54610.jpg",
                    videoLink: "https://www.youtube.com/watch?v=aR2G7d7h3lM",
                    source: "https://tfwiki.net/wiki/Tarn_(G1)",
                },
                {
                    name: "Vos",
                    mark: "VO",
                    role: "Membre de la DJD",
                    continuity: "Comics IDW · More than Meets the Eye",
                    description: "Le nom Vos a été porté par plusieurs agents de la DJD au fil du récit; l’escouade traque les Decepticons qui ont déserté.",
                    abilities: ["Opérations de la DJD", "Combat contre les déserteurs", "Soutien à l’escouade"],
                    image: "https://i.pinimg.com/236x/12/2d/65/122d658abb8dd8f1c5949ea2cdfbe0ec.jpg",
                    videoLink: "https://www.youtube.com/watch?v=6JK8nlTffCI",
                    source: "https://tfwiki.net/wiki/Vos_(G1)",
                },
                {
                    name: "Kaon",
                    mark: "KA",
                    role: "Officier des communications de la DJD",
                    continuity: "Comics IDW · More than Meets the Eye",
                    description: "Kaon assure les communications et tient la liste des cibles de la DJD. Son générateur lui permet aussi de produire de puissantes décharges électriques.",
                    abilities: ["Communications et suivi des cibles", "Attaques électriques", "Combat rapproché"],
                    image: "https://i.pinimg.com/236x/0c/61/e8/0c61e85213b9a9156e95a10a6e4d5fd6.jpg",
                    videoLink: "https://www.youtube.com/watch?v=F3Num-TavDk",
                    source: "https://tfwiki.net/wiki/Kaon_(G1)",
                },
                {
                    name: "Tesarus",
                    mark: "TE",
                    role: "Combattant de la DJD",
                    continuity: "Comics IDW · More than Meets the Eye",
                    description: "Tesarus apporte sa force à la DJD et participe aux missions punitives menées par l’escouade.",
                    abilities: ["Force physique", "Combat rapproché", "Opérations de la DJD"],
                    image: "https://i.pinimg.com/236x/d4/5c/e5/d45ce584715211968ce546375c79af99.jpg",
                    videoLink: "https://www.youtube.com/watch?v=wWu94iiNkYw",
                    source: "https://tfwiki.net/wiki/Tesarus_(G1)",
                },
                {
                    name: "Helex",
                    mark: "HE",
                    role: "Combattant de la DJD",
                    continuity: "Comics IDW · More than Meets the Eye",
                    description: "Helex est un membre imposant de la DJD qui contribue à la puissance de feu et à la force de l’escouade.",
                    abilities: ["Force physique", "Puissance de feu", "Opérations de la DJD"],
                    image: "https://i.pinimg.com/236x/3b/ba/12/3bba12560f398cad5fbf8a772a49115f.jpg",
                    videoLink: "https://www.youtube.com/watch?v=WveGsH2iljo",
                    source: "https://tfwiki.net/wiki/Helex_(G1)",
                },
                {
                    name: "Nickel",
                    mark: "NI",
                    role: "Médecin de la DJD",
                    continuity: "Comics IDW · More than Meets the Eye",
                    description: "Nickel soigne et répare les membres de la DJD. Son rôle médical la distingue des combattants de l’escouade.",
                    abilities: ["Soins médicaux", "Réparation des membres de l’équipe", "Soutien à la DJD"],
                    image: "https://i.pinimg.com/236x/40/4e/ea/404eeacb8fc60bcc67e9b2929e467d5f.jpg",
                    videoLink: "https://www.youtube.com/watch?v=ma9vmyP1Cdk",
                    source: "https://tfwiki.net/wiki/Nickel",
                },
            ],
        },
        {
            id: "predacons-beast-wars",
            label: "Predacons · Beast Wars",
            title: "LES PREDACONS DE BEAST WARS",
            intro: "Cette faction Predacon de Beast Wars est l’adversaire des Maximals; elle est distincte des Predacons G1 déjà présentés.",
            characters: [
                {
                    name: "Megatron (Beast Wars)",
                    mark: "MB",
                    role: "Chef des Predacons",
                    continuity: "Beast Wars · série animée",
                    description: "Megatron commande les Predacons et cherche à s’emparer du pouvoir sur la Terre préhistorique.",
                    abilities: ["Commandement et stratégie", "Mode tyrannosaure", "Canon à énergie"],
                    image: "https://i.pinimg.com/236x/2f/de/3a/2fde3a30be1ff2a519e048d778edf701.jpg",
                    videoLink: "https://www.youtube.com/watch?v=cNR1i4O74H0",
                    source: "https://tfwiki.net/wiki/Megatron_(BW)",
                },
                {
                    name: "Waspinator",
                    mark: "WP",
                    role: "Combattant aérien Predacon",
                    continuity: "Beast Wars · série animée",
                    description: "Waspinator sert Megatron comme combattant aérien, malgré les nombreuses avaries qu’il subit au cours de la guerre.",
                    abilities: ["Mode guêpe et vol", "Attaques à distance", "Résilience remarquable"],
                    image: "https://i.pinimg.com/236x/3a/c8/86/3ac886acbee55481f0ea7317177dd5cb.jpg",
                    videoLink: "https://www.youtube.com/watch?v=sivTAyKmT3A",
                    source: "https://tfwiki.net/wiki/Waspinator_(BW)",
                },
                {
                    name: "Terrorsaur",
                    mark: "TE",
                    role: "Combattant aérien Predacon",
                    continuity: "Beast Wars · série animée",
                    description: "Terrorsaur se transforme en ptérosaure et cherche souvent à gagner en influence au sein des Predacons.",
                    abilities: ["Mode ptérosaure et vol", "Attaques aériennes", "Tir à distance"],
                    image: "https://i.pinimg.com/236x/64/4e/90/644e908c0c71833ace675679c1b25782.jpg",
                    videoLink: "https://www.youtube.com/watch?v=9T2jMadkiyY",
                    source: "https://tfwiki.net/wiki/Terrorsaur_(BW)",
                },
                {
                    name: "Scorponok (Beast Wars)",
                    mark: "SB",
                    role: "Commandant en second Predacon",
                    continuity: "Beast Wars · série animée",
                    description: "Scorponok sert de commandant en second à Megatron et combine sa force à des armes intégrées.",
                    abilities: ["Mode scorpion", "Missiles et attaques à distance", "Commandement de terrain"],
                    image: "https://i.pinimg.com/236x/68/24/e9/6824e987bcb60e3c38fdc22d42052da6.jpg",
                    videoLink: "https://www.youtube.com/watch?v=5wcwsmccykQ",
                    source: "https://tfwiki.net/wiki/Scorponok_(BW)",
                },
                {
                    name: "Tarantulas",
                    mark: "TA",
                    role: "Scientifique et espion Predacon",
                    continuity: "Beast Wars · série animée",
                    description: "Tarantulas poursuit ses propres expériences et intrigues, parfois sans en informer Megatron.",
                    abilities: ["Mode araignée", "Infiltration", "Expérimentation et pièges"],
                    image: "https://i.pinimg.com/236x/21/34/d6/2134d655a2d7842847c173bf5a7a5720.jpg",
                    videoLink: "https://www.youtube.com/watch?v=8Sx_IKPMa-8",
                    source: "https://tfwiki.net/wiki/Tarantulas_(BW)",
                },
                {
                    name: "Inferno (Beast Wars)",
                    mark: "IB",
                    role: "Soldat Predacon",
                    continuity: "Beast Wars · série animée",
                    description: "Inferno rejoint les Predacons et sert Megatron avec une loyauté obsessionnelle.",
                    abilities: ["Mode fourmi de feu", "Force et résistance", "Combat rapproché"],
                    image: "https://i.pinimg.com/236x/4a/1b/b7/4a1bb7b55a67e96636b3da94e7900c1a.jpg",
                    videoLink: "https://www.youtube.com/watch?v=wa1AYgHAmEE",
                    source: "https://tfwiki.net/wiki/Inferno_(BW)",
                },
            ],
        },
        {
            id: "shattered-glass-autobots",
            label: "Autobots · Shattered Glass",
            title: "LES AUTOBOTS DE SHATTERED GLASS",
            intro: "Dans l’univers miroir de Shattered Glass, les Autobots sont les antagonistes des Decepticons héroïques.",
            characters: [
                {
                    name: "Optimus Prime (Shattered Glass)",
                    mark: "OP",
                    role: "Chef tyrannique des Autobots",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Cette version d’Optimus Prime mène les Autobots tyranniques et constitue l’ennemi principal des Decepticons héroïques.",
                    abilities: ["Commandement des Autobots", "Canon à ions", "Stratégie militaire"],
                    image: "https://i.pinimg.com/236x/bf/db/ea/bfdbea4efb9ebeb63548f2acc92413db.jpg",
                    videoLink: "https://www.youtube.com/watch?v=rGFv1yOlSoM",
                    source: "https://tfwiki.net/wiki/Optimus_Prime_(SG)",
                },
                {
                    name: "Goldbug (Shattered Glass)",
                    mark: "GB",
                    role: "Combattant Autobot",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Goldbug combat dans les rangs des Autobots opposés aux Decepticons de cet univers.",
                    abilities: ["Vitesse et agilité", "Reconnaissance", "Combat rapproché"],
                    image: "https://i.pinimg.com/236x/f9/c3/3c/f9c33c8370d673a7391b1d4bf377792e.jpg",
                    videoLink: "https://www.youtube.com/watch?v=-ME229gqloQ",
                    source: "https://tfwiki.net/wiki/Goldbug_(SG)",
                },
                {
                    name: "Grimlock (Shattered Glass)",
                    mark: "GR",
                    role: "Combattant Autobot",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Dans Shattered Glass, Grimlock appartient aux Autobots et s’oppose aux Decepticons héroïques.",
                    abilities: ["Mode dinosaure", "Force physique", "Puissance de feu"],
                    image: "https://i.pinimg.com/236x/e0/de/5f/e0de5f6a022567bcc54c1f00dcfc85bd.jpg",
                    videoLink: "https://www.youtube.com/watch?v=HYlcGbyMwzs",
                    source: "https://tfwiki.net/wiki/Grimlock_(SG)",
                },
                {
                    name: "Jazz (Shattered Glass)",
                    mark: "JZ",
                    role: "Agent Autobot",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Jazz rejoint les Autobots de cet univers miroir, dont les valeurs sont inversées par rapport à la continuité classique.",
                    abilities: ["Mobilité et pilotage", "Opérations spéciales", "Combat polyvalent"],
                    image: "https://i.pinimg.com/236x/20/4f/c8/204fc89169fbd3ffd63db976550eb1a6.jpg",
                    videoLink: "https://www.youtube.com/watch?v=2WTwlZKlUys",
                    source: "https://tfwiki.net/wiki/Jazz_(SG)",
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
        const videoPanel = document.getElementById("decepticon-dialog-video-panel");
        const video = document.getElementById("decepticon-dialog-video");
        const youtubeFrame = document.getElementById("decepticon-dialog-youtube");
        const videoNote = document.getElementById("decepticon-dialog-video-note");
        const videoLink = document.getElementById("decepticon-dialog-video-link");
        const abilities = document.getElementById("decepticon-dialog-abilities");
        const source = document.getElementById("decepticon-dialog-source");
        const categoryLabel = document.getElementById("decepticon-dialog-category");
        const title = document.getElementById("decepticon-dialog-title");
        const role = document.getElementById("decepticon-dialog-role");
        const continuity = document.getElementById("decepticon-dialog-continuity");
        const description = document.getElementById("decepticon-dialog-description");

        if (!(dialog instanceof HTMLDialogElement)
            || !(videoPanel instanceof HTMLElement)
            || !(video instanceof HTMLVideoElement)
            || !(youtubeFrame instanceof HTMLIFrameElement)
            || !(videoNote instanceof HTMLElement)
            || !(videoLink instanceof HTMLAnchorElement)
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
        videoPanel.hidden = !(character.video || character.videoLink);
        video.hidden = !character.video;
        const canEmbedYouTube = window.location.protocol !== "file:";
        youtubeFrame.hidden = !character.videoLink || !canEmbedYouTube;
        videoNote.hidden = !character.videoLink || canEmbedYouTube;
        videoLink.hidden = !character.videoLink;

        if (character.video) {
            video.src = character.video;
            video.load();
        } else {
            video.removeAttribute("src");
            video.load();
        }

        if (character.videoLink) {
            const videoUrl = new URL(character.videoLink);
            const videoId = videoUrl.searchParams.get("v");
            if (videoUrl.hostname !== "www.youtube.com" || !videoId) {
                throw new Error(`L’URL vidéo YouTube de ${character.name} est invalide.`);
            }

            videoLink.href = character.videoLink;
            videoLink.setAttribute("aria-label", `Regarder la transformation de ${character.name} sur YouTube`);
            youtubeFrame.title = `Transformation de ${character.name} sur YouTube`;
            if (canEmbedYouTube) {
                youtubeFrame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0&playsinline=1`;
            } else {
                youtubeFrame.removeAttribute("src");
            }
        } else {
            videoLink.removeAttribute("href");
            videoLink.removeAttribute("aria-label");
            youtubeFrame.removeAttribute("src");
        }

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

        if (character.image) {
            const image = makeElement("img", "decepticon-card__image");
            image.src = character.image;
            image.alt = "";
            image.loading = "lazy";
            image.decoding = "async";
            portrait.classList.add("decepticon-card__portrait--with-image");
            image.addEventListener("error", () => {
                image.remove();
                portrait.classList.remove("decepticon-card__portrait--with-image");
            }, { once: true });
            portrait.append(image);
        }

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

    dialog.addEventListener("close", () => {
        const video = document.getElementById("decepticon-dialog-video");
        const youtubeFrame = document.getElementById("decepticon-dialog-youtube");
        if (video instanceof HTMLVideoElement) {
            video.pause();
            video.removeAttribute("src");
            video.load();
        }
        if (youtubeFrame instanceof HTMLIFrameElement) {
            youtubeFrame.removeAttribute("src");
        }
    });

    renderPage();
})();
