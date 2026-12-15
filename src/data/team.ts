export type Player = {
  pseudo: string;
  name?: string;
  role: string;
  photo: string;
  bio: string;
  bioFr?: string;
};

export type StaffMember = {
  name: string;
  role: string;
  tag: string;
  photo: string;
  bio: string;
  bioFr?: string;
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
  email: "contact.whitenebula.esports@gmail.com",
  // Web3Forms (https://web3forms.com) — colle ta clé d'accès ici pour un envoi direct des mails.
  // Tant que la clé est vide, le formulaire ouvre l'application mail pré-remplie (mailto).
  web3formsKey: "",
  // Widget Discord : colle l'ID de ton serveur (Paramètres serveur > Widget > activer).
  // Tant que l'ID est vide, le widget n'apparaît pas.
  discordServerId: "",
  // Compteur de visites GoatCounter (https://www.goatcounter.com, gratuit sans cookies).
  // Crée un compte, note le sous-domaine (ex: "wna" pour wna.goatcounter.com) et colle-le ici.
  goatcounterCode: "",
  // AUDIO DE L'INTRO : colle ici le chemin de ton fichier audio (ex: "intro/wna-intro.mp3")
  // apres l'avoir depose dans le dossier public/ (public/intro/wna-intro.mp3).
  // Tant que c'est vide, l'intro reste silencieuse.
  introAudioUrl: "",
  // PHOTO DE JOUEURS POUR L'INTRO : chemin vers une image dans public/ (ex: "intro/players.jpg").
  // Tant que c'est vide, l'intro affiche uniquement le logo + la nebuleuse.
  introImage: "",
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
    bioFr: "Profil bientôt disponible.",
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
    bioFr: "Capitaine de l'Academy et plus jeune membre de l'organisation. Déjà au niveau des vétérans en scrims.",
      },
      {
        pseudo: "ARLO",
        role: "Aggro",
        photo: "/avatars/pp-placeholder.png",
        bio: "Pure mechanics and fearless engagement. A future main-roster star in the making.",
    bioFr: "Mécaniques pures et engagements sans peur. Une future star du roster principal en devenir.",
      },
      {
        pseudo: "PIXEL",
        role: "Strategist",
        photo: "/avatars/pp-placeholder.png",
        bio: "Studies every tournament replay twice. Turns theory into winning game plans.",
    bioFr: "Étudie chaque replay de tournoi deux fois. Transforme la théorie en plans de jeu gagnants.",
      },
      {
        pseudo: "DEX",
        role: "Flex",
        photo: "/avatars/pp-placeholder.png",
        bio: "Adapts to any mode, any comp, any opponent. The most complete profile of the academy.",
    bioFr: "S'adapte à tous les modes, toutes les comps, tous les adversaires. Le profil le plus complet de l'académie.",
      },
      {
        pseudo: "RAVEN",
        role: "Support",
        photo: "/avatars/pp-placeholder.png",
        bio: "Silent but deadly. Makes her teammates better with flawless positioning and vision.",
    bioFr: "Silencieuse mais redoutable. Rend ses coéquipiers meilleurs grâce à un placement et une vision irréprochables.",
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
    bioFr: "Garde l'équipe organisée, planifie les emplois du temps et s'assure que chaque joueur peut se concentrer sur la performance.",
  },
  {
    name: "STAFF TWO",
    role: "Head Coach",
    tag: "@stafftwo",
    photo: "/avatars/pp-placeholder.png",
    bio: "Builds strategies, reviews games and pushes the rosters to reach their full competitive potential.",
    bioFr: "Construit les stratégies, analyse les games et pousse les rosters à atteindre leur plein potentiel compétitif.",
  },
  {
    name: "STAFF THREE",
    role: "Analyst",
    tag: "@staffthree",
    photo: "/avatars/pp-placeholder.png",
    bio: "Breaks down every opponent's playbook and turns data into actionable game plans.",
    bioFr: "Décortique le playbook de chaque adversaire et transforme les données en plans de jeu concrets.",
  },
  {
    name: "STAFF FOUR",
    role: "Assistant Coach",
    tag: "@stafffour",
    photo: "/avatars/pp-placeholder.png",
    bio: "Works one-on-one with players on mechanics, mental game and consistency.",
    bioFr: "Travaille en tête-à-tête avec les joueurs sur les mécaniques, le mental et la régularité.",
  },
  {
    name: "STAFF FIVE",
    role: "Content & Media",
    tag: "@stafffive",
    photo: "/avatars/pp-placeholder.png",
    bio: "Creates the videos, graphics and social content that tell the story of White Nebula.",
    bioFr: "Crée les vidéos, les visuels et le contenu social qui racontent l'histoire de White Nebula.",
  },
  {
    name: "STAFF SIX",
    role: "Social Media Manager",
    tag: "@staffsix",
    photo: "/avatars/pp-placeholder.png",
    bio: "Keeps the community engaged across every platform, from announcements to behind-the-scenes.",
    bioFr: "Fait vivre la communauté sur toutes les plateformes, des annonces aux coulisses.",
  },
  {
    name: "STAFF SEVEN",
    role: "Graphic Designer",
    tag: "@staffseven",
    photo: "/avatars/pp-placeholder.png",
    bio: "Shapes the visual identity of the Nebula — from jerseys to tournament banners.",
    bioFr: "Façonne l'identité visuelle de la Nebula — des maillots aux bannières de tournois.",
  },
  {
    name: "STAFF EIGHT",
    role: "Community Manager",
    tag: "@staffeight",
    photo: "/avatars/pp-placeholder.png",
    bio: "The bridge between the Nebula and its fans. Runs Discord events, giveaways and watch parties.",
    bioFr: "Le pont entre la Nebula et ses fans. Anime les événements Discord, giveaways et watch parties.",
  },
];

