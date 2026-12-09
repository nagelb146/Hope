import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { latestServiceVideos } from "../src/data/youtube-services.js";

const routes = [
  ["/", "Find hope."],
  ["/pages/plan-your-visit.html", "Plan your visit"],
  ["/pages/about-us.html", "About Hope"],
  ["/pages/our-beliefs.html", "Our beliefs"],
  ["/pages/pastors-and-staff.html", "Pastors and staff"],
  ["/pages/ministries.html", "Ministries"],
  ["/pages/childrens-ministry.html", "Paradise Kids"],
  ["/pages/events.html", "Events"],
  ["/pages/sermons.html", "Sermons and worship"],
  ["/pages/online-giving.html", "Online giving"],
  ["/pages/prayer-requests.html", "Prayer requests"],
  ["/pages/weekly-bulletin.html", "Weekly bulletin"],
  ["/pages/contact-us.html", "Contact Hope"],
];

test("all pages render with a main landmark and a visible page heading", async ({ page }) => {
  for (const [route, heading] of routes) {
    await page.goto(route);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator("main h1")).toContainText(heading);
    await expect(page.locator(".hope-page-sun")).toHaveCount(0);
    if (route !== "/") {
      const poster = page.locator(".hope-page-hero-poster");
      await expect(poster).toBeVisible();
      await expect(poster).toHaveAttribute("alt", /\S+/);
      const imageHeight = await poster.evaluate(async (image) => {
        await image.decode();
        return image.getBoundingClientRect().height;
      });
      const maxPosterHeight =
        route !== "/pages/plan-your-visit.html"
          ? 384
          : (page.viewportSize()?.width ?? 0) <= 760
            ? 760
            : 480;
      expect(imageHeight).toBeLessThanOrEqual(maxPosterHeight);
    }
  }
});

test("subpages keep readable content width on ultrawide desktop screens", async ({ page }) => {
  await page.setViewportSize({ width: 2064, height: 1200 });
  for (const [route] of routes.slice(1)) {
    await page.goto(route);
    const contentWidth = await page
      .locator(".hope-interior > .hope-section")
      .first()
      .evaluate((section) => {
        const style = getComputedStyle(section);
        return (
          section.getBoundingClientRect().width -
          parseFloat(style.paddingLeft) -
          parseFloat(style.paddingRight)
        );
      });
    expect(contentWidth, `Collapsed subpage content on ${route}`).toBeGreaterThan(700);
  }
});

test("Plan Your Visit shows the church address and directions", async ({ page }) => {
  await page.goto("/pages/plan-your-visit.html");
  const location = page.locator(".hope-plan-location");
  await expect(location.locator(".hope-location-map")).toBeVisible();
  await expect(location.locator(".hope-location-map")).toHaveAttribute(
    "src",
    "https://maps.google.com/maps?q=312+3rd+St%2C+Elyria%2C+OH+44035&z=15&output=embed",
  );
  await expect(location.locator("address")).toContainText("312 3rd St");
  await expect(location.locator("address")).toContainText("Elyria, OH 44035");
  await expect(location.locator("h3")).toHaveCSS("color", "rgb(0, 35, 96)");
  await expect(location.locator("address")).toHaveCSS("color", "rgb(0, 35, 96)");
  await expect(location.getByRole("link", { name: "church@hopeelyria.org" })).toHaveAttribute(
    "href",
    "mailto:church@hopeelyria.org",
  );
  await expect(location).toContainText("Office hours");
  await expect(location.locator(".hope-contact-hours")).toHaveCSS("color", "rgb(0, 35, 96)");
  await expect(location).toContainText("Monday–Thursday, 8 AM–4 PM");
  await expect(location.locator(".hope-button")).toHaveCount(0);
  if ((page.viewportSize()?.width ?? 0) > 760) {
    const copyBox = await page.locator(".hope-plan-hero .hope-page-hero-inner").boundingBox();
    const locationBox = await location.boundingBox();
    expect(locationBox?.x).toBeGreaterThanOrEqual((copyBox?.x ?? 0) + (copyBox?.width ?? 0));
  }
  await expect(page.getByRole("link", { name: "Get directions" })).toHaveAttribute(
    "href",
    /google\.com\/maps/,
  );
});

