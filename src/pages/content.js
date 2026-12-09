import { ministryPageContent } from "../data/ministries.js";

export const pageContent = {
  "plan-your-visit": {
    title: "Plan your visit",
    eyebrow: "Your first Sunday",
    intro:
      "Come as you are. We would love to welcome you, answer your questions, and help you feel at home.",
    image: "/images/hope-elyria-building-front.jpg",
    imageAlt: "The historic stone church exterior in Elyria.",
  },
  "about-us": {
    title: "About us",
    eyebrow: "A community in Elyria",
    intro:
      "We are a United Methodist community in the heart of Elyria, committed to loving God and serving people.",
    image: "/images/hope-worship-gathering.webp",
    imageAlt: "Members gathered for worship.",
  },
  "our-beliefs": {
    title: "Our beliefs",
    eyebrow: "Faith and values",
    intro:
      "We believe every person is created in the image of God and deeply loved. We are an affirming congregation where all are welcome.",
    image: "/images/hope-sanctuary.webp",
    imageAlt: "Daylight through stained glass windows.",
  },
  "pastors-and-staff": {
    title: "Pastors and staff",
    eyebrow: "The people who serve",
    intro: "Meet the people who help lead, care for, and serve our church community.",
    image: "/images/hope-community-message.webp",
    imageAlt: "A pastor shares a message with the congregation.",
  },
  ministries: {
    title: "Ministries",
    eyebrow: "Find your place",
    intro:
      "Grow in faith, build meaningful relationships, and serve our neighbors through the life of the church.",
    image: "/images/hope-worship-gathering.webp",
    imageAlt: "Members gathered for worship.",
  },
  ...ministryPageContent,
  events: {
    title: "Events",
    eyebrow: "Life together",
    intro: "Gather, learn, serve, and build community throughout the week.",
    image: "/images/hope-elyria-sanctuary-worship.jpg",
    imageAlt: "The choir and congregation gathered for worship.",
  },
  sermons: {
    title: "Watch & Listen",
    eyebrow: "Worship and podcasts",
    intro: "Watch recent Sunday services and listen to Hope podcasts in one place.",
    image: "/images/hope-community-message.webp",
    imageAlt: "A pastor shares a message with the congregation.",
  },
  "online-giving": {
    title: "Online giving",
    eyebrow: "Give with gratitude",
    intro: "Give online or by text in just a few simple steps.",
    image: "/images/hope-elyria-sanctuary-worship.jpg",
    imageAlt: "Our congregation gathered in the sanctuary.",
  },
  "prayer-requests": {
    title: "Prayer requests",
    eyebrow: "We are here with you",
    intro:
      "Share what's on your heart with our church community. The form below is a local preview and does not send your request.",
    image:
      "https://images.pexels.com/photos/8674154/pexels-photo-8674154.jpeg?auto=compress&cs=tinysrgb&w=1800",
    imageAlt: "People holding hands in prayer together.",
  },
  "request-care": {
    title: "Request care",
    eyebrow: "Here for one another",
    intro:
      "If you or someone close to you is going through a difficult season, reach out. We would be glad to listen and help connect you with the right person.",
    image: "/images/hope-sanctuary.webp",
    imageAlt: "Daylight through stained glass in the Hope sanctuary.",
  },
  "become-a-member": {
    title: "Become a member",
    eyebrow: "Find your church home",
    intro:
      "Interested in becoming part of Hope Community Church? Contact us to talk about membership and the next steps.",
    image:
      "https://images.pexels.com/photos/39008709/pexels-photo-39008709.jpeg?auto=compress&cs=tinysrgb&w=1800",
    imageAlt: "People gathered for a church service, seen from behind.",
  },
  baptisms: {
    title: "Baptisms",
    eyebrow: "A meaningful next step",
    intro:
      "If you are considering baptism for yourself or your child, we would be glad to talk with you about it.",
    image:
      "https://images.pexels.com/photos/38999/the-dew-the-priest-christening-38999.jpeg?auto=compress&cs=tinysrgb&w=1800",
    imageAlt: "Water is poured over a baby’s head during a baptism ceremony.",
  },
  weddings: {
    title: "Weddings",
    eyebrow: "Celebrate your day",
    intro:
      "Contact the church office to ask about wedding ceremonies, availability, and next steps.",
    image: "/images/wedding-brittany-and-ben.jpg",
    imageAlt: "Wedding rings resting among white flowers.",
  },
  funerals: {
    title: "Funerals and memorials",
    eyebrow: "Support in a time of loss",
    intro:
      "When someone dies, you do not have to navigate the next steps alone. Contact the church office to connect with a pastor.",
    image:
      "https://images.pexels.com/photos/19616360/pexels-photo-19616360.jpeg?auto=compress&cs=tinysrgb&w=1800",
    imageAlt: "A person lights a candle inside a church.",
  },
  "weekly-bulletin": {
    title: "Weekly bulletin",
    eyebrow: "This week",
    intro:
      "Find service notes, church news, and ways to take part in the life of the congregation.",
    image: "/images/hope-elyria-building-front.jpg",
    imageAlt: "The historic stone church exterior in Elyria.",
  },
  "contact-us": {
    title: "Contact us",
    eyebrow: "We would love to hear from you",
    intro: "Reach the church office with questions or connect with the ministry team.",
    image: "/images/hope-church-building.webp",
    imageAlt: "The church entrance in Elyria.",
  },
};

export const allPages = [
  { slug: "plan-your-visit", label: "Plan Your Visit", href: "/pages/plan-your-visit.html" },
  { slug: "about-us", label: "About Us", href: "/pages/about-us.html" },
  { slug: "our-beliefs", label: "Our Beliefs", href: "/pages/our-beliefs.html" },
  { slug: "pastors-and-staff", label: "Pastors and Staff", href: "/pages/pastors-and-staff.html" },
  { slug: "ministries", label: "Ministries", href: "/pages/ministries.html" },
  {
    slug: "community-service",
    label: "Community Service",
    href: "/pages/community-service.html",
  },
  {
    slug: "childrens-ministry",
    label: "Children's Ministry",
    href: "/pages/childrens-ministry.html",
  },
  {
    slug: "paradise-teens",
    label: "Paradise Teens",
    href: "/pages/paradise-teens.html",
  },
  { slug: "events", label: "Events", href: "/pages/events.html" },
  { slug: "sermons", label: "Watch & Listen", href: "/pages/sermons.html" },
  { slug: "online-giving", label: "Online Giving", href: "/pages/online-giving.html" },
  { slug: "prayer-requests", label: "Prayer Requests", href: "/pages/prayer-requests.html" },
  { slug: "request-care", label: "Request Care", href: "/pages/request-care.html" },
  { slug: "become-a-member", label: "Become a Member", href: "/pages/become-a-member.html" },
  { slug: "baptisms", label: "Baptisms", href: "/pages/baptisms.html" },
  { slug: "weddings", label: "Weddings", href: "/pages/weddings.html" },
  { slug: "funerals", label: "Funerals", href: "/pages/funerals.html" },
  { slug: "weekly-bulletin", label: "Weekly Bulletin", href: "/pages/weekly-bulletin.html" },
  { slug: "contact-us", label: "Contact Us", href: "/pages/contact-us.html" },
];