export const values = [
  { en: "Passion", fr: "Passion" },
  { en: "Ambition", fr: "Ambition" },
  { en: "Community", fr: "Communauté" },
];

export type Achievement = { year: string; title: string; description: string; titleFr?: string; descriptionFr?: string };

export const achievements: Achievement[] = [
  {
    year: "2026",
    title: "Organization founded",
    titleFr: "Création de l'organisation",
    description:
      "White Nebula Esports is born with one ambition: reach the highest level of Brawl Stars competition.",
    descriptionFr:
      "White Nebula Esports naît avec un seul objectif : atteindre le plus haut niveau de la compétition Brawl Stars.",
  },
  {
    year: "2026",
    title: "First EMEA roster",
    titleFr: "Premier roster EMEA",
    description:
      "Marcito, Jatui0p and PAL PIZO become the first competitive line-up under the WNA flag.",
    descriptionFr:
      "Marcito, Jatui0p et PAL PIZO deviennent la première line-up compétitive sous le drapeau WNA.",
  },
  {
    year: "2026",
    title: "6 rosters & growing",
    titleFr: "6 rosters et ça continue",
    description:
      "The organization expands with Talents, Hope, Development and Academy divisions to grow every talent.",
    descriptionFr:
      "L'organisation s'agrandit avec les divisions Talents, Hope, Development et Academy pour faire grandir chaque talent.",
  },
  {
    year: "2027",
    title: "Goal — MQ Final",
    titleFr: "Objectif — Finale MQ",
    description:
      "The CEO objective: qualify for the Monthly Finals 2027. The road starts here.",
    descriptionFr:
      "L'objectif du CEO : se qualifier pour la Monthly Finals 2027. La route commence ici.",
  },
];

export type MediaItem = { title: string; tag: string; gradient: string; photo?: string };

export const gallery: MediaItem[] = [
  { title: "Roster reveal", tag: "Announcement", gradient: "from-[#141d3a] via-[#0d1226] to-void" },
  { title: "Tournament day", tag: "Competition", gradient: "from-[#101a38] via-[#0b1024] to-void" },
  { title: "Scrims night", tag: "Practice", gradient: "from-[#1a1638] via-[#0d0f26] to-void" },
  { title: "Behind the scenes", tag: "Lifestyle", gradient: "from-[#0f1d33] via-[#0b1220] to-void" },
  { title: "Community event", tag: "Community", gradient: "from-[#181d3f] via-[#0c1024] to-void" },
  { title: "Watch party", tag: "Streaming", gradient: "from-[#131c3c] via-[#0c1226] to-void" },
];

export type FaqItem = { question: string; answer: string; questionFr?: string; answerFr?: string };

export const faq: FaqItem[] = [
  {
    question: "How can I join White Nebula?",
    questionFr: "Comment rejoindre White Nebula ?",
    answer:
      "Tryouts open regularly for every division. Apply through our tryouts page or on Discord with your pseudo, main brawlers, trophies and availability.",
    answerFr:
      "Des essais sont ouverts régulièrement pour chaque division. Postule via notre page essais ou sur Discord avec ton pseudo, tes brawlers principaux, tes trophées et tes disponibilités.",
  },
  {
    question: "Is there a minimum age?",
    questionFr: "Y a-t-il un âge minimum ?",
    answer:
      "We accept players from 14 years old. Younger talents with an exceptional level can be reviewed case by case.",
    answerFr:
      "Nous acceptons les joueurs à partir de 14 ans. Les jeunes talents de niveau exceptionnel peuvent être étudiés au cas par cas.",
  },
  {
    question: "Which platform do you play on?",
    questionFr: "Sur quelle plateforme jouez-vous ?",
    answer:
      "We compete on mobile (Brawl Stars). A stable connection and a second device are recommended for official matches.",
    answerFr:
      "Nous jouons sur mobile (Brawl Stars). Une connexion stable et un second appareil sont recommandés pour les matchs officiels.",
  },
  {
    question: "How much time do I need?",
    questionFr: "Combien de temps faut-il ?",
    answer:
      "Minimum 10 hours per week including scrims, ranked and tournament blocks. Consistency matters more than volume.",
    answerFr:
      "Minimum 10 heures par semaine incluant scrims, classé et blocs tournois. La régularité compte plus que le volume.",
  },
  {
    question: "Can I join the staff?",
    questionFr: "Puis-je rejoindre le staff ?",
    answer:
      "Yes — coaches, analysts, video editors and community managers are welcome. Send us a message with your experience.",
    answerFr:
      "Oui — coachs, analystes, monteurs vidéo et community managers sont les bienvenus. Envoie-nous un message avec ton expérience.",
  },
];

