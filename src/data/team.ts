export type Person = {
  name: string;
  role: string;
  tag: string;
  bio: string;
  socials?: { name: string; url: string }[];
};

export type Product = {
  name: string;
  category: string;
  price: string;
  description: string;
  url: string;
};

export const team = {
  name: "WHITE NEBULA",
  tagline: "Beyond The Stars",
  slogan: "One team. One vision. Infinite possibilities.",
  description:
    "WHITE NEBULA — Official website of the White Nebula esports organization. Beyond The Stars. Roster, staff, stats, shop, socials and partners.",
  email: "contact@whitenebula.gg",
};

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#roster", label: "Roster" },
  { href: "#staff", label: "Staff" },
  { href: "#stats", label: "Stats" },
  { href: "#shop", label: "Shop" },
  { href: "#socials", label: "Socials" },
  { href: "#contact", label: "Contact" },
];

export const players: Person[] = [
  {
    name: "PLAYER ONE",
    role: "Competitive Player",
    tag: "@playerone",
    bio: "A dedicated competitor driven by ambition, consistency and the desire to reach the highest level of Brawl Stars esports.",
    socials: [
      { name: "Twitter", url: "https://x.com/" },
      { name: "Instagram", url: "https://instagram.com/" },
    ],
  },
  {
    name: "PLAYER TWO",
    role: "Competitive Player",
    tag: "@playertwo",
    bio: "Focused on teamwork, strategy and performance. Always ready to represent White Nebula.",
    socials: [{ name: "Twitter", url: "https://x.com/" }],
  },
  {
    name: "PLAYER THREE",
    role: "Competitive Player",
    tag: "@playerthree",
    bio: "A passionate player with a competitive mindset, aiming to push boundaries and achieve new milestones.",
    socials: [{ name: "Instagram", url: "https://instagram.com/" }],
  },
];

export const staff: Person[] = [
  {
    name: "STAFF ONE",
    role: "Team Manager",
    tag: "@staffone",
    bio: "Keeps the team organized, plans the schedules and makes sure every player can focus on performing.",
  },
  {
    name: "STAFF TWO",
    role: "Coach",
    tag: "@stafftwo",
    bio: "Builds strategies, reviews games and pushes the roster to reach its full competitive potential.",
  },
  {
    name: "STAFF THREE",
    role: "Content & Media",
    tag: "@staffthree",
    bio: "Creates the videos, graphics and social content that tell the story of White Nebula.",
  },
];

export const heroCounters = [
  { value: "3", label: "Players" },
  { value: "3", label: "Staff" },
  { value: "1", label: "Team" },
  { value: "∞", label: "Ambition" },
];

export const values = ["Passion", "Ambition", "Community"];

export const statistics = [
  { value: "3", suffix: "", label: "Active players" },
  { value: "3", suffix: "", label: "Staff members" },
  { value: "100", suffix: "%", label: "Team spirit" },
  { value: "∞", suffix: "", label: "Ambitions" },
];

export const products: Product[] = [
  {
    name: "White Nebula Jersey",
    category: "Official Merchandise",
    price: "€39.99",
    description: "Represent the Nebula with our official jersey.",
    url: "#",
  },
  {
    name: "Nebula Hoodie",
    category: "Collection",
    price: "€59.99",
    description: "Premium comfort. Infinite ambition.",
    url: "#",
  },
  {
    name: "Team Accessories",
    category: "Accessories",
    price: "€14.99",
    description: "Complete your White Nebula collection.",
    url: "#",
  },
];

export const socials = [
  { name: "Discord", description: "Join our community.", url: "https://discord.com/" },
  { name: "Twitter / X", description: "Follow our latest news.", url: "https://x.com/" },
  { name: "Instagram", description: "Discover our universe.", url: "https://instagram.com/" },
];

export const partners = [
  { name: "Partner One", url: "#" },
  { name: "Partner Two", url: "#" },
  { name: "Partner Three", url: "#" },
];

export const marqueeWords = [
  "Beyond The Stars",
  "One Team",
  "One Vision",
  "Infinite Possibilities",
  "White Nebula",
];
