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
  subtitle: string;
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
    "WHITE NEBULA — Official website of the White Nebula esports organization. Beyond The Stars. Rosters, staff, stats, shop, socials and partners.",
  email: "contact@whitenebula.gg",
};

export const nav = [
  { href: "/#home", label: "Home" },
  { href: "/#roster", label: "Roster" },
  { href: "/#matchs", label: "Matchs" },
  { href: "/#staff", label: "Staff" },
  { href: "/#shop", label: "Shop" },
  { href: "/#socials", label: "Socials" },
  { href: "/#contact", label: "Contact" },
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
};

export const upcomingMatches: Match[] = [
  {
    id: "m1",
    division: "emea",
    opponent: "Quantum Wolves",
    tag: "QW",
    competition: "BSC 2026 — Monthly Qualifier",
    date: "2026-12-06",
    time: "20:00",
    status: "upcoming",
  },
  {
    id: "m2",
    division: "hope",
    opponent: "Solar Flare",
    tag: "SLF",
    competition: "Hope League — Week 3",
    date: "2026-12-07",
    time: "21:00",
    status: "upcoming",
  },
  {
    id: "m3",
    division: "emea-academy",
    opponent: "Iron Pulse",
    tag: "IRP",
    competition: "Academy League — Week 4",
    date: "2026-12-09",
    time: "19:30",
    status: "upcoming",
  },
  {
    id: "m4",
    division: "talents",
    opponent: "Neon District",
    tag: "NED",
    competition: "Talents Cup — Semifinal",
    date: "2026-12-11",
    time: "21:00",
    status: "upcoming",
  },
  {
    id: "m5",
    division: "development",
    opponent: "Apex Horizon",
    tag: "APH",
    competition: "Development Series — Regional 2",
    date: "2026-12-13",
    time: "18:30",
    status: "upcoming",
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
  },
  {
    id: "r2",
    division: "hope",
    opponent: "Storm Legion",
    tag: "STL",
    competition: "Hope League — Week 2",
    date: "2026-11-25",
    time: "21:00",
    status: "win",
    score: "2 – 0",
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
  },
  {
    id: "r5",
    division: "emea-academy",
    opponent: "Turbo Kings",
    tag: "TBK",
    competition: "Academy League — Week 2",
    date: "2026-11-15",
    time: "18:30",
    status: "loss",
    score: "2 – 3",
  },
];