export const foundationDate = "2026-09-30";

export const president = {
  pseudo: "PRESIDENT",
  name: "Founder & Owner",
  role: "President & CEO",
  photo: "/avatars/president-01.svg",
  bio: "Founder and president of White Nebula Esports. His vision: develop raw talent, push performance to the highest level and build a strong, united community. Full biography coming soon.",
    bioFr: "Fondateur et président de White Nebula Esports. Sa vision : développer les talents bruts, pousser la performance au plus haut niveau et construire une communauté forte et unie. Biographie complète bientôt disponible.",
};

export const vicePresident = {
  pseudo: "VICE-PRESIDENT",
  name: "Co-Founder",
  role: "Vice-President",
  photo: "/avatars/vice-president-01.svg",
  bio: "Right hand of the president, driving daily operations and supporting every roster. Full biography coming soon.",
    bioFr: "Bras droit du président, pilote les opérations quotidiennes et soutient chaque roster. Biographie complète bientôt disponible.",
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

export type SponsorTier = {
  name: string;
  price: string;
  period: string;
  periodFr: string;
  featured?: boolean;
  badge?: string;
  badgeFr?: string;
  perks: { en: string; fr: string }[];
};

export const sponsorTiers: SponsorTier[] = [
  {
    name: "Nebula Supporter",
    price: "5 €",
    period: "/ month",
    periodFr: "/ mois",
    perks: [
      { en: "Logo on the official website", fr: "Logo sur le site officiel" },
      { en: "1 social media shout-out per month", fr: "1 mention par mois sur nos réseaux" },
      { en: "Your logo in our YouTube descriptions", fr: "Ton logo dans les descriptions YouTube" },
      { en: "Partner role on our Discord", fr: "Rôle partenaire sur notre Discord" },
    ],
  },
  {
    name: "Nebula Partner",
    price: "15 €",
    period: "/ month",
    periodFr: "/ mois",
    featured: true,
    badge: "Most popular",
    badgeFr: "Le plus choisi",
    perks: [
      { en: "Everything in Supporter", fr: "Tout le pack Supporter" },
      { en: "4 social media mentions per month", fr: "4 mentions par mois sur nos réseaux" },
      { en: "Logo on match video thumbnails", fr: "Logo sur les miniatures des matchs" },
      { en: "Logo on the official jersey", fr: "Logo sur le maillot officiel" },
      { en: "Mention during live matches", fr: "Mention pendant les lives des matchs" },
    ],
  },
  {
    name: "Main Partner",
    price: "40 €",
    period: "/ month",
    periodFr: "/ mois",
    perks: [
      { en: "Everything in Partner", fr: "Tout le pack Partenaire" },
      { en: "Premium jersey placement (back)", fr: "Emplacement premium sur le maillot (dos)" },
      { en: "Logo featured on the homepage", fr: "Logo mis en avant en page d'accueil" },
      { en: "1 dedicated video per month", fr: "1 vidéo dédiée par mois" },
      { en: "Monthly merch gift", fr: "Cadeau boutique chaque mois" },
    ],
  },
];

// Sponsoring — note Title Sponsor + options à l'unité (affichées sous la grille)
export const sponsorNotes = {
  titleEn:
    "Title sponsor — from 100 €/month: play as '{Brand} x White Nebula' with full co-branding. Contact us for a custom deal.",
  titleFr:
    "Title sponsor — à partir de 100 €/mois : jouez sous le nom « {Marque} x White Nebula », co-branding complet. Contacte-nous pour une offre sur mesure.",
  unitEn:
    "One-off options: dedicated video 15 € · jersey logo (season) 50 € · TikTok post 10 € · annual plans: 2 months free.",
  unitFr:
    "Options à l'unité : vidéo dédiée 15 € · logo maillot (saison) 50 € · post TikTok 10 € · formules annuelles : 2 mois offerts.",
};

/* ============================================================
   🏆  HISTORIQUE COMPLET DES MATCHS — AJOUTE TES RÉSULTATS ICI
   ------------------------------------------------------------
   • Même format que les matchs ci-dessus (division, opponent,
     tag, competition, date, time, status, score, format, maps,
     streamUrl).
   • status : "win" ou "loss" (jamais "upcoming" ici).
   • La page /matches calcule automatiquement le bilan W/L
     et les filtres par roster à partir de cette liste.
   ============================================================ */

export const matchHistory: Match[] = [...recentResults];
