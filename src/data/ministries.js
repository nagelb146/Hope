import { communityPrograms } from "./cards.js";
import { sundayServices } from "./worship.js";

export const ministryPages = {
  "childrens-ministry": {
    hero: {
      title: "Paradise Kids",
      eyebrow: "Children's ministry",
      intro: "A welcoming place for children to learn, grow, and feel at home.",
      image: "/images/paradise-kids-banner.jpg",
      imageAlt: "Children working together on a craft activity.",
      imageCredit: "Vanessa Loring",
      imageSource:
        "https://www.pexels.com/photo/group-of-multiethnic-children-making-paper-artworks-7869458/",
    },
    theme: "kids",
    audience: "For children",
    summary: "A welcoming Sunday experience for children through fifth grade.",
    image: {
      src: "/images/hope-paradise-kids-logo.webp",
      width: 270,
      height: 278,
      alt: "Hope Community Church Elyria Paradise Kids logo",
    },
    intro: {
      kicker: "A place for little hearts",
      title: "Faith grows in community.",
      paragraphs: [
        "Paradise Kids gives children from birth through fifth grade a place to explore faith while their families take part in Sunday worship.",
        "We want every child to feel welcomed, included, and loved as they grow alongside our congregation.",
      ],
    },
    programs: {
      kicker: "Join us Sunday",
      title: "Sunday service times",
      cards: sundayServices.map(({ name, time }) => ({
        theme: "kids",
        kicker: name,
        title: time,
        titleSuffix: "AM",
        description: "Paradise Kids is available during this service.",
      })),
    },
    contact: {
      title: "Visiting with kids?",
      copy: "Contact the church office for current check-in information.",
    },
  },
  "paradise-teens": {
    hero: {
      title: "Paradise Teens",
      eyebrow: "Teen ministry",
      intro:
        "A place for teenagers to build friendships, explore faith, and serve their community.",
      image: "/images/paradise-teens-banner.jpg",
      imageAlt: "Teenagers taking part in an indoor group activity.",
      imageCredit: "Caleb Oquendo",
      imageSource:
        "https://www.pexels.com/photo/teenagers-engaging-in-indoor-group-activity-34623518/",
    },
    theme: "teens",
    audience: "For teenagers",
    icon: "youth",
    intro: {
      kicker: "For teenagers",
      title: "Faith, friendship, and room to grow.",
      paragraphs: [
        "Paradise Teens gives teenagers a place to build friendships, explore faith, and take part in the life of the church.",
      ],
    },
    contact: {
      title: "Interested in Paradise Teens?",
      copy: "Contact the church office for gathering details and ways to get involved.",
    },
  },
  "community-service": {
    hero: {
      title: "Community service",
      eyebrow: "Love our neighbors",
      intro:
        "We put love into action by serving people and sharing hope in practical ways across Elyria.",
      image: "/images/community-service-banner.jpg",
      imageAlt: "A volunteer shares food at an outdoor community gathering.",
      imageCredit: "Caleb Oquendo",
      imageSource:
        "https://www.pexels.com/photo/community-food-distribution-event-outdoors-40736567/",
    },
    theme: "community",
    audience: "For our neighbors",
    summary: "Find a way to share hope in Elyria by serving our neighbors.",
    image: {
      src: "/images/hope-community-service-logo.webp",
      width: 1080,
      height: 1112,
      alt: "Hope Community Church Elyria Community Service logo",
    },
    intro: {
      kicker: "Love first",
      title: "Practical care for our neighbors.",
      paragraphs: [
        "Volunteers help provide food, hygiene essentials, and clothing for people in Elyria.",
      ],
    },
    programs: {
      kicker: "Community programs",
      title: "Care that meets everyday needs.",
      columns: 3,
      cards: communityPrograms,
    },
    contact: {
      title: "Want to help?",
      copy: "Contact the church office to ask about volunteering or program details.",
    },
  },
};

export const ministryFeatures = [
  ...Object.entries(ministryPages).map(([page, { theme, audience, summary, image, icon }]) => ({
    page,
    theme,
    kicker: audience,
    description: summary,
    image: image && { ...image, alt: "" },
    icon,
  })),
  {
    page: "events",
    theme: "blue",
    kicker: "For everyone",
    title: "Gather and grow",
    description: "Find church gatherings and community events.",
    action: { label: "See events" },
    image: {
      src: "/images/hope-community-church-logo.png",
      width: 2400,
      height: 680,
    },
  },
];

export const ministryPageContent = Object.fromEntries(
  Object.entries(ministryPages).map(([slug, { hero }]) => [slug, hero]),
);
