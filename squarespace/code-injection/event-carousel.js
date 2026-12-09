(() => {
  const resizeObservers = new Set();
  const resizeHandlers = new Set();

  const initializeEventCarousels = (scope = document) => {
    scope
      .querySelectorAll("[data-hope-events-carousel]")
      .forEach((carousel) => {
        if (carousel.dataset.hopeEventsReady === "true") return;
        carousel.dataset.hopeEventsReady = "true";

        const viewport = carousel.querySelector(".hope-event-grid");
        const previousButton = carousel.querySelector(
          "[data-hope-events-previous]",
        );
        const nextButton = carousel.querySelector("[data-hope-events-next]");
        if (!viewport || !previousButton || !nextButton) return;

        const updateControls = () => {
          const maxScroll = Math.max(
            0,
            viewport.scrollWidth - viewport.clientWidth,
          );
          const hasOverflow = maxScroll > 2;
          carousel.classList.toggle("is-enhanced", hasOverflow);
          previousButton.hidden = !hasOverflow;
          nextButton.hidden = !hasOverflow;
          previousButton.disabled = !hasOverflow || viewport.scrollLeft <= 2;
          nextButton.disabled =
            !hasOverflow || viewport.scrollLeft >= maxScroll - 2;
        };

        const scrollOneCard = (direction) => {
          const card = viewport.querySelector(".hope-event-card");
          const gap =
            Number.parseFloat(getComputedStyle(viewport).columnGap) || 0;
          const distance = card
            ? card.getBoundingClientRect().width + gap
            : viewport.clientWidth;
          const reducedMotion = matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          viewport.scrollBy({
            left: direction * distance,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        };

        previousButton.addEventListener("click", () => scrollOneCard(-1));
        nextButton.addEventListener("click", () => scrollOneCard(1));
        viewport.addEventListener("scroll", updateControls, { passive: true });
        viewport.addEventListener("keydown", (event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollOneCard(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollOneCard(1);
          }
        });

        if ("ResizeObserver" in window) {
          const observer = new ResizeObserver(updateControls);
          observer.observe(viewport);
          resizeObservers.add(observer);
        } else {
          window.addEventListener("resize", updateControls);
          resizeHandlers.add(updateControls);
        }
        updateControls();
      });
  };

  const destroyEventCarousels = () => {
    resizeObservers.forEach((observer) => observer.disconnect());
    resizeObservers.clear();
    resizeHandlers.forEach((handler) =>
      window.removeEventListener("resize", handler),
    );
    resizeHandlers.clear();
  };

  window.HopeEventCarousel = {
    init: initializeEventCarousels,
    destroy: destroyEventCarousels,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeEventCarousels, {
      once: true,
    });
  } else {
    initializeEventCarousels();
  }
})();
