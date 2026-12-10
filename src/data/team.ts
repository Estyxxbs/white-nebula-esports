export type Player = {
  pseudo: string;
  name?: string;
  role: string;
  photo: string;
  bio: string;
};

export type StaffMember = {
  name: string;
  role: string;
  tag: string;
  photo: string;
  bio: string;
};

export type Division = {
  id: string;
  name: string;
  players: Player[];
};

export type Product = {
  name: string;
  category: string;
  price: string;
  description: string;
  url: string;
  featured?: boolean;
};

export const team = {
  name: "WHITE NEBULA",
  tagline: "Beyond The Stars",
  slogan: "One team. One vision. Infinite possibilities.",
  description:
    "White Nebula Esport is a competitive organization dedicated to talent development, performance, and building a strong and united community. Welcome to White Nebula Esports official website.",
  email: "contact@whitenebula.gg",
};

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#roster", label: "Roster" },
  { href: "#matchs", label: "Matchs" },
  { href: "#staff", label: "Staff" },
  { href: "#shop", label: "Shop" },
  { href: "#socials", label: "Socials" },
  { href: "#contact", label: "Contact" },
];

export type Match = {
  id: string;
  division: string;
  opponent: string;
  tag: string;
  competition: string;
  date: string;
  time: string;
  status: "upcoming" | "win" | "loss";
  score?: string;
  format: "BO3" | "BO5";
  maps?: ("W" | "L")[];
  streamUrl: string;
};

/* ═══════════════════════════════════════════════════════════════════
   ⚔️  MATCHS — MODIFIE LES PROCHAINS MATCHS MANUELLEMENT ICI
   ─────────────────────────────────────────────────────────────────
   • date        : "AAAA-MM-JJ"   (ex : "2027-01-09")
   • time        : "HH:MM"        (heure de début, CET)
   • opponent    : nom de l'adversaire
   • tag         : 2-3 lettres de la pastille (ex : "QW")
   • competition : nom du tournoi ou de la journée
   • division    : "emea" · "emea-academy" · "talents" · "hope" ·
                   "development" · "future" · "academic"
   • format      : "BO3" ou "BO5"
   ─────────────────────────────────────────────────────────────────
   RÉSULTATS (recentResults) :
   • status : "win" (victoire) ou "loss" (défaite)
   • score  : "3 – 1"
   • maps   : ["W", "W", "L", "W"]  (W = carte gagnée, L = perdue)
   ─────────────────────────────────────────────────────────────────
   NOTE : quand la date d'un match est passée, le compte à rebours
   affiche automatiquement "Match started" au lieu de rester à zéro.
   ═══════════════════════════════════════════════════════════════════ */

export const upcomingMatches: Match[] = [
  {
    id: "m1",
    division: "emea",
    opponent: "Quantum Wolves",
    tag: "QW",
    competition: "BSC 2026 — Monthly Qualifier",
    date: "2027-01-09",
    time: "20:00",
    status: "upcoming",
    format: "BO3",
    streamUrl: "https://www.youtube.com/@leolbsfr",
  },
  {
    id: "m2",
    division: "hope",
    opponent: "Solar Flare",
    tag: "SLF",
    competition: "Hope League — Week 3",
    date: "2027-01-10",
    time: "21:00",
    status: "upcoming",
    format: "BO3",
    streamUrl: "https://www.youtube.com/@leolbsfr",
  },
  {
    id: "m3",
    division: "talents",
    opponent: "Neon District",
    tag: "NED",
    competition: "Talents Cup — Semifinal",
    date: "2027-01-16",
    time: "21:00",
    status: "upcoming",
    format: "BO5",
    streamUrl: "https://www.youtube.com/@leolbsfr",
  },
];

export const recentResults: Match[] = [
  {
    id: "r1",
    division: "emea",
    opponent: "Cosmic Owls",
    tag: "COW",
    competition: "BSC 2026 — Monthly Qualifier",
    date: "2026-11-28",
    time: "20:00",
    status: "win",
    score: "3 – 1",
    format: "BO5",
    maps: ["W", "W", "L", "W"],
    streamUrl: "https://www.youtube.com/@WNAesportbs",
  },
  {
    id: "r3",
    division: "talents",
    opponent: "Crimson Order",
    tag: "CRD",
    competition: "Talents Cup — Quarterfinal",
    date: "2026-11-22",
    time: "21:00",
    status: "loss",
    score: "1 – 2",
    format: "BO3",
    maps: ["L", "W", "L"],
    streamUrl: "https://www.youtube.com/@WNAesportbs",
  },
  {
    id: "r4",
    division: "development",
    opponent: "Frost Giants",
    tag: "FRG",
    competition: "Development Series — Regional 1",
    date: "2026-11-19",
    time: "20:30",
    status: "win",
    score: "3 – 2",
    format: "BO5",
    maps: ["W", "L", "W", "L", "W"],
    streamUrl: "https://www.youtube.com/@WNAesportbs",
  },
];

