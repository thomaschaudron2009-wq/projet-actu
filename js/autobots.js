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
                    image: "https://i.pinimg.com/474x/b3/b2/fc/b3b2fcc771cbd9ee91102320abc74c92.jpg",
                    videoLink: "https://www.youtube.com/watch?v=PmFhKX_SmoQ",
                    source: "https://tfwiki.net/wiki/Prowl_(G1)",
                },
                {
                    name: "Jazz",
                    mark: "JZ",
                    role: "Bras droit · opérations spéciales",
                    continuity: "G1 · rôle récurrent",
                    description: "Bras droit d’Optimus dans le profil G1, Jazz dirige les opérations spéciales et sait s’adapter quand le plan ne se déroule pas comme prévu.",
                    abilities: ["Infiltration et opérations spéciales", "Improvisation sur le terrain", "Pilotage et sens du rythme"],
                    image: "https://i.pinimg.com/474x/39/15/95/3915951526a4f97ee2020eb118b7e799.jpg",
                    videoLink: "https://www.youtube.com/watch?v=aw9qmhh6SH4",
                    source: "https://tfwiki.net/wiki/Jazz_(G1)",
                },
                {
                    name: "Elita-1",
                    mark: "E1",
                    role: "Commandante de la résistance",
                    continuity: "G1 animé · les autres versions diffèrent",
                    description: "Dans le dessin animé G1, Elita-1 dirige sur Cybertron un groupe d’Autobots resté derrière pour résister à l’occupation decepticonne.",
                    abilities: ["Commandement d’une unité de résistance", "Combattante expérimentée", "Capacité spéciale liée au temps dans le récit G1 animé"],
                    image: "https://i.pinimg.com/474x/56/70/46/5670461505cb9d292c838d5e3c7aace7.jpg",
                    videoLink: "https://www.youtube.com/watch?v=NEtMxzt-E1I",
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
                    image: "https://i.pinimg.com/474x/ee/ff/0f/eeff0f5bac36813e9f0146422ed5cb4c.jpg",
                    videoLink: "https://www.youtube.com/watch?v=Ne6f6eeWlqo",
                    source: "https://tfwiki.net/wiki/Ironhide_(G1)",
                },
                {
                    name: "Arcee",
                    mark: "AR",
                    role: "Guerrière et tireuse d’élite",
                    continuity: "G1 · personnalité et histoire réinterprétées selon les versions",
                    description: "Arcee est une combattante redoutable qui se distingue par sa maîtrise du combat rapproché et sa précision au tir, tout en protégeant les Autobots et leurs alliés humains.",
                    abilities: ["Combat rapproché", "Tir de précision", "Intervention rapide pour protéger ses alliés"],
                    image: "https://i.pinimg.com/474x/c1/60/b0/c160b0997e61da29567c289424645076.jpg",
                    videoLink: "https://www.youtube.com/watch?v=zPrXyctLRSg",
                    source: "https://tfwiki.net/wiki/Arcee_(G1)",
                },
                {
                    name: "Springer",
                    mark: "SG",
                    role: "Triple changeur · chef des Wreckers",
                    continuity: "G1 · film animé et récits associés",
                    description: "Springer passe entre plusieurs modes et mène les Wreckers dans des missions difficiles. Son assurance cache le poids des responsabilités qu’il porte.",
                    abilities: ["Modes robot, voiture et hélicoptère dans G1", "Mobilité sur le champ de bataille", "Commandement des Wreckers"],
                    image: "https://i.pinimg.com/474x/6a/30/26/6a3026e909f6c35b19b8168364eb391e.jpg",
                    videoLink: "https://www.youtube.com/watch?v=K8mBKM21jd0",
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
                    image: "https://i.pinimg.com/474x/02/e8/c1/02e8c1900a4a9815a26ab95863eb7d71.jpg",
                    videoLink: "https://www.youtube.com/watch?v=cvzKPMoRpGA",
                    source: "https://tfwiki.net/wiki/Bumblebee_(G1)",
                },
                {
                    name: "Hound",
                    mark: "HD",
                    role: "Éclaireur et spécialiste holographique",
                    continuity: "G1 · rôle récurrent",
                    description: "Hound aime explorer les paysages terrestres. Il met ses talents de pisteur et ses hologrammes au service des missions de reconnaissance.",
                    abilities: ["Pistage de formes de vie et de machines", "Projection d’hologrammes", "Exploration et repérage"],
                    image: "https://i.pinimg.com/474x/d2/a0/a3/d2a0a34503fcf4796535d9aaeb4ca731.jpg",
                    videoLink: "https://www.youtube.com/watch?v=r4YBMXBOClE",
                    source: "https://tfwiki.net/wiki/Hound_(G1)",
                },
                {
                    name: "Mirage",
                    mark: "MR",
                    role: "Éclaireur et infiltrateur",
                    continuity: "G1 · capacités et tempérament variables selon les médias",
                    description: "Mirage apporte aux missions de reconnaissance ses talents de discrétion et, dans le profil G1, un pouvoir d’invisibilité. Malgré ses réserves sur la guerre, il reste un allié précieux.",
                    abilities: ["Invisibilité dans le profil G1", "Infiltration et observation", "Vitesse de véhicule élevée"],
                    image: "https://i.pinimg.com/474x/f5/68/c5/f568c5f86dbe12c8319d7eab58457153.jpg",
                    videoLink: "https://www.youtube.com/watch?v=tXkiuiyE6ck",
                    source: "https://tfwiki.net/wiki/Mirage_(G1)",
                },
            ],
        },
        {
            id: "dinobots",
            label: "Dinobots",
            title: "LES DINOBOTS",
            intro: "Une équipe de guerriers Autobots féroces, chacun doté d’un mode dinosaure.",
            characters: [
                {
                    name: "Grimlock",
                    mark: "GR",
                    role: "Chef des Dinobots",
                    continuity: "G1 · Dinobot et chef de l’équipe",
                    description: "Grimlock dirige les Dinobots. Féroce et indépendant, il se transforme en tyrannosaure et compte parmi les combattants les plus puissants des Autobots.",
                    abilities: ["Mode tyrannosaure et force exceptionnelle", "Grande résistance au combat", "Commandement des Dinobots"],
                    image: "https://i.pinimg.com/474x/94/e0/2e/94e02e50491e29a9733fb44336bbb9e8.jpg",
                    videoLink: "https://www.youtube.com/watch?v=VdBhYghIuM4",
                    source: "https://tfwiki.net/wiki/Grimlock_(G1)",
                },
                {
                    name: "Slag",
                    mark: "SL",
                    role: "Dinobot · Tricératops",
                    continuity: "G1 · appelé Slug dans certaines versions récentes",
                    description: "Slag se transforme en tricératops et charge ses adversaires avec ses cornes. Son tempérament fougueux en fait un combattant redoutable.",
                    abilities: ["Mode tricératops", "Charge puissante et cornes", "Combattant de première ligne"],
                    image: "https://i.pinimg.com/236x/a7/d0/8c/a7d08c4e35b98731aa46b3f8338b2cee.jpg",
                    videoLink: "https://www.youtube.com/watch?v=ESbf7sBQ-KM",
                    source: "https://tfwiki.net/wiki/Slag_(G1)",
                },
                {
                    name: "Sludge",
                    mark: "SD",
                    role: "Dinobot · sauropode",
                    continuity: "G1 · membre des Dinobots",
                    description: "Sludge prend la forme d’un immense dinosaure sauropode. Sa force et sa robustesse en font un pilier de l’équipe.",
                    abilities: ["Mode sauropode", "Force physique et résistance", "Puissantes attaques au corps à corps"],
                    image: "https://i.pinimg.com/474x/fb/7a/c3/fb7ac31be8cdc09fc389943429a97630.jpg",
                    videoLink: "https://www.youtube.com/watch?v=uyWXU84B81A",
                    source: "https://tfwiki.net/wiki/Sludge_(G1)",
                },
                {
                    name: "Snarl",
                    mark: "SN",
                    role: "Dinobot · Stégosaure",
                    continuity: "G1 · membre des Dinobots",
                    description: "Snarl se transforme en stégosaure et utilise sa queue hérissée de pointes pour repousser ses ennemis.",
                    abilities: ["Mode stégosaure", "Queue redoutable en combat", "Endurance et puissance"],
                    image: "https://i.pinimg.com/474x/9d/8d/35/9d8d3516244ac10f1ac8027a8106f088.jpg",
                    videoLink: "https://www.youtube.com/watch?v=GGEoQYzcHXM",
                    source: "https://tfwiki.net/wiki/Snarl_(G1)",
                },
                {
                    name: "Swoop",
                    mark: "SW",
                    role: "Dinobot · reconnaissance aérienne",
                    continuity: "G1 · membre des Dinobots",
                    description: "Swoop est le Dinobot volant de l’équipe. Il se transforme en ptéranodon et peut attaquer ou reconnaître le terrain depuis les airs.",
                    abilities: ["Mode ptéranodon et vol", "Reconnaissance aérienne", "Bombardement et attaques rapides"],
                    image: "https://i.pinimg.com/474x/51/6a/2d/516a2d7e002ede33cd35120eac57f3bf.jpg",
                    videoLink: "https://www.youtube.com/watch?v=QUzu36ypt_A",
                    source: "https://tfwiki.net/wiki/Swoop_(G1)",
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
                    image: "https://i.pinimg.com/474x/7e/ed/8c/7eed8c69c8ba6ffdf7ed926d4e3bf2da.jpg",
                    videoLink: "https://www.youtube.com/watch?v=4goF_uNIMKQ",
                    source: "https://tfwiki.net/wiki/Superion_(G1)",
                },
                {
                    name: "Defensor",
                    mark: "DF",
                    role: "Combiner des Protectobots",
                    continuity: "G1 · équipe Protectobots",
                    description: "Les Protectobots forment Defensor, un géant dont la priorité est la protection des humains et des civils.",
                    abilities: ["Combinaison de cinq Protectobots", "Bouclier de force dans le profil G1", "Défense et évacuation des civils"],
                    image: "https://i.pinimg.com/474x/2e/38/0f/2e380fb27d10df5c02109f5be47d9bc6.jpg",
                    videoLink: "https://www.youtube.com/watch?v=zQ1cAZpjYjw",
                    source: "https://tfwiki.net/wiki/Defensor_(G1)",
                },
                {
                    name: "Computron",
                    mark: "CP",
                    role: "Combiner des Technobots",
                    continuity: "G1 · équipe Technobots",
                    description: "Les Technobots partagent leurs connaissances en se combinant en Computron. Son intelligence collective peut toutefois ralentir ses décisions quand la situation est complexe.",
                    abilities: ["Combinaison de cinq Technobots", "Analyse et calcul tactique", "Grande résistance au combat"],
                    image: "https://i.pinimg.com/474x/46/32/b2/4632b2e0c08df68365e7cfa953b624ee.jpg",
                    videoLink: "https://www.youtube.com/watch?v=u6Qm9Ch7WiE",
                    source: "https://tfwiki.net/wiki/Computron_(G1)",
                },
                {
                    name: "Volcanicus",
                    mark: "VO",
                    role: "Combiner des Dinobots",
                    continuity: "Combiner Wars / Power of the Primes · continuités modernes",
                    description: "Dans certaines continuités modernes, les cinq Dinobots s’assemblent pour former Volcanicus. Ce combiner colossal n’appartient pas à la série animée G1 classique.",
                    abilities: ["Combinaison des cinq Dinobots", "Force et endurance accrues", "Puissance de frappe au corps à corps"],
                    image: "https://i.pinimg.com/474x/9e/9e/f9/9e9ef9179f5143104860318156e4b5c9.jpg",
                    videoLink: "https://www.youtube.com/watch?v=sQp1g_rjR2U",
                    source: "https://tfwiki.net/wiki/Volcanicus",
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
                    image: "https://i.pinimg.com/474x/bc/9a/3b/bc9a3b1c2027fbef6d2fe715445b5f58.jpg",
                    videoLink: "https://www.youtube.com/watch?v=aeSb96JO72Q",
                    source: "https://tfwiki.net/wiki/Wheeljack_(G1)",
                },
                {
                    name: "Perceptor",
                    mark: "PE",
                    role: "Scientifique et analyste",
                    continuity: "G1 · rôle récurrent",
                    description: "Perceptor est un chercheur polyvalent dont les connaissances scientifiques aident les Autobots à comprendre et résoudre des problèmes complexes.",
                    abilities: ["Recherche et analyse", "Métallurgie et ingénierie électrique dans G1", "Observation à longue portée"],
                    image: "https://i.pinimg.com/474x/bb/f8/91/bbf891a4163c5fbf22f0540557a10993.jpg",
                    videoLink: "https://www.youtube.com/watch?v=90nZdw_a2SQ",
                    source: "https://tfwiki.net/wiki/Perceptor_(G1)",
                },
                {
                    name: "Ratchet",
                    mark: "RA",
                    role: "Médecin en chef et réparateur",
                    continuity: "G1 · rôle récurrent",
                    description: "Ratchet soigne et répare les Autobots. Il n’est pas un chercheur de laboratoire au même titre que Wheeljack ou Perceptor, mais son expertise médicale est essentielle à l’équipe.",
                    abilities: ["Diagnostic et soins des Cybertroniens", "Réparation des systèmes mécaniques", "Intervention médicale en zone de combat"],
                    image: "https://i.pinimg.com/474x/b8/51/47/b85147abc3a482c744a60cc6380630aa.jpg",
                    video: "../Video/RATCHET Transform - Short Flash Transformers Series.mp4",
                    source: "https://tfwiki.net/wiki/Ratchet_(G1)",
                },
            ],
        },
        {
            id: "titans",
            label: "Titans",
            title: "LES TITANS AUTOBOTS",
            intro: "Ces géants peuvent devenir des villes ou des forteresses et servent de bastions aux Autobots.",
            characters: [
                {
                    name: "Metroplex",
                    mark: "MT",
                    role: "Forteresse mobile et titan Autobot",
                    continuity: "G1 animé et jouets · citadelle Autobot",
                    description: "Metroplex est un titan Autobot capable de se transformer en robot géant, en ville et en base de combat. Sa taille et son armement en font un bastion mobile pour les Autobots.",
                    abilities: ["Transformation en robot, ville et station de combat", "Artillerie lourde et grande résistance", "Mode forteresse pour soutenir les Autobots"],
                    image: "https://i.pinimg.com/474x/9e/49/f8/9e49f8fb416d6c02a47594b25911ebaf.jpg",
                    videoLink: "https://www.youtube.com/watch?v=7cFkv0qf4bY",
                    source: "https://tfwiki.net/wiki/Metroplex_(G1)",
                },
                {
                    name: "Fortress Maximus",
                    mark: "FM",
                    role: "Titan forteresse Autobot",
                    continuity: "G1 · The Headmasters et jouets",
                    description: "Fortress Maximus est un immense Autobot capable de devenir un robot, une forteresse et une ville. Dans The Headmasters, il mène la résistance contre les Decepticons aux côtés de Cerebros.",
                    abilities: ["Transformation en robot, forteresse et ville", "Artillerie et défense de sa base", "Lien Headmaster avec Cerebros, selon la continuité"],
                    image: "https://i.pinimg.com/474x/da/e0/b9/dae0b966b919bc8d96e953a1add975f2.jpg",
                    videoLink: "https://www.youtube.com/watch?v=ODKE6pdxrjs",
                    source: "https://tfwiki.net/wiki/Fortress_Maximus_(G1)",
                },
                {
                    name: "Omega Supreme",
                    mark: "OS",
                    role: "Gardien Autobot et transporteur interplanétaire",
                    continuity: "G1 animé · protecteur de Crystal City",
                    description: "Ancien gardien de Crystal City, Omega Supreme rejoint les Autobots après la trahison des Constructicons. Titan silencieux, il assure leur transport interplanétaire et constitue une ultime ligne de défense.",
                    abilities: ["Transformation en robot et complexe de lancement", "Transport interplanétaire des Autobots", "Puissance de feu pour défendre ses alliés"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/3/3b/StudioOxOmegaSupreme.jpg/300px-StudioOxOmegaSupreme.jpg",
                    videoLink: "https://www.youtube.com/watch?v=Ppja0ERwOxI",
                    source: "https://tfwiki.net/wiki/Omega_Supreme_(G1)",
                },
            ],
        },
        {
            id: "wreckers",
            label: "Wreckers",
            title: "LES WRECKERS",
            intro: "Une force d’intervention Autobot dont la composition varie selon les récits. La DJD est une escouade Decepticon qui traque les déserteurs de sa propre faction.",
            characters: [
                {
                    name: "Springer",
                    mark: "SP",
                    role: "Chef de terrain des Wreckers",
                    continuity: "G1 et comics · composition de l’équipe variable",
                    description: "Triple changeur et chef de terrain, Springer mène les Wreckers dans des missions particulièrement risquées.",
                    abilities: ["Modes robot, voiture et hélicoptère", "Mobilité et polyvalence", "Commandement en mission"],
                    image: "https://i.pinimg.com/474x/6a/30/26/6a3026e909f6c35b19b8168364eb391e.jpg",
                    videoLink: "https://www.youtube.com/watch?v=K8mBKM21jd0",
                    source: "https://tfwiki.net/wiki/Springer_(G1)",
                },
                {
                    name: "Impactor",
                    mark: "IM",
                    role: "Ancien chef des Wreckers",
                    continuity: "G1 · rôle réinterprété dans les comics",
                    description: "Impactor est l’un des premiers chefs des Wreckers, connu pour son expérience et sa détermination au combat.",
                    abilities: ["Commandement d’une équipe d’intervention", "Expérience des opérations à haut risque", "Canon à harpon"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/9/97/Impactor_Autopedia.jpg/300px-Impactor_Autopedia.jpg",
                    videoLink: "https://www.youtube.com/watch?v=aVuwkMdzq4A",
                    source: "https://tfwiki.net/wiki/Impactor_(G1)",
                },
                {
                    name: "Kup",
                    mark: "KU",
                    role: "Vétéran des Wreckers",
                    continuity: "G1 et comics · affiliations variables",
                    description: "Vétéran endurci, Kup apporte son expérience et son calme aux opérations des Wreckers.",
                    abilities: ["Expérience du combat", "Conseil et encadrement des recrues", "Résistance sous pression"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/7/7d/Kupg1.jpg/300px-Kupg1.jpg",
                    videoLink: "https://www.youtube.com/watch?v=eFh2YJ_1jLQ",
                    source: "https://tfwiki.net/wiki/Kup_(G1)",
                },
                {
                    name: "Whirl",
                    mark: "WH",
                    role: "Combattant aérien des Wreckers",
                    continuity: "G1 et comics · membre récurrent selon les récits",
                    description: "Whirl est un combattant imprévisible qui apporte un soutien aérien et une grande puissance de feu.",
                    abilities: ["Mode hélicoptère", "Soutien aérien", "Armement lourd"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/f/f1/G1Whirl_boxart.jpg/300px-G1Whirl_boxart.jpg",
                    videoLink: "https://www.youtube.com/watch?v=4-E19W1ztRc",
                    source: "https://tfwiki.net/wiki/Whirl_(G1)",
                },
                {
                    name: "Roadbuster",
                    mark: "RB",
                    role: "Spécialiste des armes lourdes",
                    continuity: "G1 · Wrecker dans plusieurs récits",
                    description: "Roadbuster est un combattant terrestre robuste, équipé pour affronter les adversaires les mieux protégés.",
                    abilities: ["Armement lourd", "Résistance au combat", "Puissance de feu à moyenne portée"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/f/f1/G1Roadbuster_MTMTE.jpg/300px-G1Roadbuster_MTMTE.jpg",
                    videoLink: "https://www.youtube.com/watch?v=qA0-qkuXytI",
                    source: "https://tfwiki.net/wiki/Roadbuster_(G1)",
                },
                {
                    name: "Topspin",
                    mark: "TS",
                    role: "Combattant des Wreckers",
                    continuity: "G1 · Jumpstarter",
                    description: "Topspin est un Wrecker connu pour sa mobilité et son mode alternatif de véhicule amphibie.",
                    abilities: ["Mode véhicule amphibie", "Mobilité sur plusieurs terrains", "Combattant de première ligne"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/6/6f/G1boxart-Topspin.jpg/250px-G1boxart-Topspin.jpg",
                    videoLink: "https://www.youtube.com/watch?v=n7yeTaYKDlc",
                    source: "https://tfwiki.net/wiki/Topspin_(G1)",
                },
                {
                    name: "Twin Twist",
                    mark: "TT",
                    role: "Spécialiste du forage",
                    continuity: "G1 · Jumpstarter",
                    description: "Twin Twist perce les défenses et les obstacles grâce à ses foreuses, ouvrant la voie aux opérations des Wreckers.",
                    abilities: ["Mode foreuse", "Percée des fortifications", "Intervention sur terrain difficile"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/2/2b/G1-TwinTwist-boxart.jpg/250px-G1-TwinTwist-boxart.jpg",
                    videoLink: "https://www.youtube.com/watch?v=aLiuf8RbqJo",
                    source: "https://tfwiki.net/wiki/Twin_Twist_(G1)",
                },
            ],
        },
        {
            id: "maximals",
            label: "Maximals",
            title: "LES MAXIMALS",
            intro: "Descendants des Autobots dans Beast Wars, les Maximals affrontent les Predacons sur la Terre préhistorique.",
            characters: [
                {
                    name: "Optimus Primal",
                    mark: "OP",
                    role: "Chef des Maximals",
                    continuity: "Beast Wars · série animée",
                    description: "Optimus Primal commande l’équipage maximal envoyé en mission d’exploration et défend ses alliés contre les Predacons.",
                    abilities: ["Commandement et stratégie", "Mode gorille", "Combat au corps à corps"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/c/c1/Optimusprimalbw.jpg/250px-Optimusprimalbw.jpg",
                    videoLink: "https://www.youtube.com/watch?v=yFfhWXppIE4",
                    source: "https://tfwiki.net/wiki/Optimus_Primal_(BW)",
                },
                {
                    name: "Cheetor",
                    mark: "CH",
                    role: "Éclaireur maximal",
                    continuity: "Beast Wars · série animée",
                    description: "Jeune éclaireur rapide, Cheetor gagne en expérience au fil des affrontements contre les Predacons.",
                    abilities: ["Mode guépard et grande vitesse", "Reconnaissance", "Agilité au combat"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/a/a6/Cheetor_render.jpg/250px-Cheetor_render.jpg",
                    videoLink: "https://www.youtube.com/watch?v=MdcsLHf6wb4",
                    source: "https://tfwiki.net/wiki/Cheetor_(BW)",
                },
                {
                    name: "Rhinox",
                    mark: "RH",
                    role: "Technicien et combattant maximal",
                    continuity: "Beast Wars · série animée",
                    description: "Rhinox allie force physique, connaissances techniques et sang-froid au service des Maximals.",
                    abilities: ["Mode rhinocéros", "Réparation et expertise technique", "Puissance de feu"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/4/4c/Rhinoxbw.jpg/300px-Rhinoxbw.jpg",
                    videoLink: "https://www.youtube.com/watch?v=welm6xMr3D0",
                    source: "https://tfwiki.net/wiki/Rhinox_(BW)",
                },
                {
                    name: "Rattrap",
                    mark: "RT",
                    role: "Éclaireur et spécialiste des communications",
                    continuity: "Beast Wars · série animée",
                    description: "Rattrap compense sa petite taille par son ingéniosité, son expérience de l’infiltration et son humour mordant.",
                    abilities: ["Infiltration et reconnaissance", "Sabotage", "Détection des dangers"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/5/56/Rattrap-S1.jpg/320px-Rattrap-S1.jpg",
                    videoLink: "https://www.youtube.com/watch?v=G1MFH_gO5HQ",
                    source: "https://tfwiki.net/wiki/Rattrap_(BW)",
                },
                {
                    name: "Dinobot",
                    mark: "DB",
                    role: "Guerrier maximal · ancien Predacon",
                    continuity: "Beast Wars · série animée",
                    description: "Ancien Predacon, Dinobot rejoint les Maximals et se bat selon un code d’honneur qui lui est propre.",
                    abilities: ["Mode vélociraptor", "Combat à l’épée", "Expérience tactique"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/f/f3/TFLegends-Dinobotcardart.jpg/300px-TFLegends-Dinobotcardart.jpg",
                    videoLink: "https://www.youtube.com/watch?v=8nWe5GnJamc",
                    source: "https://tfwiki.net/wiki/Dinobot_(BW)",
                },
                {
                    name: "Airazor",
                    mark: "AZ",
                    role: "Éclaireuse aérienne",
                    continuity: "Beast Wars · série animée",
                    description: "Airazor rejoint les Maximals après son arrivée sur Terre et assure reconnaissance et soutien depuis les airs.",
                    abilities: ["Mode faucon pèlerin et vol", "Reconnaissance aérienne", "Attaques à distance"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/1/1f/Airazorbwcgi.jpg/300px-Airazorbwcgi.jpg",
                    videoLink: "https://www.youtube.com/watch?v=FGzZLeO5QZA",
                    source: "https://tfwiki.net/wiki/Airazor_(BW)",
                },
                {
                    name: "Tigatron",
                    mark: "TG",
                    role: "Éclaireur maximal",
                    continuity: "Beast Wars · série animée",
                    description: "Tigatron préfère les espaces sauvages et apporte aux Maximals ses talents de pisteur et son sens de l’observation.",
                    abilities: ["Mode tigre blanc", "Pistage et reconnaissance", "Tir de précision"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/0/08/Tigatron-takaraprofile.jpg/300px-Tigatron-takaraprofile.jpg",
                    videoLink: "https://www.youtube.com/watch?v=XayIFdVw4ek",
                    source: "https://tfwiki.net/wiki/Tigatron_(BW)",
                },
                {
                    name: "Silverbolt",
                    mark: "SB",
                    role: "Combattant aérien maximal",
                    continuity: "Beast Wars · série animée",
                    description: "Silverbolt rejoint les Maximals et se distingue par son sens de l’honneur et ses capacités aériennes.",
                    abilities: ["Mode faucon-loup et vol", "Combat aérien", "Défense de ses alliés"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/1/14/Silverboltfuzor.jpg/400px-Silverboltfuzor.jpg",
                    videoLink: "https://www.youtube.com/watch?v=402fFvYQc1I",
                    source: "https://tfwiki.net/wiki/Silverbolt_(BW)",
                },
                {
                    name: "Blackarachnia",
                    mark: "BA",
                    role: "Ancienne Predacon · alliée des Maximals",
                    continuity: "Beast Wars · série animée",
                    description: "D’abord membre des Predacons, Blackarachnia finit par s’allier aux Maximals et met ses talents d’infiltration à leur service.",
                    abilities: ["Mode araignée", "Infiltration et agilité", "Connaissances techniques"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/7/79/TFLegends-Blackarachnia.jpg/300px-TFLegends-Blackarachnia.jpg",
                    videoLink: "https://www.youtube.com/watch?v=uHYNSNId9cw",
                    source: "https://tfwiki.net/wiki/Blackarachnia_(BW)",
                },
            ],
        },
        {
            id: "shattered-glass-decepticons",
            label: "Decepticons · Shattered Glass",
            title: "LES DECEPTICONS DE SHATTERED GLASS",
            intro: "Dans cet univers miroir, les Decepticons sont héroïques et les Autobots sont leurs ennemis.",
            characters: [
                {
                    name: "Megatron (Shattered Glass)",
                    mark: "MG",
                    role: "Chef héroïque des Decepticons",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Dans Shattered Glass, Megatron mène les Decepticons dans leur résistance contre les Autobots tyranniques.",
                    abilities: ["Commandement des Decepticons", "Canon fusion", "Stratégie et résistance"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/4/4d/TFLegends-SGMegatron.jpg/300px-TFLegends-SGMegatron.jpg",
                    videoLink: "https://www.youtube.com/watch?v=p7A_e4BCC30",
                    source: "https://tfwiki.net/wiki/Megatron_(SG)",
                },
                {
                    name: "Starscream (Shattered Glass)",
                    mark: "SS",
                    role: "Seeker Decepticon",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Cette version de Starscream combat aux côtés des Decepticons contre les Autobots de son univers.",
                    abilities: ["Mode jet et combat aérien", "Reconnaissance", "Attaques à distance"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/a/a7/SGStarscream.jpg/350px-SGStarscream.jpg",
                    videoLink: "https://www.youtube.com/watch?v=tvtyU0avclI",
                    source: "https://tfwiki.net/wiki/Starscream_(SG)",
                },
                {
                    name: "Soundwave (Shattered Glass)",
                    mark: "SW",
                    role: "Officier Decepticon des communications",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Loyal aux Decepticons, Soundwave collecte des renseignements et coordonne leurs communications.",
                    abilities: ["Interception des communications", "Reconnaissance", "Déploiement de ses cassettes"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/8/8e/TFCC-65-SG-Soundwave.jpg/250px-TFCC-65-SG-Soundwave.jpg",
                    videoLink: "https://www.youtube.com/watch?v=Z5YHU8hSzGM",
                    source: "https://tfwiki.net/wiki/Soundwave_(SG)",
                },
                {
                    name: "Ravage (Shattered Glass)",
                    mark: "RV",
                    role: "Éclaireur Decepticon",
                    continuity: "Shattered Glass · univers miroir",
                    description: "Ravage sert les Decepticons comme éclaireur et agent d’infiltration dans leur lutte contre les Autobots.",
                    abilities: ["Infiltration discrète", "Reconnaissance", "Attaques surprises"],
                    image: "https://tfwiki.net/mediawiki/images2/thumb/8/89/SGRavage-EvanGauntt.jpg/300px-SGRavage-EvanGauntt.jpg",
                    videoLink: "https://www.youtube.com/watch?v=xDn2tY0MzlE",
                    source: "https://tfwiki.net/wiki/Ravage_(SG)",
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
        const youtubeFrame = document.getElementById("autobot-dialog-youtube");
        const videoNote = document.getElementById("autobot-dialog-video-note");
        const videoLink = document.getElementById("autobot-dialog-video-link");
        const abilities = document.getElementById("autobot-dialog-abilities");
        const source = document.getElementById("autobot-dialog-source");

        if (!(dialog instanceof HTMLDialogElement)
            || !(videoPanel instanceof HTMLElement)
            || !(video instanceof HTMLVideoElement)
            || !(youtubeFrame instanceof HTMLIFrameElement)
            || !(videoNote instanceof HTMLElement)
            || !(videoLink instanceof HTMLAnchorElement)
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
        const youtubeFrame = document.getElementById("autobot-dialog-youtube");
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
