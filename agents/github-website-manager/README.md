# GitHub Website Manager

Agent Mistral (Agents SDK) de gestion et de maintenance du site White Nebula
(`Estyxxbs/white-nebula-esports`, publié sur GitHub Pages).

## Capacités

- Analyse de l'architecture du dépôt et des fichiers Astro/CSS/TS
- Détection d'erreurs, vérification des liens et ressources
- Améliorations SEO / UX / accessibilité / performances (mobile et desktop)
- Génération de code pour les nouvelles fonctionnalités
- Modifications préparées sur branche dédiée + Pull Request (jamais de publication directe)
- Surveillance des déploiements GitHub Pages et rapports de maintenance

## Exécution

- Connecteur `github_app` (agit au nom de l'utilisateur de la session)
- Bac à sable `MistralSandbox` (clone, build, inspections)

## Déploiement géré

```bash
mistral agents deploy   # depuis ce dossier, après commit et push
```

Session : `mistral agents chat github-website-manager` ou depuis Vibe Code Web.

## Développement local

```bash
uv sync
uv run agents info
uv run agents chat
```