export const divisions: Division[] = [
  {
    id: "emea",
    name: "EMEA Roster",
    players: [
      {
        pseudo: "Marcito",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Jatui0p",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "PAL PIZO",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "emea-academy",
    name: "EMEA Academy",
    players: [
      {
        pseudo: "ZEPH",
        role: "Entry",
        photo: "/avatars/pp-placeholder.png",
        bio: "Academy captain and youngest member of the organization. Already outplaying veterans in scrims.",
      },
      {
        pseudo: "ARLO",
        role: "Aggro",
        photo: "/avatars/pp-placeholder.png",
        bio: "Pure mechanics and fearless engagement. A future main-roster star in the making.",
      },
      {
        pseudo: "PIXEL",
        role: "Strategist",
        photo: "/avatars/pp-placeholder.png",
        bio: "Studies every tournament replay twice. Turns theory into winning game plans.",
      },
      {
        pseudo: "DEX",
        role: "Flex",
        photo: "/avatars/pp-placeholder.png",
        bio: "Adapts to any mode, any comp, any opponent. The most complete profile of the academy.",
      },
      {
        pseudo: "RAVEN",
        role: "Support",
        photo: "/avatars/pp-placeholder.png",
        bio: "Silent but deadly. Makes her teammates better with flawless positioning and vision.",
      },
    ],
  },
  {
    id: "talents",
    name: "Talents Roster",
    players: [
      {
        pseudo: "Sey",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Lazer",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Krono",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "hope",
    name: "Hope Roster",
    players: [
      {
        pseudo: "Track",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Bodz",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Diabolo",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Halo",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "development",
    name: "Development Roster",
    players: [
      {
        pseudo: "Estyxx",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Syazyx",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Lava",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "The Ghost",
        role: "Competitive Player",
        photo: "/avatars/pp-placeholder.png",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "future",
    name: "Future Roster",
    players: [],
  },
  {
    id: "academic",
    name: "Academic Roster",
    players: [],
  },
];

export const staff: StaffMember[] = [
  {
    name: "STAFF ONE",
    role: "Team Manager",
    tag: "@staffone",
    photo: "/avatars/pp-placeholder.png",
    bio: "Keeps the team organized, plans the schedules and makes sure every player can focus on performing.",
  },
  {
    name: "STAFF TWO",
    role: "Head Coach",
    tag: "@stafftwo",
    photo: "/avatars/pp-placeholder.png",
    bio: "Builds strategies, reviews games and pushes the rosters to reach their full competitive potential.",
  },
  {
    name: "STAFF THREE",
    role: "Analyst",
    tag: "@staffthree",
    photo: "/avatars/pp-placeholder.png",
    bio: "Breaks down every opponent's playbook and turns data into actionable game plans.",
  },
  {
    name: "STAFF FOUR",
    role: "Assistant Coach",
    tag: "@stafffour",
    photo: "/avatars/pp-placeholder.png",
    bio: "Works one-on-one with players on mechanics, mental game and consistency.",
  },
  {
    name: "STAFF FIVE",
    role: "Content & Media",
    tag: "@stafffive",
    photo: "/avatars/pp-placeholder.png",
    bio: "Creates the videos, graphics and social content that tell the story of White Nebula.",
  },
  {
    name: "STAFF SIX",
    role: "Social Media Manager",
    tag: "@staffsix",
    photo: "/avatars/pp-placeholder.png",
    bio: "Keeps the community engaged across every platform, from announcements to behind-the-scenes.",
  },
  {
    name: "STAFF SEVEN",
    role: "Graphic Designer",
    tag: "@staffseven",
    photo: "/avatars/pp-placeholder.png",
    bio: "Shapes the visual identity of the Nebula — from jerseys to tournament banners.",
  },
  {
    name: "STAFF EIGHT",
    role: "Community Manager",
    tag: "@staffeight",
    photo: "/avatars/pp-placeholder.png",
    bio: "The bridge between the Nebula and its fans. Runs Discord events, giveaways and watch parties.",
  },
];

export const values = ["Passion", "Ambition", "Community"];

export const foundationDate = "2026-09-30";

export const president = {
  pseudo: "PRESIDENT",
  name: "Founder & Owner",
  role: "President & CEO",
  photo: "/avatars/president-01.svg",
  bio: "Founder and president of White Nebula Esports. His vision: develop raw talent, push performance to the highest level and build a strong, united community. Full biography coming soon.",
};

export const vicePresident = {
  pseudo: "VICE-PRESIDENT",
  name: "Co-Founder",
  role: "Vice-President",
  photo: "/avatars/vice-president-01.svg",
  bio: "Right hand of the president, driving daily operations and supporting every roster. Full biography coming soon.",
};

export const products: Product[] = [
  {
    name: "White Nebula Jersey",
    category: "Official Merchandise",
    price: "€39.99",
    description: "Represent the Nebula with our official jersey.",
    url: "#",
    featured: true,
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

export type Social = {
  name: string;
  description: string;
  url: string;
  icon: "discord" | "youtube" | "tiktok";
  accent: string;
};

export const socials: Social[] = [
  {
    name: "Discord",
    description: "Join our community. Events, tryouts and watch parties.",
    url: "https://discord.com/",
    icon: "discord",
    accent: "#5865F2",
  },
  {
    name: "YouTube",
    description: "Highlights, vlogs and full match VODs.",
    url: "https://www.youtube.com/@WNAesportbs",
    icon: "youtube",
    accent: "#FF0033",
  },
  {
    name: "TikTok",
    description: "Clips, trends and behind-the-scenes madness.",
    url: "https://www.tiktok.com/@WNAesportbs",
    icon: "tiktok",
    accent: "#25F4EE",
  },
];

export const partners = [
  { name: "Partner One", url: "#" },
  { name: "Partner Two", url: "#" },
  { name: "Partner Three", url: "#" },
];

export const marqueeWords = [
  "White Nebula",
  "One Team",
  "Ready For 2027",
  "True Level",
];