test("every local navigation link resolves", async ({ page, request }) => {
  const visited = new Set();
  for (const [route] of routes) {
    await page.goto(route);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    for (const href of hrefs) {
      if (!href || href.startsWith("#")) continue;
      const pathname = href.split("#")[0];
      if (visited.has(pathname)) continue;
      visited.add(pathname);
      const response = await request.get(pathname);
      expect(response?.status(), "Broken local link: " + pathname).toBe(200);
    }
  }
});

test("Hope's selected livestream has an inline player and direct watch link", async ({ page }) => {
  const playerUrl =
    "https://www.youtube.com/embed/" +
    latestServiceVideos.traditional.videoId +
    "?playsinline=1&rel=0";
  const watchUrl = "https://www.youtube.com/watch?v=" + latestServiceVideos.traditional.videoId;
  const contemporaryPlayerUrl =
    "https://www.youtube.com/embed/" +
    latestServiceVideos.contemporary.videoId +
    "?playsinline=1&rel=0";
  const contemporaryWatchUrl =
    "https://www.youtube.com/watch?v=" + latestServiceVideos.contemporary.videoId;
  const podcastsUrl = "https://www.youtube.com/@HopeElyria/podcasts";

  await page.goto("/");
  await expect(page.locator(".hope-service-video")).toHaveCount(2);
  await expect(page.locator(".hope-service-video iframe").nth(0)).toHaveAttribute(
    "src",
    contemporaryPlayerUrl,
  );
  await expect(page.locator(".hope-service-video iframe").nth(1)).toHaveAttribute("src", playerUrl);
  await expect(page.locator(".hope-service-video").nth(0)).toContainText("9:45 AM contemporary");
  await expect(page.locator(".hope-service-video").nth(1)).toContainText("11:15 AM traditional");
  await expect(
    page
      .locator(".hope-service-video")
      .nth(0)
      .getByRole("link", { name: /Open video on YouTube/ }),
  ).toHaveAttribute("href", contemporaryWatchUrl);
  await expect(
    page
      .locator(".hope-service-video")
      .nth(1)
      .getByRole("link", { name: /Open video on YouTube/ }),
  ).toHaveAttribute("href", watchUrl);
  await expect(page.getByRole("link", { name: "Watch online" })).toHaveAttribute(
    "href",
    "#hope-youtube-latest",
  );
  await expect(page.locator(".hope-sermon-section iframe")).toHaveAttribute("src", playerUrl);
  await expect(
    page.getByRole("link", { name: "Watch this service on YouTube" }).first(),
  ).toHaveAttribute("href", watchUrl);
  await expect(page.getByRole("link", { name: "Listen to Hope podcasts" })).toHaveAttribute(
    "href",
    podcastsUrl,
  );

  await page.goto("/pages/about-us.html");
  await expect(page.locator(".hope-youtube-card iframe")).toHaveAttribute(
    "title",
    "Hope Community Church Elyria latest traditional worship service",
  );
  await expect(page.locator(".hope-youtube-card iframe")).toHaveAttribute("src", playerUrl);
  await expect(page.getByRole("link", { name: "Watch this service on YouTube" })).toHaveAttribute(
    "href",
    watchUrl,
  );

  await page.goto("/pages/sermons.html");
  await expect(page.locator(".hope-youtube-card iframe")).toBeVisible();
  await expect(page.getByRole("link", { name: "Listen to Hope podcasts" })).toHaveAttribute(
    "href",
    podcastsUrl,
  );
});

