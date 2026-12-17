const carousel = document.querySelector(".hero-carousel");

if (carousel instanceof HTMLElement) {
    const track = carousel.querySelector(".hero-track");
    const slides = Array.from(carousel.querySelectorAll(".hero-section"));
    const previousButton = carousel.querySelector(".carousel-previous");
    const nextButton = carousel.querySelector(".carousel-next");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (
        track instanceof HTMLElement
        && slides.length > 1
        && previousButton instanceof HTMLButtonElement
        && nextButton instanceof HTMLButtonElement
    ) {
        let currentSlide = 0;
        let autoAdvance;

        const showSlide = (index) => {
            currentSlide = (index + slides.length) % slides.length;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
        };

        const stopAutoAdvance = () => {
            window.clearInterval(autoAdvance);
        };

        const startAutoAdvance = () => {
            stopAutoAdvance();
            if (!reduceMotion.matches) {
                autoAdvance = window.setInterval(() => {
                    showSlide(currentSlide + 1);
                }, 6000);
            }
        };

        previousButton.addEventListener("click", () => {
            showSlide(currentSlide - 1);
            startAutoAdvance();
        });

        nextButton.addEventListener("click", () => {
            showSlide(currentSlide + 1);
            startAutoAdvance();
        });

        carousel.addEventListener("mouseenter", stopAutoAdvance);
        carousel.addEventListener("mouseleave", startAutoAdvance);
        carousel.addEventListener("focusin", stopAutoAdvance);
        carousel.addEventListener("focusout", (event) => {
            if (!carousel.contains(event.relatedTarget)) {
                startAutoAdvance();
            }
        });

        reduceMotion.addEventListener("change", startAutoAdvance);
        startAutoAdvance();
    }
}

document.querySelectorAll('[data-bs-toggle="dialog"]').forEach((trigger) => {
    const target = trigger.getAttribute("data-bs-target");
    const dialog = target ? document.querySelector(target) : null;

    if (dialog instanceof HTMLDialogElement) {
        trigger.addEventListener("click", () => {
            dialog.showModal();
        });
    }
});

document.querySelectorAll('[data-bs-dismiss="dialog"]').forEach((button) => {
    button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        if (dialog instanceof HTMLDialogElement) {
            dialog.close();
        }
    });
});

document.querySelectorAll("dialog.dialog-fullscreen").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});