export const divisions: Division[] = [
  {
    id: "emea",
    name: "EMEA Roster",
    subtitle: "Main roster",
    players: [
      {
        pseudo: "Marcito",
        role: "Competitive Player",
        photo: "/avatars/marcito.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Jatui0p",
        role: "Competitive Player",
        photo: "/avatars/jatui0p.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "PAL PIZO",
        role: "Competitive Player",
        photo: "/avatars/pal-pizo.svg",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "emea-academy",
    name: "EMEA Academy",
    subtitle: "Academy roster",
    players: [
      {
        pseudo: "ZEPH",
        role: "Entry",
        photo: "/avatars/zeph.svg",
        bio: "Academy captain and youngest member of the organization. Already outplaying veterans in scrims.",
      },
      {
        pseudo: "ARLO",
        role: "Aggro",
        photo: "/avatars/arlo.svg",
        bio: "Pure mechanics and fearless engagement. A future main-roster star in the making.",
      },
      {
        pseudo: "PIXEL",
        role: "Strategist",
        photo: "/avatars/pixel.svg",
        bio: "Studies every tournament replay twice. Turns theory into winning game plans.",
      },
      {
        pseudo: "DEX",
        role: "Flex",
        photo: "/avatars/dex.svg",
        bio: "Adapts to any mode, any comp, any opponent. The most complete profile of the academy.",
      },
      {
        pseudo: "RAVEN",
        role: "Support",
        photo: "/avatars/raven.svg",
        bio: "Silent but deadly. Makes her teammates better with flawless positioning and vision.",
      },
    ],
  },
  {
    id: "talents",
    name: "Talents Roster",
    subtitle: "Talent pathway",
    players: [
      {
        pseudo: "Sey",
        role: "Competitive Player",
        photo: "/avatars/sey.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Lazer",
        role: "Competitive Player",
        photo: "/avatars/lazer.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Krono",
        role: "Competitive Player",
        photo: "/avatars/krono.svg",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "hope",
    name: "Hope Roster",
    subtitle: "Hope squad",
    players: [
      {
        pseudo: "Track",
        role: "Competitive Player",
        photo: "/avatars/track.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Bodz",
        role: "Competitive Player",
        photo: "/avatars/bodz.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Diabolo",
        role: "Competitive Player",
        photo: "/avatars/diabolo.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Halo",
        role: "Competitive Player",
        photo: "/avatars/halo.svg",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "development",
    name: "Development Roster",
    subtitle: "Development squad",
    players: [
      {
        pseudo: "Estyxx",
        role: "Competitive Player",
        photo: "/avatars/estyxx.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Syazyx",
        role: "Competitive Player",
        photo: "/avatars/syazyx.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "Lava",
        role: "Competitive Player",
        photo: "/avatars/lava.svg",
        bio: "Profile coming soon.",
      },
      {
        pseudo: "The Ghost",
        role: "Competitive Player",
        photo: "/avatars/the-ghost.svg",
        bio: "Profile coming soon.",
      },
    ],
  },
  {
    id: "academic",
    name: "Academic Roster",
    subtitle: "Coming soon",
    players: [],
  },
];

export const staff: StaffMember[] = [
  {
    name: "STAFF ONE",
    role: "Team Manager",
    tag: "@staffone",
    photo: "/avatars/staff-01.svg",
    bio: "Keeps the team organized, plans the schedules and makes sure every player can focus on performing.",
  },
  {
    name: "STAFF TWO",
    role: "Head Coach",
    tag: "@stafftwo",
    photo: "/avatars/staff-02.svg",
    bio: "Builds strategies, reviews games and pushes the rosters to reach their full competitive potential.",
  },
  {
    name: "STAFF THREE",
    role: "Analyst",
    tag: "@staffthree",
    photo: "/avatars/staff-03.svg",
    bio: "Breaks down every opponent's playbook and turns data into actionable game plans.",
  },
  {
    name: "STAFF FOUR",
    role: "Assistant Coach",
    tag: "@stafffour",
    photo: "/avatars/staff-04.svg",
    bio: "Works one-on-one with players on mechanics, mental game and consistency.",
  },
  {
    name: "STAFF FIVE",
    role: "Content & Media",
    tag: "@stafffive",
    photo: "/avatars/staff-05.svg",
    bio: "Creates the videos, graphics and social content that tell the story of White Nebula.",
  },
  {
    name: "STAFF SIX",
    role: "Social Media Manager",
    tag: "@staffsix",
    photo: "/avatars/staff-06.svg",
    bio: "Keeps the community engaged across every platform, from announcements to behind-the-scenes.",
  },
  {
    name: "STAFF SEVEN",
    role: "Graphic Designer",
    tag: "@staffseven",
    photo: "/avatars/staff-07.svg",
    bio: "Shapes the visual identity of the Nebula — from jerseys to tournament banners.",
  },
  {
    name: "STAFF EIGHT",
    role: "Community Manager",
    tag: "@staffeight",
    photo: "/avatars/staff-08.svg",
    bio: "The bridge between the Nebula and its fans. Runs Discord events, giveaways and watch parties.",
  },
];

export const values = ["Passion", "Ambition", "Community"];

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
    url: "https://youtube.com/",
    icon: "youtube",
    accent: "#FF0033",
  },
  {
    name: "TikTok",
    description: "Clips, trends and behind-the-scenes madness.",
    url: "https://tiktok.com/",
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
  "Beyond The Stars",
  "One Team",
  "One Vision",
  "Infinite Possibilities",
  "White Nebula",
];
