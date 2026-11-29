# NOVARYS — Technology & Business Solutions

Plateforme web de NOVARYS, construite avec Next.js, React, TypeScript et Tailwind CSS.

## Prérequis

- Node.js 20.9 ou version ultérieure
- npm

## Démarrer en développement

```bash
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

## Vérifications

```bash
npm run lint
npm run build
```

## Structure actuelle

- `src/app/page.tsx` : page d'accueil et sections publiques de la V1.
- `src/app/globals.css` : identité visuelle et styles responsives.
- `src/app/layout.tsx` : layout global et métadonnées SEO.
- `public/` : ressources statiques.

## Périmètre de la première version

- Présentation de NOVARYS.
- Présentation des domaines d'expertise.
- Présentation de l'approche et des engagements.
- Point d'entrée de contact.

La demande de devis et l'activation du bilinguisme ne font pas partie de cette première étape. La structure sera préparée pour les évolutions futures.

## Git

Le dépôt Git local est initialisé. Aucun dépôt distant n'est configuré pour le moment.

Les dossiers `node_modules/` et `.next/` sont générés localement et doivent rester exclus du dépôt.
