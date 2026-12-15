export const furnitureColumns = [
  [
    { name: "furniture.categories.livingRoom", href: "/catalogue?categorie=Salons", items: ["furniture.items.livingRoomSets", "furniture.items.twoSeatSofas", "furniture.items.threeSeatSofas", "furniture.items.cornerSofas", "furniture.items.sofaBeds", "furniture.items.modularSofas", "furniture.items.lShapedSets", "furniture.items.uShapedSets"] },
    { name: "furniture.categories.armchairs", href: "/catalogue?categorie=Fauteuils", items: ["furniture.items.classicArmchairs", "furniture.items.relaxArmchairs", "furniture.items.recliningArmchairs", "furniture.items.swivelArmchairs", "furniture.items.wingbackArmchairs", "furniture.items.poufs", "furniture.items.footrests"] },
  ],
  [
    { name: "furniture.categories.diningRoom", href: "/catalogue?categorie=Tables", items: ["furniture.items.diningTables", "furniture.items.diningChairs", "furniture.items.diningSets", "furniture.items.extendableTables", "furniture.items.sideboards", "furniture.items.cupboards", "furniture.items.displayCabinets", "furniture.items.servingCarts"] },
    { name: "furniture.categories.tables", href: "/catalogue?categorie=Tables", items: ["furniture.items.coffeeTables", "furniture.items.sideTables", "furniture.items.nestingTables", "furniture.items.consoleTables", "furniture.items.foldingTables", "furniture.items.officeTables", "furniture.items.gardenTables"] },
    { name: "furniture.categories.chairs", href: "/catalogue?categorie=Tables", items: ["furniture.items.woodenChairs", "furniture.items.plasticChairs", "furniture.items.upholsteredChairs", "furniture.items.scandinavianChairs", "furniture.items.foldingChairs", "furniture.items.barChairs", "furniture.items.stools"] },
  ],
  [
    { name: "furniture.categories.beds", href: "/catalogue?categorie=Chambres", items: ["furniture.items.singleBeds", "furniture.items.doubleBeds", "furniture.items.twoPersonBeds", "furniture.items.kingSizeBeds", "furniture.items.bunkBeds", "furniture.items.storageBeds", "furniture.items.headboards", "furniture.items.bedsideTables", "furniture.items.dressers", "furniture.items.wardrobes", "furniture.items.dressingRooms"] },
    { name: "furniture.categories.storage", href: "/catalogue?categorie=Chambres", items: ["furniture.items.wardrobes", "furniture.items.closets", "furniture.items.shelves", "furniture.items.bookcases", "furniture.items.dressers", "furniture.items.shoeCabinets", "furniture.items.storageFurniture", "furniture.items.storageChests"] },
  ],
  [
    { name: "furniture.categories.office", href: "/catalogue?categorie=Tables", items: ["furniture.items.desks", "furniture.items.officeArmchairs", "furniture.items.officeChairs", "furniture.items.meetingTables", "furniture.items.drawerUnits", "furniture.items.bookcases", "furniture.items.shelves"] },
    { name: "furniture.categories.media", href: "/catalogue", items: ["furniture.items.tvCabinets", "furniture.items.floatingTvCabinets", "furniture.items.tvStands", "furniture.items.mediaFurniture", "furniture.items.wallShelves"] },
    { name: "furniture.categories.kitchen", href: "/catalogue?categorie=Tables", items: ["furniture.items.baseCabinets", "furniture.items.wallCabinets", "furniture.items.tallKitchenCabinets", "furniture.items.kitchenIslands", "furniture.items.worktops", "furniture.items.kitchenCarts", "furniture.items.barStools"] },
    { name: "furniture.categories.bathroom", href: "/catalogue?categorie=Chambres", items: ["furniture.items.vanityUnits", "furniture.items.tallBathroomCabinets", "furniture.items.bathroomCabinets", "furniture.items.bathroomShelves", "furniture.items.mirroredFurniture"] },
  ],
  [
    { name: "furniture.categories.outdoor", href: "/catalogue", items: ["furniture.items.gardenSets", "furniture.items.gardenTables", "furniture.items.gardenChairs", "furniture.items.outdoorArmchairs", "furniture.items.benches", "furniture.items.loungeChairs", "furniture.items.deckchairs"] },
    { name: "furniture.categories.children", href: "/catalogue?categorie=Chambres", items: ["furniture.items.childrenBeds", "furniture.items.babyBeds", "furniture.items.cradles", "furniture.items.bunkBeds", "furniture.items.childrenWardrobes", "furniture.items.childrenDesks", "furniture.items.childrenTablesChairs"] },
    { name: "furniture.categories.decoration", href: "/catalogue", items: ["furniture.items.mirrors", "furniture.items.coatRacks", "furniture.items.roomDividers", "furniture.items.decorativeConsoles", "furniture.items.wallShelves", "furniture.items.magazineRacks", "furniture.items.decorativeStands"] },
  ],
] as const;

export const furnitureCategories = furnitureColumns.flat();
