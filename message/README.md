# Traductions

`fr.json` et `mg.json` ont la même structure. Les textes sont regroupés par zone :

- `navigation`, `footer`, `social` : éléments communs du site ;
- `home`, `aboutPage`, `projectsPage`, `customOrderPage` : présentation et étapes de fabrication ;
- `catalog`, `furniture`, `products`, `productPage` : catalogue et fiches produits ;
- `requestForm`, `contactForm` : formulaires de demande et de contact ;
- `common`, `carousel`, `seo` : textes partagés, accessibilité et métadonnées.

Utiliser une clé stable en anglais, en camelCase, puis écrire sa traduction dans chaque fichier :

```json
{
  "navigation": {
    "home": "Accueil"
  }
}
```

Dans un composant client : `const t = useTranslations()`.
Dans un composant serveur : `const t = await getTranslations()`.
Puis : `t("navigation.home")`.

Conserver les mêmes paramètres dans les deux langues :
`t("carousel.photoPosition", { index: 1, count: 3 })` remplace `{index}` et `{count}`.

Les identifiants de produit, catégories de filtre, URL et coordonnées ne sont pas des traductions.
Les noms, descriptions, catégories et matières du catalogue proviennent de la base de données.
