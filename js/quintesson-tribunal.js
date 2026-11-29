(() => {
    "use strict";

    const roles = [
        {
            id: "judge",
            name: "Le Juge",
            accent: "#c5ff42",
            verdict: "La voix du tribunal",
            description: "Au centre du tribunal quintesson, le Juge entend les affaires et prononce la sentence. Ses visages multiples incarnent les différentes facettes de leur justice.",
            duties: ["Présider les procès", "Évaluer les accusations", "Prononcer la sentence"],
        },
        {
            id: "prosecutor",
            name: "Le Procureur",
            accent: "#ff9148",
            verdict: "La voix de l'accusation",
            description: "Le Procureur défend l'accusation devant le tribunal. Il rassemble les éléments contre les accusés et cherche à convaincre le Juge.",
            duties: ["Présenter les accusations", "Interroger les témoins", "Plaider devant le tribunal"],
        },
        {
            id: "scientist",
            name: "Le Scientifique",
            accent: "#63ddff",
            verdict: "L'esprit de Quintessa",
            description: "Les scientifiques quintessons étudient la vie mécanique et conduisent des expériences. Dans plusieurs récits, les Quintessons sont liés à la création des Transformers.",
            duties: ["Mener des expériences", "Étudier les formes de vie mécaniques", "Concevoir des technologies"],
        },
        {
            id: "guardian",
            name: "Le Gardien",
            accent: "#e58aff",
            verdict: "Le rempart du tribunal",
            description: "Le Gardien assure la sécurité du tribunal et veille sur les prisonniers pendant les audiences. Il maintient l'ordre lorsque les débats dégénèrent.",
            duties: ["Surveiller les prisonniers", "Protéger le tribunal", "Maintenir l'ordre lors des procès"],
        },
        {
            id: "executioner",
            name: "L'Exécuteur",
            accent: "#ff5366",
            verdict: "Le bras de la sentence",
            description: "Chargé d'appliquer les décisions du tribunal, l'Exécuteur conduit les condamnés vers leur peine. Les Sharkticons servent souvent de force d'exécution aux Quintessons.",
            duties: ["Appliquer les sentences", "Escorter les condamnés", "Commander les Sharkticons"],
        },
    ];

    const root = document.getElementById("quintesson-tribunal");
    const faces = document.getElementById("quintesson-tribunal-faces");
    const details = document.getElementById("quintesson-role-details");
    const name = document.getElementById("quintesson-role-name");
    const verdict = document.getElementById("quintesson-role-verdict");
    const count = document.getElementById("quintesson-role-count");
    const description = document.getElementById("quintesson-role-description");
    const duties = document.getElementById("quintesson-role-duties");

    if (
        !(root instanceof HTMLElement)
        || !(faces instanceof HTMLElement)
        || !(details instanceof HTMLElement)
        || !(name instanceof HTMLElement)
        || !(verdict instanceof HTMLElement)
        || !(count instanceof HTMLElement)
        || !(description instanceof HTMLElement)
        || !(duties instanceof HTMLElement)
        || !root.contains(faces)
        || !root.contains(details)
        || !details.contains(name)
        || !details.contains(verdict)
        || !details.contains(count)
        || !details.contains(description)
        || !details.contains(duties)
        || !(duties instanceof HTMLUListElement)
    ) {
        throw new Error("Le tribunal quintesson ne trouve pas les éléments HTML requis.");
    }

    const faceMarkup = (accent) => `
        <svg class="quintesson-tribunal__mask" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
            <path d="M36 4 58 13 68 35 56 60 36 68 16 60 4 35 14 13Z" fill="#192017" stroke="${accent}" stroke-width="2.5"/>
            <path d="m18 27 13-4-4 9-11 3Zm36 0-13-4 4 9 11 3Z" fill="${accent}"/>
            <path d="m28 44 8-4 8 4-2 9H30Z" fill="none" stroke="#dce8ca" stroke-width="2" stroke-linejoin="round"/>
            <path d="M12 36h7m34 0h7M36 4v8m0 44v12" stroke="#dce8ca" stroke-width="1.5" opacity=".65"/>
        </svg>`;

    const buttons = roles.map((role, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quintesson-tribunal__face";
        button.dataset.quintessonRole = role.id;
        button.style.setProperty("--quintesson-accent", role.accent);
        button.setAttribute("aria-label", `${role.name}, caste ${index + 1} sur ${roles.length}`);
        button.setAttribute("aria-controls", details.id);
        button.setAttribute("aria-pressed", "false");
        button.tabIndex = -1;
        button.innerHTML = `${faceMarkup(role.accent)}
            <span class="quintesson-tribunal__face-label">${role.name}</span>
            <span class="quintesson-tribunal__face-number">0${index + 1}</span>`;
        return button;
    });

    faces.replaceChildren(...buttons);
    faces.setAttribute("role", "group");
    faces.setAttribute("aria-label", "Choisir une caste quintessonne");
    details.setAttribute("aria-live", "polite");
    details.setAttribute("aria-atomic", "true");

    let selectedIndex = 0;

    const selectRole = (index, moveFocus) => {
        selectedIndex = (index + roles.length) % roles.length;
        const role = roles[selectedIndex];

        buttons.forEach((button, buttonIndex) => {
            const selected = buttonIndex === selectedIndex;
            button.setAttribute("aria-pressed", String(selected));
            button.tabIndex = selected ? 0 : -1;
        });

        root.style.setProperty("--tribunal-accent", role.accent);
        name.textContent = role.name;
        verdict.textContent = role.verdict;
        count.textContent = `Caste 0${selectedIndex + 1} / 0${roles.length}`;
        description.textContent = role.description;
        duties.replaceChildren(...role.duties.map((duty) => {
            const item = document.createElement("li");
            item.textContent = duty;
            return item;
        }));

        if (moveFocus) {
            buttons[selectedIndex].focus();
        }
    };

    buttons.forEach((button, index) => {
        button.addEventListener("click", () => selectRole(index, false));
        button.addEventListener("keydown", (event) => {
            let nextIndex;
            switch (event.key) {
                case "ArrowRight":
                case "ArrowDown":
                    nextIndex = selectedIndex + 1;
                    break;
                case "ArrowLeft":
                case "ArrowUp":
                    nextIndex = selectedIndex - 1;
                    break;
                case "Home":
                    nextIndex = 0;
                    break;
                case "End":
                    nextIndex = roles.length - 1;
                    break;
                default:
                    return;
            }

            event.preventDefault();
            selectRole(nextIndex, true);
        });
    });

    selectRole(0, false);
})();
