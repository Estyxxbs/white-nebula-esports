# WHITE NEBULA — Official Website

Site officiel de l'organisation esport **White Nebula** — *Beyond The Stars*. Construit avec **Astro 5** et **Tailwind CSS 4**, design glassmorphism noir & bleu glacier, 100 % statique.

## Structure

One-page (`src/pages/index.astro`) avec sections ancrées : Hero, About, Roster, Staff, Stats, Shop, Socials, Partners, Contact.

- Modales de profil joueurs/staff (élément `<dialog>` natif, sans dépendance)
- Barre de progression de scroll, marquee, nébuleuses animées (CSS uniquement)
- Menu mobile responsive

## Démarrage

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # build de production dans ./dist
npm run preview   # prévisualiser le build
```

## Modifier le contenu

Toutes les données sont centralisées dans [`src/data/team.ts`](src/data/team.ts) : nom des joueurs, staff, statistiques, produits, réseaux sociaux et partenaires.

Les tokens du design (couleurs nébuleuses, polices, utilitaires `glass`, `nebula-glow`, `eyebrow`…) sont dans [`src/styles/global.css`](src/styles/global.css).
