# Fonctionnalités métier

Organiser progressivement le code par domaine : `catalog`, `cart`, `orders`, `auth`.
Aucune de ces fonctionnalités n'est encore implémentée.

Dans chaque domaine, ajouter uniquement les fichiers nécessaires :
- `components/` : interface propre au domaine ;
- `schemas.ts` : validation des données reçues ;
- `types.ts` : types métier ;
- `services.ts` : règles métier ;
- `repository.ts` : accès aux données, exclusivement côté serveur.

Les pages de `src/app` assemblent ces fonctionnalités. Les modules partagés ne doivent pas dépendre des pages.
Utiliser `import "server-only"` dans les futurs modules de données après installation de ce paquet.
Les permissions doivent être vérifiées côté serveur ; le nom d'un dossier ne protège pas une route.
