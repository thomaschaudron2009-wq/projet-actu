(() => {
    "use strict";

    const search = document.getElementById("game-search-input");
    const track = document.getElementById("game-carousel-track");
    const status = document.getElementById("game-carousel-status");
    const previousButton = document.querySelector("[data-game-prev]");
    const nextButton = document.querySelector("[data-game-next]");
    const emptyMessage = document.getElementById("game-empty");

    if (
        !(search instanceof HTMLInputElement)
        || !(track instanceof HTMLElement)
        || !(status instanceof HTMLElement)
        || !(previousButton instanceof HTMLButtonElement)
        || !(nextButton instanceof HTMLButtonElement)
        || !(emptyMessage instanceof HTMLElement)
    ) {
        throw new Error("La page Game requiert son champ de recherche, son carrousel et ses commandes.");
    }

    const cards = Array.from(track.querySelectorAll("[data-game-card]"));
    let visibleCards = cards;
    let activeIndex = 0;
    let programmaticScroll = false;
    let settleTimer;
    const normalizeText = (value) => value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("fr");

    const renderControls = () => {
        const total = visibleCards.length;
        if (total === 0) {
            activeIndex = 0;
            status.textContent = "00 / 00";
            previousButton.disabled = true;
            nextButton.disabled = true;
            return;
        }

        activeIndex = Math.max(0, Math.min(total - 1, activeIndex));
        status.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
        previousButton.disabled = activeIndex === 0;
        nextButton.disabled = activeIndex === total - 1;
    };

    const updateControls = () => {
        if (programmaticScroll) {
            return;
        }

        const total = visibleCards.length;
        activeIndex = total === 0 || track.clientWidth === 0
            ? 0
            : Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / track.clientWidth)));
        renderControls();
    };

    const settleProgrammaticScroll = () => {
        if (!programmaticScroll) {
            return;
        }

        const targetLeft = activeIndex * track.clientWidth;
        if (Math.abs(track.scrollLeft - targetLeft) > 1) {
            const previousScrollBehavior = track.style.scrollBehavior;
            track.style.scrollBehavior = "auto";
            track.scrollTo({ left: targetLeft, behavior: "auto" });
            track.style.scrollBehavior = previousScrollBehavior;
        }

        programmaticScroll = false;
        updateControls();
    };

    const showCard = (index) => {
        if (visibleCards.length === 0) {
            return;
        }

        const targetIndex = Math.max(0, Math.min(visibleCards.length - 1, index));
        activeIndex = targetIndex;
        programmaticScroll = true;
        renderControls();
        window.clearTimeout(settleTimer);
        track.scrollTo({
            left: targetIndex * track.clientWidth,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
        settleTimer = window.setTimeout(settleProgrammaticScroll, 1200);
    };

    const filterCards = () => {
        const query = normalizeText(search.value.trim());
        visibleCards = cards.filter((card) => {
            const searchableText = `${card.dataset.search || ""} ${card.textContent || ""}`;
            const matches = normalizeText(searchableText).includes(query);
            card.hidden = !matches;
            return matches;
        });
        emptyMessage.hidden = visibleCards.length !== 0;
        window.clearTimeout(settleTimer);
        programmaticScroll = false;
        activeIndex = 0;
        track.scrollTo({ left: 0, behavior: "auto" });
        renderControls();
    };

    previousButton.addEventListener("click", () => showCard(activeIndex - 1));
    nextButton.addEventListener("click", () => showCard(activeIndex + 1));
    search.addEventListener("input", filterCards);
    track.addEventListener("scroll", updateControls, { passive: true });

    renderControls();
})();
