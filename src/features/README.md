# Fonctionnalités métier

Le code est organisé par domaine :

- `catalog` : lecture du catalogue, filtres, galeries et formulaire de demande en modale ;
- `contact` : formulaire de contact ;
- `references` : réalisations et références clients.

Dans chaque domaine, ajouter uniquement les fichiers nécessaires :
- `components/` : interface propre au domaine ;
- `schemas.ts` : validation des données reçues ;
- `types.ts` : types métier ;
- `services.ts` : règles métier ;
- `repository.ts` : accès aux données, exclusivement côté serveur.

Les pages de `src/app` assemblent ces fonctionnalités. Les modules partagés ne doivent pas dépendre des pages.
Utiliser `import "server-only"` dans les modules de données côté serveur.
Les permissions doivent être vérifiées côté serveur ; le nom d'un dossier ne protège pas une route.