test("giving buttons use Hope's Vanco portal", async ({ page }) => {
  const vancoUrl = "https://secure.myvanco.com/YP3S/home";
  const smsUrl = "sms:8337560325";

  await page.goto("/");
  await expect(page.locator(".hope-resource-section")).toHaveCount(0);
  await expect(
    page.locator('.hope-primary-nav a[href="/pages/online-giving.html"]'),
  ).toHaveAttribute("href", "/pages/online-giving.html");
  await expect(page.getByRole("link", { name: "Weekly Bulletin" })).toHaveAttribute(
    "href",
    "/pages/weekly-bulletin.html",
  );

  await page.goto("/pages/online-giving.html");
  const givingButton = page.getByRole("link", { name: "Give Online" });
  await expect(givingButton).toHaveAttribute("href", vancoUrl);
  await expect(givingButton).toHaveCSS("color", "rgb(0, 35, 96)");
  await expect(page.locator('.hope-giving-button[href="' + smsUrl + '"]')).toHaveAttribute(
    "aria-label",
    "Text to give at 833-756-0325",
  );
  await expect(page.getByRole("link", { name: "833-756-0325", exact: true })).toHaveAttribute(
    "href",
    smsUrl,
  );
});

test("footer links stay visible when hovered", async ({ page }) => {
  await page.goto("/");
  const footerLink = page.locator(".hope-footer li a").first();
  await footerLink.hover();
  await expect(footerLink).toHaveCSS("color", "rgb(244, 189, 25)");
});

test("Hope photos and ministry marks render from local image assets", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hope-hero-backdrop")).toHaveAttribute(
    "src",
    "/images/hope-elyria-building-front.jpg",
  );
  await expect(page.locator(".hope-hero-video")).toHaveAttribute(
    "data-hls-src",
    "https://video.squarespace-cdn.com/content/v1/6a3549c075945740ee361f41/949157d6-22e2-49d0-ab09-8427d78c1ebd/playlist.m3u8",
  );
  await expect(page.locator(".hope-hero-video")).toHaveAttribute("muted", "");
  await expect(page.locator(".hope-hero-video")).toHaveAttribute("loop", "");
  await expect(page.locator(".hope-hero-video")).toHaveAttribute(
    "poster",
    "/images/hope-elyria-building-front.jpg",
  );
  const heroImageHeight = await page
    .locator(".hope-hero-video")
    .evaluate((video) => video.getBoundingClientRect().height);
  expect(heroImageHeight).toBeLessThanOrEqual(448);
  await expect(page.locator(".hope-kids-logo")).toHaveAttribute(
    "src",
    "/images/hope-paradise-kids-logo.webp",
  );
  await expect(page.locator(".hope-community-service-logo")).toHaveAttribute(
    "src",
    "/images/hope-community-service-logo.webp",
  );
  await page.goto("/pages/ministries.html");
  const gatherCard = page.getByRole("link", { name: /Gather and grow/ });
  await expect(gatherCard.locator(".hope-feature-logo")).toHaveAttribute(
    "src",
    "/images/hope-community-church-logo.png",
  );
  await page.goto("/pages/about-us.html");
  await expect(page.locator(".hope-community-gallery img")).toHaveCount(3);
  const galleryImageHeights = await page
    .locator(".hope-community-gallery img")
    .evaluateAll((images) => images.map((image) => image.getBoundingClientRect().height));
  expect(Math.max(...galleryImageHeights) - Math.min(...galleryImageHeights)).toBeLessThan(0.1);
  await expect(page.locator(".hope-page-hero-poster")).toHaveAttribute(
    "src",
    "/images/hope-worship-gathering.webp",
  );

  await page.goto("/pages/plan-your-visit.html");
  await expect(page.locator(".hope-page-hero-poster")).toHaveAttribute(
    "src",
    "/images/hope-elyria-building-front.jpg",
  );
  const pageHeroImageHeight = await page
    .locator(".hope-page-hero-poster")
    .evaluate((image) => image.getBoundingClientRect().height);
  expect(pageHeroImageHeight).toBeLessThanOrEqual(
    (page.viewportSize()?.width ?? 0) <= 760 ? 760 : 480,
  );

  await page.goto("/pages/contact-us.html");
  await expect(page.locator(".hope-location-map")).toHaveAttribute(
    "src",
    "https://maps.google.com/maps?q=312+3rd+St%2C+Elyria%2C+OH+44035&z=15&output=embed",
  );

  await page.goto("/pages/events.html");
  await expect(page.locator(".hope-event-card")).toHaveCount(3);
  await expect(page.locator(".hope-event-status")).toHaveText([
    "Past event",
    "Past event",
    "Past event",
  ]);
  await expect(page.getByRole("link", { name: "See Hope’s live events page" })).toHaveAttribute(
    "href",
    "https://hopeelyria.org/events",
  );
  const posterLayouts = await page.locator(".hope-event-image").evaluateAll((images) =>
    images.map((image) => ({
      width: image.getBoundingClientRect().width,
      height: image.getBoundingClientRect().height,
      objectFit: getComputedStyle(image).objectFit,
    })),
  );
  expect(posterLayouts.every((image) => image.objectFit === "cover")).toBe(true);
  expect(
    Math.max(...posterLayouts.map((image) => image.height)) -
      Math.min(...posterLayouts.map((image) => image.height)),
  ).toBeLessThan(0.1);
  const eventCardHeights = await page
    .locator(".hope-event-card")
    .evaluateAll((cards) => cards.map((card) => card.getBoundingClientRect().height));
  expect(Math.max(...eventCardHeights) - Math.min(...eventCardHeights)).toBeLessThan(0.1);
});

