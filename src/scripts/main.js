import "../styles/shared.css";
import "../styles/global.css";
import "../styles/pages.css";
import "../styles/components/announcement.css";
import "../styles/components/header.css";
import "../styles/components/care.css";
import "../styles/components/hero.css";
import "../styles/components/services.css";
import "../styles/components/event-carousel.css";
import "../styles/components/event-detail.css";
import "../styles/components/youtube-streams.css";
import "../styles/components/podcast-platforms.css";
import "../styles/components/photo-gallery.css";
import "../styles/components/umc-heritage.css";
import "../styles/components/ministries.css";
import "../styles/components/staff.css";
import "../styles/components/cards.css";
import "../styles/components/resources.css";
import "../styles/components/location.css";
import "../styles/components/faq.css";
import "../styles/components/form.css";
import "../styles/components/footer.css";
import "./header-injection.js";
import "./hero-background-video.js";

import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { SiteMarkup } from "../components/react-components.jsx";
import { renderSite } from "../components/site.js";
import { prefixRootUrls, stripSiteBase } from "../components/html.js";
import { getEventBySlug } from "../data/events.js";
import { allPages, pageContent } from "../pages/content.js";

const root = document.querySelector("#app");
const reactRoot = root ? createRoot(root) : null;
const homeDescription =
  "Hope Community Church in Elyria, Ohio. Find service times, plan a visit, and connect with the community.";
let announcementDismissed = false;
let renderedRoute;

const routeKey = (url) => url.pathname + url.search;

function pageFromPath(pathname) {
  pathname = stripSiteBase(pathname);
  if (pathname === "/" || pathname === "/index.html") return "home";
  const match = pathname.match(/^\/pages\/([a-z0-9-]+)\.html$/i);
  if (!match) return null;
  const slug = match[1];
  if (slug === "event-detail" || allPages.some((page) => page.slug === slug)) return slug;
  return null;
}

function renderRoute(url, { scrollToTop = true, focusMain = false } = {}) {
  if (!root || !reactRoot) return false;
  const page = pageFromPath(url.pathname);
  if (!page) return false;

  const eventSlug = url.searchParams.get("event");
  const event = page === "event-detail" ? getEventBySlug(eventSlug) : null;
  flushSync(() => {
    reactRoot.render(
      createElement(SiteMarkup, { html: prefixRootUrls(renderSite(page, { eventSlug })) }),
    );
  });
  renderedRoute = routeKey(url);
  if (announcementDismissed) root.querySelector(".hope-announcement")?.remove();
  document.body.dataset.page = page;
  const year = root.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
  document.title = event
    ? event.title + " | Hope Community Church"
    : page === "home"
      ? "Hope Community Church | Elyria, Ohio"
      : (pageContent[page]?.title || "Hope Community Church") + " | Hope Community Church Elyria";

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute(
      "content",
      event?.description ||
        (page === "home" ? homeDescription : pageContent[page]?.intro || homeDescription),
    );
  }

  if (root.querySelector("swiper-container") && !customElements.get("swiper-container")) {
    import("swiper/element/bundle")
      .then(({ register }) => register())
      .catch((error) => console.error("Could not load the event carousel.", error));
  }
  window.HopeHeroBackgroundVideo?.init(root);

  const anchor = url.hash && document.getElementById(url.hash.slice(1));
  if (focusMain || anchor) {
    const focusTarget = anchor || root.querySelector("#main-content");
    focusTarget?.setAttribute("tabindex", "-1");
    focusTarget?.focus({ preventScroll: true });
  }
  if (anchor) anchor.scrollIntoView({ behavior: "instant" });
  else if (scrollToTop) window.scrollTo({ top: 0, behavior: "instant" });
  return true;
}

if (root) {
  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  if (window.history.state === null) {
    window.history.replaceState({ scrollY: window.scrollY }, "", window.location.href);
  }
  renderRoute(new URL(window.location.href), { scrollToTop: false });
}

const loadingMask = document.querySelector("#hope-loading-mask");
if (loadingMask && renderedRoute) {
  const minimumLoadingMs = 600;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const remainingMs = reducedMotion ? 0 : Math.max(0, minimumLoadingMs - performance.now());

  function hideLoadingMask() {
    loadingMask.classList.add("is-hiding");
    loadingMask.setAttribute("aria-hidden", "true");
    Promise.allSettled(loadingMask.getAnimations().map((animation) => animation.finished)).then(() =>
      loadingMask.remove(),
    );
  }

  if (remainingMs > 0) window.setTimeout(hideLoadingMask, remainingMs);
  else hideLoadingMask();
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const closeButton = target?.closest(".hope-announcement-close");
  if (closeButton) {
    announcementDismissed = true;
    closeButton.closest(".hope-announcement")?.remove();
  }
});

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const link = target?.closest("a[href]");
  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    link.hasAttribute("download") ||
    (link.target && link.target !== "_self")
  ) {
    return;
  }

  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return;
  if (
    url.hash &&
    url.pathname === window.location.pathname &&
    url.search === window.location.search
  ) {
    return;
  }
  const destination = pageFromPath(url.pathname);
  if (!destination) return;
  if (url.pathname === window.location.pathname && url.search === window.location.search) {
    event.preventDefault();
    return;
  }

  event.preventDefault();
  window.history.replaceState(
    { ...(window.history.state || {}), scrollY: window.scrollY },
    "",
    window.location.href,
  );
  window.history.pushState({ scrollY: 0 }, "", url.href);
  renderRoute(url, { scrollToTop: true, focusMain: true });
});

window.addEventListener("popstate", (event) => {
  const url = new URL(window.location.href);
  if (routeKey(url) === renderedRoute) return;
  if (!renderRoute(url, { scrollToTop: false, focusMain: true })) {
    window.location.reload();
    return;
  }
  if (!url.hash) {
    const scrollY = Number.isFinite(event.state?.scrollY) ? event.state.scrollY : 0;
    window.scrollTo({ top: scrollY, behavior: "instant" });
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target instanceof Element ? event.target.closest("[data-demo-form]") : null;
  if (!form) return;
  event.preventDefault();
  const status = form.querySelector(".hope-form-status");
  if (status) status.textContent = "Preview only: your information was not sent or saved.";
  form.reset();
});
