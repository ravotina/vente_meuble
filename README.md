# Vente et commande de meubles

Boutique Next.js connectee a la base PostgreSQL Aiven de vente_meuble_admin. Les catalogues, categories et photos sont lus depuis cette base. Les commandes et formulaires de contact restent des demonstrations.

## Démarrer

Utiliser Node.js 22 (minimum 22.14) et npm.

```bash
npm ci
npm run dev
```

Ouvrir http://localhost:3000. La page d'accueil se trouve dans `src/app/page.tsx`.

## Structure

```text
src/
  app/                 Routes, pages, layouts, styles et métadonnées Next.js
    layout.tsx
    page.tsx
    globals.css
    page.module.css
    favicon.ico
  components/          Composants réutilisables entre fonctionnalités
  features/            Futurs domaines : catalogue, panier, commandes, comptes
  lib/                 Futurs outils techniques et intégrations serveur
  config/
    site.ts            Nom et description du site
public/                Ressources publiques
.env.example           Exemple de configuration, sans secret
.editorconfig          Encodage, indentation et fins de ligne
.gitattributes         Normalisation des fichiers dans Git
.node-version          Version majeure de Node.js
eslint.config.mjs      Règles Next.js et TypeScript
next.config.ts         Configuration Next.js typée
tsconfig.json          TypeScript strict et alias @/*
package.json           Dépendances et commandes
package-lock.json      Versions verrouillées
```

Les dossiers `components`, `features` et `lib` contiennent pour l'instant leurs conventions, sans fonctionnalités fictives.

## Conventions

- `@/` désigne `src/`, par exemple `@/config/site`.
- Utiliser `.tsx` pour les composants avec JSX et `.ts` pour la logique et les types.
- Respecter les noms réservés de Next.js : `page.tsx`, `layout.tsx`, `route.ts`.
- Nommer les composants en PascalCase et leurs fichiers en kebab-case, par exemple `ProductCard` dans `product-card.tsx`.
- Garder les composants serveur par défaut ; ajouter `"use client"` uniquement pour l'interactivité qui le nécessite.
- Regrouper le code métier par fonctionnalité dans `src/features`. Déplacer un composant dans `src/components` lorsqu'il est partagé.
- Garder les styles spécifiques près du composant avec les CSS Modules.
- Les configurations, les fichiers `.env*` et `public/` restent à la racine.
- Les futurs accès Neon et contrôles de permissions seront exécutés côté serveur. Un dossier `admin` ne constitue pas une protection.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run lint` | Vérification ESLint sans avertissement accepté |
| `npm run lint:fix` | Corrections automatiques ESLint |
| `npm run typecheck` | Génération des types Next.js et vérification TypeScript |
| `npm run check` | ESLint puis vérification TypeScript |
| `npm run build` | Compilation de production |
| `npm start` | Démarrage après compilation |

Aucune suite de tests métier n'est encore créée. Ajouter des tests avec les premières règles métier.

## Environnement et Git

Aucune variable n'est requise pour cette première page. `.env.example` prépare la configuration future.
L'ancien `.env.local` est conservé et ignoré par Git ; ne pas l'écraser et vérifier ses valeurs avant de connecter Neon.
`node_modules`, `.next`, le cache npm et les secrets sont exclus du dépôt.
`next-env.d.ts` est généré par Next.js : ne pas le modifier manuellement.

La publication GitHub est en attente de l'URL du nouveau dépôt. Aucun envoi n'est effectué par cette restructuration.

## Interface avec shadcn/ui

shadcn/ui est initialise avec le preset base-nova, la palette neutral et les icones Lucide.
Tailwind CSS 4 est configure via le loader Turbopack dans next.config.ts.

- components.json : configuration et chemins des composants.
- src/components/ui/button.tsx : premier composant installe.
- src/lib/utils.ts : utilitaire cn pour combiner les classes.
- src/app/globals.css : couleurs, theme et styles Tailwind.

Ajouter un composant depuis la racine du projet :

```bash
npx shadcn@latest add card input label
```

Exemple dans un composant React :

```tsx
import { Button } from "@/components/ui/button";

export function Example() {
  return <Button>Continuer</Button>;
}
```

Les composants sont copies dans le projet et peuvent etre modifies. Le theme sombre utilise la classe dark ; aucun selecteur de theme n'est encore ajoute.
Les styles de base sont places dans @layer base pour ne pas annuler les classes Tailwind.


## Boutique de démonstration

Six pages principales : /, /catalogue, /selection, /commande, /livraison-commandes et /contact.
Pages complémentaires : /panier et /produits/[slug].
Nom « Maison » provisoire. Les produits, caractéristiques et prix sont fictifs.
Le catalogue propose recherche, catégories, disponibilité et tri ; le panier de démonstration
est conservé uniquement dans localStorage (identifiants et quantités, aucune donnée personnelle).
Les formulaires ne transmettent et ne stockent aucune donnée personnelle ; leur confirmation
indique explicitement la simulation. Aucun paiement, compte ou commande réel n'est disponible.
Les données sont dans src/features/catalog/data.ts ; les styles de boutique dans src/app/store.css.
Les règles de livraison et de paiement affichées reprennent le cahier des charges.
Les photos locales sont des illustrations Unsplash et ne représentent pas des produits vendus.
Neon et Cloudinary restent à connecter.

Photos d'illustration téléchargées depuis images.unsplash.com :
- hero.jpg : photo-1600210492486-724fe5c67fb0
- sofa.jpg : photo-1555041469-a586c61ea9bc
- chair.jpg : photo-1567538096630-e0c55bd6374c
- dining.jpg : photo-1617806118233-18e1de247200
- bedroom.jpg : photo-1616486338812-3dadae4b4ace


## Navigation de la boutique

Le header comporte une barre de liens utiles, les catégories de meubles, un méga-menu
accessible par survol, clic ou clavier (Entrée, flèche bas, Échap), une recherche,
les favoris et le panier. Sur mobile, les catégories apparaissent dans un menu déroulant.
Les filtres initiaux du catalogue acceptent q, categorie et disponibilite dans l'URL.
La page /favoris conserve uniquement les identifiants des meubles dans le navigateur.
La page /compte indique que l'authentification reste à implémenter ; aucun identifiant n'est collecté.
« Trouver un magasin » mène à la page Contact, où les coordonnées sont encore à renseigner.
Contrôles navigateur effectués sur Edge : menus, recherche, filtre de catégorie,
persistance des favoris et absence de débordement du header à 390 px.

## Catalogue Aiven

Copiez `.env.example` vers `.env.local`, puis renseignez `DATABASE_URL` et `AIVEN_CA_CERT_PATH` (chemin absolu du certificat CA). Utilisez la meme base que l’administration. Les migrations sont gerees dans `vente_meuble_admin`.

La boutique ne cree aucune donnee exemple. Les categories alimentent le menu Catalogue et les filtres; les fiches affichent toutes les photos. Apres une modification dans l’administration, rechargez la boutique pour consulter les donnees actualisees. Les secrets restent cote serveur.