test("Hope's hero video plays inline in the right-side media frame on desktop", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "The hosted background stream is checked once on desktop.",
  );
  await page.goto("/");
  await page.waitForFunction(
    () => {
      const video = document.querySelector(".hope-hero-video");
      return video && video.readyState >= 2 && !video.paused;
    },
    null,
    { timeout: 20000 },
  );
  const initialTime = await page.locator(".hope-hero-video").evaluate((video) => video.currentTime);
  await page.waitForTimeout(1000);
  const nextTime = await page.locator(".hope-hero-video").evaluate((video) => video.currentTime);
  expect(nextTime).toBeGreaterThan(initialTime);
});

test("mobile navigation opens, follows links, and closes with Escape", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "mobile",
    "Mobile menu behavior is specific to the mobile breakpoint.",
  );
  await page.goto("/");
  const toggle = page.locator(".hope-menu-button");
  const navigation = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(navigation.getByRole("link", { name: "New Here" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("FAQ details expand with native disclosure behavior", async ({ page }) => {
  await page.goto("/pages/plan-your-visit.html");
  await page.getByText("What should I wear?", { exact: true }).click();
  await expect(page.locator(".hope-faq-list details").first().locator("p")).toBeVisible();
});

test("local preview forms confirm without sending or storing information", async ({ page }) => {
  await page.goto("/pages/prayer-requests.html");
  await page.getByLabel("Your name").fill("Preview Visitor");
  await page.getByLabel("Email address").fill("preview@example.test");
  await page.getByLabel("How can we pray with you?").fill("Preview only");
  await page.getByRole("button", { name: "Preview request" }).click();
  await expect(page.getByRole("status")).toContainText("your information was not sent or saved");
  await expect(page.getByLabel("Your name")).toHaveValue("");
});

test("all pages have no horizontal overflow or broken images and produce no browser errors", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      !message
        .text()
        .includes("Permissions policy violation: compute-pressure is not allowed in this document.")
    ) {
      errors.push(message.text());
    }
  });

  for (const [route] of routes) {
    await page.goto(route);
    await page.locator("img").evaluateAll((images) => {
      images.forEach((image) => {
        image.loading = "eager";
      });
    });
    await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow, "Horizontal overflow on " + route).toBe(false);
    const brokenImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.src),
      );
    expect(brokenImages, "Broken image on " + route).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test("WCAG accessibility scan has no automated WCAG A/AA violations", async ({ page }) => {
  for (const [route] of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .exclude(".hope-youtube-frame")
      .exclude(".hope-service-video-frame")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations, "Accessibility violations on " + route).toEqual([]);
  }
});
