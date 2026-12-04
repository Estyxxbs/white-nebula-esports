export type Player = {
  pseudo: string;
  name: string;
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
    division: "brawl-stars",
    opponent: "Quantum Wolves",
    tag: "QW",
    competition: "BSC 2026 — Monthly Qualifier",
    date: "2026-12-06",
    time: "20:00",
    status: "upcoming",
  },
  {
    id: "m2",
    division: "clash-royale",
    opponent: "Solar Flare",
    tag: "SLF",
    competition: "CRL Challenge — Stage 3",
    date: "2026-12-07",
    time: "21:00",
    status: "upcoming",
  },
  {
    id: "m3",
    division: "brawl-stars-academy",
    opponent: "Iron Pulse",
    tag: "IRP",
    competition: "Academy League — Week 4",
    date: "2026-12-09",
    time: "19:30",
    status: "upcoming",
  },
  {
    id: "m4",
    division: "valorant",
    opponent: "Neon District",
    tag: "NED",
    competition: "VRL Open Qualifier",
    date: "2026-12-11",
    time: "21:00",
    status: "upcoming",
  },
  {
    id: "m5",
    division: "rocket-league",
    opponent: "Apex Horizon",
    tag: "APH",
    competition: "RL Series — Regional 2",
    date: "2026-12-13",
    time: "18:30",
    status: "upcoming",
  },
];

export const recentResults: Match[] = [
  {
    id: "r1",
    division: "brawl-stars",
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
    division: "mobile-legends",
    opponent: "Storm Legion",
    tag: "STL",
    competition: "MPL Open — Group B",
    date: "2026-11-25",
    time: "21:00",
    status: "win",
    score: "2 – 0",
  },
  {
    id: "r3",
    division: "valorant",
    opponent: "Crimson Order",
    tag: "CRD",
    competition: "VRL Open Qualifier",
    date: "2026-11-22",
    time: "21:00",
    status: "loss",
    score: "1 – 2",
  },
  {
    id: "r4",
    division: "clash-royale",
    opponent: "Frost Giants",
    tag: "FRG",
    competition: "CRL Challenge — Stage 2",
    date: "2026-11-19",
    time: "20:30",
    status: "win",
    score: "3 – 2",
  },
  {
    id: "r5",
    division: "rocket-league",
    opponent: "Turbo Kings",
    tag: "TBK",
    competition: "RL Series — Regional 1",
    date: "2026-11-15",
    time: "18:30",
    status: "loss",
    score: "2 – 3",
  },
];

