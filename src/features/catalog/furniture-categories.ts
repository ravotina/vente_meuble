export const furnitureColumns = [
  [
    { name: "Salons", href: "/catalogue?categorie=Salons", items: ["Salons complets", "Canapés 2 places", "Canapés 3 places", "Canapés d’angle", "Canapés convertibles", "Canapés modulables", "Salons en L", "Salons en U"] },
    { name: "Fauteuils", href: "/catalogue?categorie=Fauteuils", items: ["Fauteuils classiques", "Fauteuils relax", "Fauteuils inclinables", "Fauteuils pivotants", "Fauteuils bergères", "Poufs", "Repose-pieds"] },
  ],
  [
    { name: "Salle à manger", href: "/catalogue?categorie=Tables", items: ["Tables à manger", "Chaises de salle à manger", "Ensembles table et chaises", "Tables extensibles", "Buffets", "Vaisseliers", "Vitrines", "Dessertes"] },
    { name: "Tables", href: "/catalogue?categorie=Tables", items: ["Tables basses", "Tables d’appoint", "Tables gigognes", "Tables consoles", "Tables pliantes", "Tables de bureau", "Tables de jardin"] },
    { name: "Chaises", href: "/catalogue?categorie=Tables", items: ["Chaises en bois", "Chaises en plastique", "Chaises rembourrées", "Chaises scandinaves", "Chaises pliantes", "Chaises de bar", "Tabourets"] },
  ],
  [
    { name: "Lits et chambres", href: "/catalogue?categorie=Chambres", items: ["Lits simples", "Lits doubles", "Lits 2 places", "Lits king size", "Lits superposés", "Lits avec rangement", "Têtes de lit", "Tables de chevet", "Commodes", "Armoires", "Dressings"] },
    { name: "Rangement", href: "/catalogue?categorie=Chambres", items: ["Armoires", "Placards", "Étagères", "Bibliothèques", "Commodes", "Meubles à chaussures", "Meubles de rangement", "Coffres de rangement"] },
  ],
  [
    { name: "Meubles de bureau", href: "/catalogue?categorie=Tables", items: ["Bureaux", "Fauteuils de bureau", "Chaises de bureau", "Tables de réunion", "Caissons de rangement", "Bibliothèques", "Étagères"] },
    { name: "Meubles TV et multimédia", href: "/catalogue", items: ["Meubles TV", "Meubles TV suspendus", "Supports TV", "Meubles multimédia", "Étagères murales"] },
    { name: "Meubles de cuisine", href: "/catalogue?categorie=Tables", items: ["Meubles bas", "Meubles hauts", "Colonnes de cuisine", "Îlots de cuisine", "Plans de travail", "Desserte de cuisine", "Tabourets de bar"] },
    { name: "Meubles de salle de bain", href: "/catalogue?categorie=Chambres", items: ["Meubles sous lavabo", "Colonnes de salle de bain", "Armoires de toilette", "Étagères de salle de bain", "Meubles avec miroir"] },
  ],
  [
    { name: "Mobilier extérieur", href: "/catalogue", items: ["Salons de jardin", "Tables de jardin", "Chaises de jardin", "Fauteuils d’extérieur", "Bancs", "Chaises longues", "Transats"] },
    { name: "Meubles pour enfants", href: "/catalogue?categorie=Chambres", items: ["Lits pour enfants", "Lits bébé", "Berceaux", "Lits superposés", "Armoires pour enfants", "Bureaux pour enfants", "Tables et chaises enfants"] },
    { name: "Accessoires et décoration", href: "/catalogue", items: ["Miroirs", "Porte-manteaux", "Paravents", "Consoles décoratives", "Étagères murales", "Porte-revues", "Supports décoratifs"] },
  ],
] as const;

export const furnitureCategories = furnitureColumns.flat();
