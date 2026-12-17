const filterForm = document.querySelector("#series-filters");
const searchInput = document.querySelector("#series-search");
const periodSelect = document.querySelector("#series-period");
const formatSelect = document.querySelector("#series-format");
const resetButton = document.querySelector("#series-reset");
const countOutput = document.querySelector("#series-count");
const emptyMessage = document.querySelector("#series-empty");
const cards = Array.from(document.querySelectorAll(".series-card"));

if (
    filterForm instanceof HTMLFormElement
    && searchInput instanceof HTMLInputElement
    && periodSelect instanceof HTMLSelectElement
    && formatSelect instanceof HTMLSelectElement
    && resetButton instanceof HTMLButtonElement
    && countOutput instanceof HTMLElement
    && emptyMessage instanceof HTMLElement
    && cards.length > 0
) {
    const matchesPeriod = (year, period) => {
        if (period === "before-2000") return year < 2000;
        if (period === "2000s") return year >= 2000 && year < 2010;
        if (period === "2010s") return year >= 2010 && year < 2020;
        if (period === "2020s") return year >= 2020;
        return true;
    };

    const updateResults = () => {
        const query = searchInput.value.trim().toLocaleLowerCase("fr");
        const period = periodSelect.value;
        const format = formatSelect.value;
        let visibleCount = 0;

        cards.forEach((card) => {
            const year = Number(card.dataset.year);
            const formats = (card.dataset.format || "").split(/\s+/);
            const matchesSearch = card.textContent.toLocaleLowerCase("fr").includes(query);
            const isVisible = matchesSearch
                && matchesPeriod(year, period)
                && (format === "all" || formats.includes(format));

            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        countOutput.textContent = `${visibleCount} ${visibleCount === 1 ? "série" : "séries"}`;
        emptyMessage.hidden = visibleCount > 0;
    };

    searchInput.addEventListener("input", updateResults);
    filterForm.addEventListener("submit", (event) => {
        event.preventDefault();
    });
    periodSelect.addEventListener("change", updateResults);
    formatSelect.addEventListener("change", updateResults);
    resetButton.addEventListener("click", () => {
        searchInput.value = "";
        periodSelect.value = "all";
        formatSelect.value = "all";
        updateResults();
    });
}