export const divisions: Division[] = [
  {
    id: "brawl-stars",
    name: "Brawl Stars",
    subtitle: "Main roster",
    players: [
      {
        pseudo: "SHINY",
        name: "Lucas Moreau",
        role: "Shotcaller",
        photo: "/avatars/shiny.svg",
        bio: "The voice of the team. Reads the map two plays ahead and keeps the roster calm under pressure.",
      },
      {
        pseudo: "KYRO",
        name: "Enzo Fernandez",
        role: "Aggro",
        photo: "/avatars/kyro.svg",
        bio: "First blood specialist. Plays with a confidence that forces opponents to respect every push.",
      },
      {
        pseudo: "VOLT",
        name: "Rayan Bakkali",
        role: "Flex",
        photo: "/avatars/volt.svg",
        bio: "Plays every mode at the highest level. The puzzle piece that makes every draft work.",
      },
      {
        pseudo: "JAX",
        name: "Adam Lefevre",
        role: "Carrier",
        photo: "/avatars/jax.svg",
        bio: "Ice-cold in 1v1 situations. When the game is on the line, the ball finds JAX.",
      },
      {
        pseudo: "MILO",
        name: "Théo Girard",
        role: "Support",
        photo: "/avatars/milo.svg",
        bio: "The engine of the roster. Wins the mid-game before anyone realizes it started.",
      },
    ],
  },
  {
    id: "brawl-stars-academy",
    name: "Brawl Stars",
    subtitle: "Academy roster",
    players: [
      {
        pseudo: "ZEPH",
        name: "Mallo Renard",
        role: "Entry",
        photo: "/avatars/zeph.svg",
        bio: "Academy captain and youngest member of the organization. Already outplaying veterans in scrims.",
      },
      {
        pseudo: "ARLO",
        name: "Nino Castellani",
        role: "Aggro",
        photo: "/avatars/arlo.svg",
        bio: "Pure mechanics and fearless engagement. A future main-roster star in the making.",
      },
      {
        pseudo: "PIXEL",
        name: "Cléo Vasseur",
        role: "Strategist",
        photo: "/avatars/pixel.svg",
        bio: "Studies every tournament replay twice. Turns theory into winning game plans.",
      },
      {
        pseudo: "DEX",
        name: "Ismaël Traoré",
        role: "Flex",
        photo: "/avatars/dex.svg",
        bio: "Adapts to any mode, any comp, any opponent. The most complete profile of the academy.",
      },
      {
        pseudo: "RAVEN",
        name: "Louise Marchal",
        role: "Support",
        photo: "/avatars/raven.svg",
        bio: "Silent but deadly. Makes her teammates better with flawless positioning and vision.",
      },
    ],
  },
  {
    id: "clash-royale",
    name: "Clash Royale",
    subtitle: "Ladder & competitive",
    players: [
      {
        pseudo: "TITAN",
        name: "Hugo Barbier",
        role: "Captain",
        photo: "/avatars/titan.svg",
        bio: "Top-100 ladder player. Built the division from the ground up with a championship mindset.",
      },
      {
        pseudo: "KAI",
        name: "Sacha Okada",
        role: "Duelist",
        photo: "/avatars/kai.svg",
        bio: "Bridge-spam artist. Punishes every mistake within two seconds of seeing it.",
      },
      {
        pseudo: "ORION",
        name: "Gabriel Petit",
        role: "Control",
        photo: "/avatars/orion.svg",
        bio: "The patient one. Wins games that look lost with defensive mastery and clean counters.",
      },
      {
        pseudo: "BLAZE",
        name: "Nathan Caron",
        role: "Beatdown",
        photo: "/avatars/blaze.svg",
        bio: "Heavy-push specialist. Once the big push starts rolling, there is no stopping it.",
      },
      {
        pseudo: "ECHO",
        name: "Emma Riou",
        role: "Mirror",
        photo: "/avatars/echo.svg",
        bio: "Knows every matchup by heart. Steals wins in the draft phase before the first elixir drops.",
      },
    ],
  },
  {
    id: "mobile-legends",
    name: "Mobile Legends",
    subtitle: "Main roster",
    players: [
      {
        pseudo: "RONIN",
        name: "Yanis Haddad",
        role: "Jungler",
        photo: "/avatars/ronin.svg",
        bio: "The tempo controller. Every objective on the map falls on his schedule, not the enemy's.",
      },
      {
        pseudo: "SABLE",
        name: "Karim Diallo",
        role: "Exp Laner",
        photo: "/avatars/sable.svg",
        bio: "A wall in the side lane. Wins his matchup, then shows up everywhere else.",
      },
      {
        pseudo: "GHOST",
        name: "Enola Ferrand",
        role: "Mid Laner",
        photo: "/avatars/ghost.svg",
        bio: "Rotations so clean they look scripted. The silent MVP of every series.",
      },
      {
        pseudo: "AXEL",
        name: "Maxime Voisin",
        role: "Gold Laner",
        photo: "/avatars/axel.svg",
        bio: "Teamfight Marksman. Positions like a chess grandmaster and hits every skillshot.",
      },
      {
        pseudo: "INDY",
        name: "Sarah Bonnet",
        role: "Roamer",
        photo: "/avatars/indy.svg",
        bio: "The playmaker. Sets up every pick that turns into a snowball for the roster.",
      },
    ],
  },
  {
    id: "valorant",
    name: "Valorant",
    subtitle: "Main roster",
    players: [
      {
        pseudo: "VEX",
        name: "Diego Marchetti",
        role: "Duelist",
        photo: "/avatars/vex.svg",
        bio: "Entry fragger with zero fear and perfect crosshair placement. Opens every round the right way.",
      },
      {
        pseudo: "HALO",
        name: "Antoine Mercier",
        role: "Initiator",
        photo: "/avatars/halo.svg",
        bio: "The IGL's right hand. Creates the chaos that lets the stars shine.",
      },
      {
        pseudo: "NEO",
        name: "Julien Roche",
        role: "Controller",
        photo: "/avatars/neo.svg",
        bio: "Smokes drawn like an architect. Turns every site take into a science.",
      },
      {
        pseudo: "LYNX",
        name: "Wassim Belaid",
        role: "Sentinel",
        photo: "/avatars/lynx.svg",
        bio: "The anchor. Holds sites alone and makes lurkers regret everything.",
      },
      {
        pseudo: "DRIFT",
        name: "Paulo Vitor Silva",
        role: "Flex / IGL",
        photo: "/avatars/drift.svg",
        bio: "The brain. Reads the enemy like a book and calls the rounds that win trophies.",
      },
    ],
  },
  {
    id: "rocket-league",
    name: "Rocket League",
    subtitle: "Main roster",
    players: [
      {
        pseudo: "SONIC",
        name: "Léo Marchand",
        role: "Striker",
        photo: "/avatars/sonic.svg",
        bio: "Mechanical wizard. Highlights happen every time he touches the ball.",
      },
      {
        pseudo: "TIDE",
        name: "Jules Perrin",
        role: "Midfield",
        photo: "/avatars/tide.svg",
        bio: "The connector. Links defense to attack with passes no one else sees.",
      },
      {
        pseudo: "ARCTIC",
        name: "Malo Le Goff",
        role: "Defense",
        photo: "/avatars/arctic.svg",
        bio: "Impossible to beat 1v1. The last line before the net, and rarely beaten.",
      },
      {
        pseudo: "BOOST",
        name: "Evan Charpentier",
        role: "Striker",
        photo: "/avatars/boost.svg",
        bio: "Speed incarnate. Turns transitions into goals in the blink of an eye.",
      },
      {
        pseudo: "FLUX",
        name: "Tom Sanchez",
        role: "Substitute",
        photo: "/avatars/flux.svg",
        bio: "The sixth man. Steps into any role and keeps the level at its peak.",
      },
    ],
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

export const heroCounters = [
  { value: 30, label: "Players" },
  { value: 8, label: "Staff" },
  { value: 6, label: "Rosters" },
  { value: null, label: "Ambition" },
];

export const values = ["Passion", "Ambition", "Community"];

export const statistics = [
  { value: 30, suffix: "", label: "Competitive players" },
  { value: 8, suffix: "", label: "Staff members" },
  { value: 6, suffix: "", label: "Active rosters" },
  { value: null, suffix: "", label: "Ambitions" },
];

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
