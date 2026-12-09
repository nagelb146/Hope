const textGivingNumber = "833-756-0325";

export const carePageCards = {
  "request-care": {
    eyebrow: "A listening ear",
    title: "You are not alone.",
    copy: "Let us know how we can support you. You can share as much or as little as you would like when you contact the church office.",
    photo: {
      src: "https://images.pexels.com/photos/33120492/pexels-photo-33120492.jpeg?auto=compress&cs=tinysrgb&w=1800",
      alt: "Sunlight falls across stained glass inside a church.",
    },
  },
  "become-a-member": {
    eyebrow: "Take the next step",
    title: "There is room for you here.",
    copy: "We would be happy to talk with you about joining the congregation, what membership means, and how to get connected.",
  },
  baptisms: {
    eyebrow: "Baptism at Hope",
    title: "Let’s talk about baptism.",
    copy: "Whether you are asking for yourself or your child, the church office can connect you with a pastor to discuss baptism and what comes next.",
  },
  weddings: {
    eyebrow: "Celebrate your day",
    title: "Weddings",
    copy: "Contact the church office to ask about wedding ceremonies, availability, and next steps.",
    photo: {
      src: "/images/wedding-brittany-and-ben-268.jpg",
      alt: "A wedding guest book, flowers, and a pen on a table.",
    },
    contact: {
      kicker: "Planning your day",
      title: "A day worth celebrating.",
      description:
        "For questions about wedding ceremonies, dates, or next steps, contact the church office and we will help direct your inquiry.",
    },
  },
  funerals: {
    eyebrow: "Pastoral support",
    title: "We are here in a time of loss.",
    copy: "If you are planning a funeral or memorial, or need pastoral support after a loss, please contact the church office. We will help connect you with a pastor.",
  },
};

export const waysToGive = [
  {
    theme: "blue",
    icon: "card",
    kicker: "Online giving",
    title: "Give online",
    description: "Make a secure gift through our online giving page.",
    action: {
      href: "https://secure.myvanco.com/YP3S/home",
      label: "Give online",
      external: true,
      button: true,
    },
  },
  {
    theme: "gold",
    icon: "message",
    kicker: "Text giving",
    title: "Text to give",
    description: `Text ${textGivingNumber} to get started.`,
    action: {
      href: "sms:" + textGivingNumber.replaceAll("-", ""),
      label: "Text " + textGivingNumber,
      accessibleLabel: "Start a text message to " + textGivingNumber,
      button: true,
      arrow: false,
    },
  },
];

export const communityPrograms = [
  {
    theme: "community",
    kicker: "Every Sunday morning",
    title: "Free community breakfast",
    description: "A free breakfast prepared and served by volunteers.",
  },
  {
    theme: "community",
    kicker: "Free community resource",
    title: "Hygiene store",
    description: "Free hygiene essentials for our neighbors.",
  },
  {
    theme: "community",
    kicker: "Free community resource",
    title: "Clothing store",
    description: "Free clothing for our neighbors.",
  },
];

export const beliefCards = [
  {
    title: "Love God",
    description: "Worship and spiritual growth are at the center of life together.",
  },
  {
    title: "Serve people",
    description: "We put faith into practice through care and compassionate service.",
  },
  {
    title: "Welcome everyone",
    description: "We are an affirming congregation. God’s love is for everyone.",
  },
];

