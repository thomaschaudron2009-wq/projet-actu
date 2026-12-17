(() => {
    "use strict";

    const species = [
        {
            name: "Junkions",
            classification: "Peuple mécanique",
            place: "Junk",
            continuity: "Notamment la série animée et le film de 1986",
            description: "Peuple de récupérateurs et de réparateurs, les Junkions savent donner une nouvelle vie aux pièces abandonnées. Wreck-Gar est leur représentant le plus connu.",
            videoId: "K8U0FV8OXyA",
            videoTitle: "Junkions | The Transformers: The Movie (1986)",
            icon: [
                "M12 8h13l5 5-5 5H12l-4-5z",
                "M30 23h18l5 5-5 5H30l-4-5z",
                "M12 38h13l5 5-5 5H12l-4-5z",
                "M36 8l7 5-7 5M18 23l-6 5 6 5M36 38l7 5-7 5",
            ],
        },
        {
            name: "Lithoniens",
            classification: "Habitants d'une planète",
            place: "Lithone",
            continuity: "Transformers: The Movie (film animé de 1986)",
            description: "Kranix est un Lithonien rendu célèbre comme survivant de la destruction de Lithone par Unicron dans le film animé de 1986. Ce repère décrit cette histoire précise, pas toutes les continuités.",
            videoId: "oI58ymMXYAg",
            videoTitle: "All Kranix scenes (The Movie 1986)",
            icon: [
                "M36 5 62 20v24L36 59 10 44V20z",
                "m10 20 26 15 26-15M36 35v24",
                "m20 14 26 15M52 14 26 29",
            ],
        },
        {
            name: "Nebulans",
            classification: "Peuple de Nebulos",
            place: "Nebulos",
            continuity: "Récits G1, avec des versions différentes selon les médias",
            description: "Dans certains récits G1, des Nebulans s'allient à des Transformers par association binaire. Les liens avec les Headmasters et les Targetmasters varient entre la série animée et les comics.",
            videoId: "JBhLDev19NM",
            videoTitle: "Every Headmaster in Transformers G1 – The Power of Nebulan and Transtector Fusion",
            icon: [
                "M36 6 41 25 59 15 49 33 67 38 48 43 58 61 40 51 35 68 30 50 12 60 22 42 5 37 23 32 13 14 31 24z",
                "M36 29a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
            ],
        },
        {
            name: "Vok",
            classification: "Présence extraterrestre énigmatique",
            place: "Liés aux événements de la Terre préhistorique",
            continuity: "Beast Wars",
            description: "Les Vok sont une force extraterrestre mystérieuse associée aux événements et aux interventions observés dans Beast Wars. Leur nature et leur portée ne se transposent pas uniformément d'une continuité à l'autre.",
            videoId: "APq6G5TrlIs",
            videoTitle: 'BEAST WARS "The Vok"',
            icon: [
                "M36 5 43 25 64 16 50 34 68 43 46 43 43 65 34 47 16 60 25 41 5 34 27 30z",
                "M36 25v22M25 36h22M28 28l16 16M44 28 28 44",
            ],
        },
        {
            name: "Sharkticons",
            classification: "Créatures / serviteurs",
            place: "Souvent associés aux Quintessons",
            continuity: "Rôle et origine variables selon les récits",
            description: "Créatures à l'allure de requin, souvent montrées comme gardes, soldats ou exécuteurs au service des Quintessons.",
            videoId: "C_EFSQPJh8w",
            videoTitle: "I Nothing But Contempt For This Court!",
            warning: "Leur statut varie selon les récits : ils sont souvent des gardes ou soldats des Quintessons, plutôt qu'un peuple indépendant établi.",
            icon: [
                "M8 36c9-16 25-23 47-17l10 17-10 17c-22 6-38-1-47-17z",
                "m11 36 13-1 7-8 9 8-9 8-7-8",
                "M51 28h1m0 16h-1",
                "M31 46l6-5 6 5",
            ],
            caution: true,
        },
    ];

    const videoSpecies = [
        ...species,
        {
            name: "Quintessons",
            videoId: "9Y3AwRvXFAE",
            videoTitle: "The Transformers: The Movie - Arblus's trial in Quintessons court",
        },
    ];

    const svgNamespace = "http://www.w3.org/2000/svg";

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

    const makeIcon = (paths) => {
        const icon = document.createElementNS(svgNamespace, "svg");
        icon.setAttribute("class", "alien-species__icon");
        icon.setAttribute("viewBox", "0 0 72 72");
        icon.setAttribute("aria-hidden", "true");
        icon.setAttribute("focusable", "false");

        paths.forEach((pathData) => {
            const path = document.createElementNS(svgNamespace, "path");
            path.setAttribute("d", pathData);
            path.setAttribute("fill", "none");
            path.setAttribute("stroke", "currentColor");
            path.setAttribute("stroke-width", "2.2");
            path.setAttribute("stroke-linecap", "round");
            path.setAttribute("stroke-linejoin", "round");
            icon.append(path);
        });

        return icon;
    };

    const makeField = (label, value) => {
        const field = makeElement("p", "alien-species__field");
        field.append(
            makeElement("span", "alien-species__field-label", label),
            document.createTextNode(value),
        );
        return field;
    };

    const makeEntry = (record, index) => {
        const article = makeElement(
            "article",
            `alien-species__entry${record.caution ? " alien-species__entry--caution" : ""}`,
        );
        article.setAttribute("role", "listitem");

        const heading = makeElement("h3", "alien-species__name", record.name);
        heading.id = `alien-species-name-${index + 1}`;
        article.setAttribute("aria-labelledby", heading.id);

        const topline = makeElement("div", "alien-species__entry-topline");
        topline.append(
            makeElement("span", "alien-species__index", `DOSSIER ${String(index + 1).padStart(2, "0")}`),
            makeIcon(record.icon),
        );

        article.append(
            topline,
            makeElement("span", "alien-species__classification", record.classification),
            heading,
            makeElement("p", "alien-species__description", record.description),
            makeField("Monde / repère", record.place),
            makeField("Continuité", record.continuity),
        );

        if (record.warning) {
            const warning = makeElement("p", "alien-species__warning", record.warning);
            warning.setAttribute("role", "note");
            article.append(warning);
        }

        return article;
    };

    const renderCatalog = () => {
        const root = document.getElementById("alien-species-catalog");
        if (!root) {
            return;
        }

        const grid = document.getElementById("alien-species-grid");
        if (!(root instanceof HTMLElement) || !(grid instanceof HTMLElement) || !root.contains(grid)) {
            throw new Error("Le catalogue des peuples extraterrestres requiert un conteneur #alien-species-grid dans #alien-species-catalog.");
        }

        grid.setAttribute("role", "list");
        grid.setAttribute("aria-label", "Dossiers des peuples et espèces extraterrestres");
        grid.replaceChildren(...species.map(makeEntry));
    };

    const renderVideoSelector = () => {
        const root = document.getElementById("alien-video-archive");
        const select = document.getElementById("alien-video-species");
        const iframe = document.getElementById("alien-species-video");
        const caption = document.getElementById("alien-video-caption");
        const link = document.getElementById("alien-video-link");

        if (
            !(root instanceof HTMLElement)
            || !(select instanceof HTMLSelectElement)
            || !(iframe instanceof HTMLIFrameElement)
            || !(caption instanceof HTMLElement)
            || !(link instanceof HTMLAnchorElement)
            || !root.contains(select)
            || !root.contains(iframe)
            || !root.contains(caption)
            || !root.contains(link)
        ) {
            throw new Error("La sélection des vidéos requiert son menu, son lecteur et ses informations.");
        }

        select.replaceChildren(
            ...videoSpecies.map((record) => {
                if (!record.videoId || !record.videoTitle) {
                    throw new Error(`La vidéo de l’espèce ${record.name} n’est pas renseignée.`);
                }

                const option = makeElement("option", "", record.name);
                option.value = record.name;
                return option;
            }),
        );

        const showSelectedVideo = () => {
            const record = videoSpecies.find((entry) => entry.name === select.value);
            if (!record || !record.videoId || !record.videoTitle) {
                throw new Error(`Aucune vidéo n’est définie pour l’espèce sélectionnée : ${select.value}.`);
            }

            iframe.src = `https://www.youtube-nocookie.com/embed/${record.videoId}`;
            iframe.title = `Vidéo sur ${record.name} : ${record.videoTitle}`;
            caption.textContent = `${record.name} · ${record.videoTitle}`;
            link.href = `https://www.youtube.com/watch?v=${record.videoId}`;
            link.textContent = `Ouvrir la vidéo de ${record.name} sur YouTube`;
        };

        select.addEventListener("change", showSelectedVideo);
        showSelectedVideo();
    };

    const initializeArchiveCarousel = () => {
        const track = document.getElementById("alien-archive-track");
        const previousButton = document.querySelector("[data-archive-prev]");
        const nextButton = document.querySelector("[data-archive-next]");
        const status = document.getElementById("alien-archive-status");

        if (!(track instanceof HTMLElement)
            || !(previousButton instanceof HTMLButtonElement)
            || !(nextButton instanceof HTMLButtonElement)
            || !(status instanceof HTMLElement)) {
            throw new Error("Le carrousel des archives requiert sa piste, ses boutons et son indicateur.");
        }

        const slides = Array.from(track.querySelectorAll(".alien-archive__slide"));
        if (slides.length !== 3) {
            throw new Error("Le carrousel des archives doit contenir exactement trois panneaux.");
        }

        const names = slides.map((slide) => slide.getAttribute("aria-label") || "Archive");
        let activeIndex = -1;

        const updateControls = () => {
            const index = track.clientWidth === 0
                ? 0
                : Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
            if (index === activeIndex) {
                return;
            }

            activeIndex = index;
            previousButton.disabled = index === 0;
            nextButton.disabled = index === slides.length - 1;
            status.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")} · ${names[index]}`;
            previousButton.setAttribute("aria-label", index === 0 ? "Aucune archive précédente" : `Afficher ${names[index - 1]}`);
            nextButton.setAttribute("aria-label", index === slides.length - 1 ? "Aucune archive suivante" : `Afficher ${names[index + 1]}`);
        };

        const showSlide = (index) => {
            const targetIndex = Math.max(0, Math.min(slides.length - 1, index));
            track.scrollTo({
                left: targetIndex * track.clientWidth,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            });
        };

        previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
        nextButton.addEventListener("click", () => showSlide(activeIndex + 1));
        track.addEventListener("scroll", updateControls, { passive: true });
        updateControls();
    };

    const initializePage = () => {
        renderCatalog();
        renderVideoSelector();
        initializeArchiveCarousel();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializePage, { once: true });
    } else {
        initializePage();
    }
})();
