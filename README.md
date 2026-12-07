# Vente et commande de meubles

Projet Next.js avec App Router, React et TypeScript en mode strict.
Cette première étape contient uniquement le socle du projet et la page de démarrage Next.js.

## Démarrer

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000 et modifier `app/page.tsx`.

## Structure

```text
app/
  layout.tsx        Structure commune et métadonnées
  page.tsx          Page de départ
  globals.css       Styles globaux
  page.module.css   Styles de la page
public/             Images et fichiers statiques
tsconfig.json       Configuration TypeScript
next.config.mjs     Configuration Next.js
eslint.config.mjs   Configuration ESLint
```

## Vérifier

```bash
npm run lint
npm run build
```

Après compilation, `npm start` démarre le serveur de production.

## Étapes suivantes

1. Configurer la base PostgreSQL chez Neon.
2. Définir les meubles, variantes, stocks et commandes.
3. Ajouter l'authentification et les permissions du back-office.
4. Développer la boutique et le parcours de commande.

Neon n'est pas encore connecté. L'ancien `.env.local` est conservé localement, ignoré par Git et non utilisé par le code applicatif. Vérifier ses valeurs avant la future configuration.

## Nouveau dépôt Git

Le dépôt local est indépendant de l'ancien historique. Aucun dépôt distant n'est associé.
Créer ensuite un dépôt GitHub vide, sans README généré, puis suivre les commandes de connexion fournies par GitHub.
Ne jamais ajouter `.env.local` au dépôt.
