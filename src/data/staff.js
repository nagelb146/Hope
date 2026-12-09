// Add one object per confirmed staff member. The image and contact fields are
// optional; cards use a portrait icon when no photo is available.
const placeholderStaff = Array.from({ length: 8 }, () => ({
  name: "Profile coming soon",
  title: "Hope Community Church team",
  bio: "A new team introduction is coming soon.",
  placeholder: true,
}));

export const churchStaff = [
  {
    name: "Karson Collins",
    title: "Lead Pastor",
    bio: "Karson serves as Lead Pastor at Hope Community Church Elyria.",
    email: "",
    phone: "(440) 316-9216",
  },
  {
    name: "Isaac Sturgill",
    title: "Creative Arts Director",
    bio: "Isaac manages the Sunday tech teams and leads creative arts at Hope.",
    email: "",
    image: "/images/isaac-sturgill.png",
    imageAlt: "Isaac Sturgill, Creative Arts Director.",
  },
  ...placeholderStaff,
];
