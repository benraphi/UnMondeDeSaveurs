// Tous les menus et les prix du site.
//
// Pour modifier un plat ou un prix, changez le texte entre guillemets.
// - Un plat = une ligne dans "items", terminée par une virgule.
// - Avec la forme "Nom du plat : 12€ par personne.", le prix s'aligne à droite.
// - "group" démarre un grand titre (exemple : Soirée flamande).
// - "note" est un texte libre affiché sous la liste.

export const cocktailDinatoire = {
  title: "Cocktail dînatoire",
  image: "pages/verrines.jpeg",
  intro: [
    "32€ par personne.",
    "Minimum 15 personnes. En livraison.",
  ],
  sections: [
    {
      title: "Mises en bouche par personne (6 choix possibles) :",
      items: [
        "Verrine de cappuccino d'avocat et crème de xéres.",
        "Verrine de gaspacho de tomates et de crevettes parfumées à la coriandre.",
        "Verrine de foie gras, confit d'oignons aux raisins, dés de pain d'épice.",
        "Mini poêlon de panacotta de chèvre et tartare de tomates aux olives.",
        "Mini poêlon de panacotta de poivron doux et pétoncles poêlés aux pignons de pin.",
        "Cuillère garnie tartare aux deux saumons, pomme verte.",
        "Cuillère garnie granité d'ananas et gingembre, poulet grillé.",
        "Muffin poitrine fumé et thym.",
        "Muffin chorizo et deux poivrons.",
        "Mini brochette de tomates confites, mozzarella et jambon cru.",
        "Mini brochette pommes, gouda et poulet paprika.",
      ],
    },
    {
      title: "Plats dînatoires chauds (4 choix possibles) :",
      items: [
        "Goyère au fromage des moines des trappistes et poireaux.",
        "Brochette de gambas sauce aigre douce, gondole de riz cantonais.",
        "Mini welsh.",
        "Mini pomme de terre garnie au comté et à la pancetta.",
        "Mini pomme de terre au poisson et parmesan.",
        "Croustillant d'escargot à la saveurs des bois.",
        "Croustillant de Saint-Jacques aux légumes épicés.",
        "Pilons de poulet au miel et au soja.",
        "Crumbble de chèvre et jambon cru à la fondue de tomates et courgettes.",
        "Cassolette de crevettes et courgettes au lait de coco et curry.",
        "Cassolette de moules et poireaux sauce safranée.",
        "Cassolette de poulet façon waterzoï.",
        "Tajine de Keftas d'agneau parfumé à la coriandre.",
        "Colombo de porc.",
      ],
    },
    {
      title: "Desserts par personne (2 choix possibles ) :",
      items: [
        "Verrine de confit d'ananas, crème de mascarpone à la vanille et broyé de spéculoos.",
        "Verrine mousse chocolat noir, craquant au chocolat blanc et griottes.",
        "Verrine mousse chocolat blanc, craquant au chocolat noir et griottes.",
        "Verrine de minestrone de fruits au sirop épicé.",
        "Verrine mousse de fromage blanc, coulis de fruits rouges, groseilles.",
        "Verrine de Tiramisu.",
        "Verrine de chti'ramisu (genièvre et spéculoos).",
        "Verrine de mousseline de pain d'épice et pommes confites au miel.",
        "Verrine de panacotta à la noix de coco et citron vert, coulis de mangue.",
        "Verrine de carambars et compotée de pommes.",
      ],
    },
  ],
}

export const misesEnBouche = {
  title: "Mises en bouche",
  image: "pages/Mises.jpg",
  intro: [
    "10€ les 6 pièces.",
    "Pour un apéritif original, les mises en bouche sont livrées sans supplément.",
  ],
  sections: [
    {
      title: "Verrines :",
      items: [
        "Tartare de cabillaud à la mangue.",
        "Cappuccino d’avocat, crème au xéres.",
        "Fromage d’enfance au curry, brunoise de pomme & jambon.",
        "Foie gras sur lit d’oignons confits & pain d’épice.",
        "Salade de pennes aux tomates & olives.",
      ],
    },
    {
      title: "Cuillères garnies :",
      items: [
        "Tartare aux 2 saumons, pomme verte.",
        "Noisette de thon mariné sur légumes croquants.",
        "Chutney de figues aux croustillants de parme.",
        "Poulet grillé, granité d’ananas au gingembre.",
        "Crevette aux pousses de poireaux, sauce « mayolive ».",
      ],
    },
    {
      title: "Minis-brochettes :",
      items: [
        "Tomates confites, mozzarella & jambon cru.",
        "Crevette bouquet mariné, orange & avocat.",
        "Pétoncles, magret fumé & ananas.",
        "Poulet paprika, gouda & pomme verte.",
        "Crevette curry, ananas & mimolette.",
      ],
    },
    {
      title: "Muffins salés :",
      items: [
        "Saumon fumé & basilic.",
        "Poitrine fumé & thym.",
        "Roquefort & noix.",
        "Gouda & cumin.",
        "Chorizo & 2 poivrons.",
      ],
    },
    {
      title: "Blinis :",
      items: [
        "Concombre & crème de menthe.",
        "Saumon fumé & crème d’aneth au citron.",
        "Roulade jambon & crème fines herbes.",
        "Fruit selon la saison & beurre de foie gras.",
        "Hollande & crème de curry.",
      ],
    },
    {
      title: "Mini poêlons :",
      items: [
        "Mini poêlon de panacotta chèvre et tartare de tomates et olives.",
        "Mini poêlon de panacotta de poivron doux et pétoncles poêlées.",
        "Mini poêlon d'escargots au beurre anisé.",
        "Mini poêlon de panacotta de foie gras, chutney d'abricots au gingembre.",
        "Mini poêlon de poêlée de calamars au chorizo et légumes.",
      ],
    },
  ],
}

export const cocktailsChaudsFroidsSucres = {
  title: "Cocktails chauds, froids et sucrés",
  image: "pages/Repas.jpg",
  sections: [
    {
      group: "Proposition de cocktails en livraison",
      title: "Cocktails chauds:",
      items: [
        "Mini quiches lorraine : 14€ les 20 pièces.",
        "Mini quiches aux deux saumons et poireaux : 14€ les 20 pièces.",
        "Mini flamiche aux Maroilles : 14€ les 20 pièces.",
        "Mini Pizzas jambon/champignons/fromage : 14€ les 20 pièces.",
        "Minis Pizzas chorizo/poivron/fromage : 14€ les 20 pièces.",
        "Muffins salés, 2 choix possibles: poitrine fumé/thym, saumon fumé/basilic, chorizo/2 poivrons, roquefort/noix, gouda/cumin : 16€ les 20 pièces.",
        "Croustillants d’escargots à la saveur des bois : 10€ les 6 pièces.",
        "Croustillants de Saint Jacques aux légumes épicés : 10€ les 6 pièces.",
        "Allumettes au fromage : 14€ les 20 pièces.",
        "Feuilleté saucisses : 14€ les 20 pièces.",
        "Feuilleté aux anchois : 14€ les 20 pièces.",
        "Palmier à la Tapenade : 14€ les 20 pièces.",
      ],
    },
    {
      title: "Cocktails froids:",
      items: [
        "Pain surprise (60 pièces), 5 garnitures possibles: saumon fumé, jambon cru, hollande, rillettes, thon/sauce cocktail, tarama, rosette, crème de foie, comté/paprika, boursin/jambon blanc, tapenade, beurre de foie gras: 42€ pièce.",
        "Canapés, 5 garnitures possibles: saumon fumé/crème d’aneth, chèvre/chutney d’abricot, magret fumé/figues, salami/œuf dur, crevette/pousse de poireaux, asperges/sauce fines herbes, poulet mariné/pomme verte, thon grillé/pistou: 40€ les 50 pièces.",
        "Navettes garnies, 2 garnitures possibles: hollande/beurre, crème de foie au cognac, rillettes aux deux saumons, crevette mayonnaise, jambon cru/roquette, beurre de roquefort et noix : 26€ les 30 pièces.",
        "Mini blinis garnis, 2 garnitures possibles: saumon fumé/crème aneth citron, hollande/crème de curry, jambon/crème de fines herbes, crevettes/mayonnaise: 26€ les 30 pièces.",
        "Cakes salés (15 tranches): jambon/mimolette, lardons/noix/roquefort, légumes épicés, saumon fumé/basilic: 10€ pièce.",
        "Mini pains bagnats, 2 choix possibles : salade/ tomates/ thon, bacon/ananas/salade, jambon cru/tomates confites/comté, poulet mariné/poivron/olive, crevette/céleri rémoulade/salade : 26€ les 30 pièces.",
        "Mini brochettes, 2 choix possibles : jambon cru/mozzarella/tomates confites, poulet paprika/pomme/gouda, pétoncle/magret fumé/ananas, crevette curry/pomme/hollande, bacon/ananas/emmenthal: 24€ les 20 pièces.",
        "Mini choux garnis, 2 choix possibles : rillettes de thon/fines herbes, crème de mascarpone au saumon fumé, fromage d’enfance au curry/jambon/pommes, tartare de légumes au poulet, rillettes de jambon aux fines herbes, crème de Maroilles et noix : 26€ les 30 pièces.",
        "Mini Wraps, 2 choix possibles : fromage frais/jambon/légumes, fromage frais/saumon fumé/légumes, fromage frais/poulet/légumes : 26€ les 30 pièces.",
        "Mini Club sandwich Nordique, 2 choix possibles : roquette/Boursin/roulade jambon/carotte, roquette/Boursin/saumon fumé/carotte, roquette/Boursin/salami/carotte : 26€ les 30 pièces.",
      ],
    },
    {
      title: "Cocktails sucrés: 45€ les 50 pièces. 4 à 5 choix possibles.",
      items: [
        "Panaché de choux (vanille, chocolat, café).",
        "Glands au kirsch et glands au rhum.",
        "Minis tartelettes croustillantes au chocolat.",
        "Mini tartelettes aux fruits.",
        "Mini tartelettes citron meringuée.",
        "Financier aux amandes.",
        "Petits fours aux noix.",
        "Panaché de macarons (parfum selon fabrication).",
        "Progrès café.",
        "Merveilleux au chocolat ou café/spéculoos.",
        "Brownies aux noix de pécan.",
      ],
    },
  ],
}

export const repasDinatoire = {
  title: "Repas dinatoîre",
  image: "pages/Repas.jpg",
  intro: [
    "15€ par personne.",
    "Le repas dînatoire est livré sans supplément",
    "Mises en bouche : 2 pièces.",
    "Coupelle garnie (crudités, salade) : 1 pièce.",
    "Petits pains garnis : 2 pièces.",
    "Plaisirs sucrés : 2 pièces.",
  ],
  sections: [
    {
      title: "Crudités :",
      items: [
        "Carotte rapée, brunoise de pomme & vinaigrette citron, olive.",
        "Salade de pomme de terre à l’estragon.",
        "Salade de torti aux légumes & vinaigrette balsamique, olive.",
        "Taboulé à ma façon.",
        "Concombre au fromage blanc & menthe.",
        "Duo de choux fleur & brocolis, vinaigrette à la framboise.",
      ],
    },
    {
      title: "Petits pains garnis :",
      items: [
        "Salade, jambon cru, tomate confite & comté.",
        "Salade, poulet grillé, olive & poivron.",
        "Salade, saumon fumé, chèvre & tomate cerise.",
        "Salade, bacon, ananas & emmenthal.",
        "Salade, crevette rose, céleri rémoulade & gouda.",
      ],
    },
    {
      title: "Plaisirs sucrés",
      items: [
        "Verrines : confit d'ananas au miel, crème de masacarpone à la vanille et broyé de spéculoos ou confit de griottes, mousse chocolat blanc et croustillant chocolat noir.",
        "Tartelette pommes cannelles ou poires amandes ou citron.",
        "Millefeuille.",
        "Moelleux au chocolat.",
        "Eclair café, chocolat ou vanille.",
      ],
    },
  ],
}

export const buffetFroid = {
  title: "Buffet froid",
  image: "pages/Buffet.jpg",
  intro: [
    "Buffet froid en livraison. 15 personnes minimum.",
  ],
  sections: [
    {
      title: "Buffet à 27€ :",
      items: [
        "3 mises en bouche",
        "2 choix de crudités",
        "2 choix de salades composées",
        "2 choix d'entrées",
        "2 choix de viandes/poissons",
        "Buffet de desserts : 3 desserts",
      ],
    },
    {
      title: "Buffet à 32€ :",
      items: [
        "4 mises en bouche",
        "3 choix de crudités",
        "2 choix de salades composées",
        "3 choix d'entrées",
        "3 choix de viandes/poissons",
        "Buffet de desserts : 3 desserts",
      ],
    },
    {
      title: "Buffet à 37€ :",
      items: [
        "5 mises en bouche",
        "3 choix de crudités",
        "3 choix de salades composées",
        "3 choix d'entrées",
        "4 choix de viandes/poissons",
        "plateau de fromages (5 sortes)",
        "Buffet de desserts : 4 desserts",
      ],
    },
    {
      title: "Choix des éléments du buffet :",
    },
    {
      title: "Mises en bouche :",
      items: [
        "Verrine de foie gras, confiture d'oignons, dés de pain d'épice.",
        "Verrine de cappuccino d'avocat et crème de xérès.",
        "Verrine de gaspacho de tomates et crevettes parfumées à la coriandre.",
        "Mini poêlon de panacota de chèvre et tartare de tomates aux olives.",
        "Mini poêlon de panacotta de poivron doux et pétoncles poêlés aux pignons de pin.",
        "Cuillère garnie de granité d'ananas et gingembre, poulet grillé.",
        "Cuillère garnie de tartare aux deux saumons et pomme verte.",
        "Muffin poitrine fumée au thym.",
        "Muffins chorizo et deux poivrons.",
        "Mini brochettes tomates confites, mozarella et jambon cru.",
        "Mini brochettes pomme, gouda et poulet paprika.",
      ],
    },
    {
      title: "Crudités en saladier :",
      items: [
        "Concombre au fromage blanc et menthe.",
        "Carottes râpées, brunoise de pommes et vinaigrette au citron, olive.",
        "Betterave à la vinaigrette de noisettes.",
        "Taboulé à ma façon.",
        "Salade de tomates cocktails et billes de mozzarella, vinaigrette olive balsamique.",
        "Salade de pommes de terre à l'estragon et poitrine fumée.",
      ],
    },
    {
      title: "Salades composées en saladier :",
      items: [
        "Salade de pennes au gambas et pétoncles et petits légumes croquants, vinaigrette au basilic.",
        "Céleri rémoulade au curry, crevettes et dés de poulet.",
        "Salade de légumes verts et magret fumé, vinaigrette à la framboise.",
        "Salade de Coleslaw à l'Emmental.",
      ],
    },
    {
      title: "Entrées :",
      items: [
        "Saumon fumé par mes soins.",
        "Terrine de lapin aux pruneaux.",
        "Terrine de canard aux pistaches.",
        "Terrine de foie de volailles au porto.",
        "Terrine de rillettes aux deux saumons.",
        "Tomates au thon sauce cocktail.",
        "Tomates garnies aux deux crevettes.",
      ],
    },
    {
      title: "Viandes et poissons :",
      items: [
        "Assortiment de charcuterie (jambon blanc et cru, roulade, salami, rosette).",
        "Potjewleech (assortiment de quatre viandes en gelée).",
        "Filet de dinde parfumé aux fines herbes.",
        "Filet de rôti de porc au paprika.",
        "Rôti de boeuf en croûte de poivre.",
        "Pilons de poulet au miel et soja.",
        "Tartare de cabillaud aux fins condiments.",
        "Pavé de saumon bellevue.",
        "Potjewleech de poissons (assortiment de poissons en gelée).",
      ],
    },
    {
      title: "Buffet de desserts :",
    },
    {
      subtitle: "dont un gâteau avec décor et inscription :",
      items: [
        "Croustillant aux trois chocolats.",
        "Moelleux aux deux chocolats (biscuit moelleux chocolat et noix, mousse chocolat blanc et chocolat noir).",
        "Charlotte poire/chocolat ou fruits rouges.",
        "Bavarois fruits rouges ou poire/caramel ou framboise/passion.",
        "Tutti frutti (génoise, crème mousseline et fruits).",
        "Fraisier ou framboisier (sauf hors saison).",
        "Tarte pomme/cannelle ou tarte poire/frangipane ou tarte citron.",
        "Progrès café ou chocolat ou praliné.",
        "Gâteau glacé. Parfum : vanille/framboise ou vanille/fraise ou vanille/chicorée ou nougat ou passion/framboise.",
        "Assortiment de choux café, chocolat et vanille.",
        "Mousseux irlandais : biscuit aux noix, mousse café/whisky, mousse chocolat blanc.",
        "Pyramide de profiteroles, glace spéculoos, sauce chocolat blanc.",
        "Pyramide de profiteroles, glace vanille, sauce chocolat noir.",
      ],
    },
    {
      subtitle: "Assortiment de verrines sucrées :",
      items: [
        "Verrine de confit d'ananas, crème de mascarpone à la vanille et broyé de spéculoos.",
        "Verrine de mousse chocolat noir, craquant au chocolat blanc et griottes.",
        "Verrine de mousse chocolat blanc, craquant au chocolat noir et griottes.",
        "Verrine de minestrone de fruits au sirop épicé.",
        "Verrine de mousse de fromage blanc, coulis de fruits rouges, groseilles.",
        "Verrine de Tiramisu.",
        "Verrine de chti'ramisu (genièvre et spéculoos).",
        "Verrine de mousseline de pain d'épice et pommes confites au miel.",
        "Verrine de panacotta à la noix de coco et citron vert, coulis de mangue.",
        "Verrine de carambar et compotée de pommes.",
      ],
    },
  ],
}

export const soireesATheme = {
  title: "Soirées à thèmes",
  image: "pages/Soiréet.jpg",
  intro: [
    "Menu à 32€ par personne. En livraison.",
    "Minimum 15 personnes",
  ],
  sections: [
    {
      group: "Soirée flamande:",
      title: "Mises en bouche :",
      items: [
        "Croquette aux crevettes grises.",
        "Mini flamiches au Maroilles.",
        "Cube de potjewleesh et condiments.",
      ],
    },
    {
      title: "Plats :",
      items: [
        "Carbonnade/frites ou moules/frites.",
      ],
    },
    {
      title: "Fromage.",
    },
    {
      title: "Dessert.",
    },
    {
      group: "Soirée espagnole:",
      title: "Tapas :",
      items: [
        "Gaspacho de tomates et légumes.",
        "Pequillos farcis au chèvre et sérano.",
        "Croquettes crevettes/chorizo.",
      ],
    },
    {
      title: "Plat :",
      items: [
        "Paella (poulet, crevettes, moules, calamars, chorizo).",
      ],
    },
    {
      title: "Fromage.",
    },
    {
      title: "Dessert.",
    },
    {
      group: "Soirée des îles:",
      title: "Mises en bouche :",
      items: [
        "Accras de morue et mayonnaise antillaise.",
        "Feuilleté au boudin antillais.",
        "Chips de banane plantin.",
      ],
    },
    {
      title: "Plat :",
      items: [
        "Colombo de poulet ou de porc.",
      ],
    },
    {
      title: "Fromage.",
    },
    {
      title: "Dessert.",
    },
    {
      group: "Soirée Afrique du Nord:",
      title: "Mises en bouche :",
      items: [
        "Briouates au thon.",
        "Toasts de rillettes de sardines aux épices.",
        "Feuilleté aux merguez.",
      ],
    },
    {
      title: "Plat :",
      items: [
        "Couscous royal (poulet, boulettes d’agneau et merguez) ou tajine de poulet au citron confit et olives.",
      ],
    },
    {
      title: "Fromage.",
    },
    {
      title: "Dessert.",
    },
    {
      group: "Soirée du Sud Ouest:",
      title: "Mises en bouche :",
      items: [
        "Macarons chutney de figues et foie gras.",
        "Muffins Roquefort et noix.",
        "Palmiers à la tapenade.",
      ],
    },
    {
      title: "Plat :",
      items: [
        "Cassoulet aux viandes confites (manchon de canard, saucisses, saucisson et sauté de porc).",
      ],
    },
    {
      title: "Fromage.",
    },
    {
      title: "Dessert.",
    },
    {
      group: "Soirée Alsacienne:",
      title: "Mises en bouche :",
      items: [
        "Flammekueche lardons/oignons.",
        "Bretzels.",
        "Gougère au Munster.",
      ],
    },
    {
      title: "Plat :",
      items: [
        "Choucroute de viandes : saucisse fumée, knack, poitrine fumée, saucisson à l’ail.",
        "Choucroute de poissons : saumon, cabillaud, haddock, crevettes bouquet.",
      ],
      note: "Accompagnée de pommes vapeur, moutarde et moutarde à l’ancienne.",
    },
    {
      title: "Fromage:",
      items: [
        "Munster et comté.",
      ],
    },
    {
      title: "Farandole de desserts alsaciens :",
      items: [
        "Tarte aux pommes alsacienne.",
        "Forêt noire",
        "Gâteau au fromage blanc.",
      ],
    },
  ],
}

export const platsEnLivraison = {
  title: "Plats en livraison",
  image: "pages/Menut.jpg",
  sections: [
    {
      title: "Propositions d'entrées froides :",
      items: [
        "Terrine de lapin aux pruneaux, confiture d’échalotes : 8€ par personne.",
        "Terrine de canard aux pistaches, confiture d’échalotes : 8€ par personne.",
        "Rillettes aux deux saumons, toast au sésame : 8€ par personne.",
        "Rillettes de lapin au genièvre, toast aux noisettes : 8€ par personne.",
        "Feuillantine de saumon fumé, crème de Xérès et ciboulette : 9€ par personne.",
        "Feuillantine de jambon cru et chèvre, chutney de figues : 9€ par personne.",
        "Verrine de tartare d’avocats aux deux crevettes : 9€ par personne.",
        "Verrine d’œufs pochés aux deux asperges, sauce aux perles de saumon : 9€ par personne.",
        "Verrine de tartare de tomates et féta, fleur de jambon cru, copeaux de comté : 9€ par personne.",
        "Saumon fumé par mes soins, blinis maison : 11€ par personne.",
        "Pavé de saumon Bellevue et crudités : tomates garnies de macédoine maison, fagot d’asperges : 12€ par personne.",
        "Foie gras de canard, confiture d’oignons et raisins ou chutney de figues, briocheaux raisins : 14€ par personne.",
      ],
    },
    {
      title: "Propositions d'entrées chaudes :",
      items: [
        "Aumônière de saumon à la fondue de poireaux, sauce safranée : 13€ par personne.",
        "Feuilleté de poisson aux petits légumes : 13€ par personne.",
        "Mini cocotte de coquillage, sauce crustacés : 13€ par personne.",
        "Cassolette croustillante de crevettes et légumes croquants parfumés à la coriandre : 13€.",
        "Poêlon de six escargots au beurre anisé : 11€ par personne.",
        "Crumble de chèvre et jambon cru à la fondue de tomates et courgettes, pistou de fines herbes : 12€ par personne.",
        "Crumble de pétoncles à la fondue de tomates et courgettes, pistou de fines herbes : 12€ par personne.",
        "Cassolette de Saint-Jacques aux petits légumes, coulis de crustacés : 15€ par personne.",
        "Cassolette de Saint-Jacques aux poireaux, sauce safranée : 15€ par personne.",
        "Cassolette de Saint-Jacques aux champignons, sauce Champagne : 15€ par personne.",
        "Croustade de la mer (moules, crevettes, pétoncles) : 13€ par personne.",
        "Croustade de Saint-Jacques aux petits légumes : 15€ par personne.",
        "Croustade de ris de veau aux champignons : 19€ par personne.",
      ],
    },
    {
      title: "Propositions de plats :",
      items: [
        "Poulet sauté chasseur : 16€ par personne.",
        "Waterzoï de poulet : 16€ par personne.",
        "Coq au vin : 17€ par personne.",
        "Coq à la façon des brasseurs : 17€ par personne.",
        "Civet de lapin : 17€ par personne.",
        "Lapin chasseur : 17€ par personne.",
        "Gigolette de canard à la kriek : 18€ par personne.",
        "Gigolette de canard au romarin, sauce cassis : 18€ par personne.",
        "Carbonnade de bœuf : 18€ par personne.",
        "Bœuf bourguignon : 18€ par personne.",
        "Mitonnée de veau aux écrevisses : 19€ par personne.",
        "Mitonnée de veau à la crème de Morilles : 22€ par personne.",
        "Médaillon de porc au miel épicé : 19€ par personne.",
        "Médaillon de porc à la kriek : 19€ par personne.",
        "Souris d’agneau au miel et citron : 21€ par personne.",
        "Souris d’agneau braisé à l’ail et au thym : 21€ par personne.",
        "Filet de pintade farci à la saveur des bois : 19€ par personne.",
        "Filet de pintade farci aux marrons : 19€ par personne.",
        "Matelote de lotte au Saumur-Champigny : 22€ personne.",
        "Matelote de lotte au Champagne : 22€ par personne.",
        "Dos de cabillaud rôti, sauce aux crevettes grises : 18€ par personne.",
        "Dos de cabillaud en croûte de sésame, sauce Noilly-Prat : 18€ par personne.",
        "Brochette de Saint-Jacques et Gambas , sauce Champagne : 23€.",
        "Brochettes de poissons et gambas, sauce citronnée : 20€ par personne.",
        "Filet de bar grillé au coulis de légumes provençaux : 22€ par personne.",
        "Filet de bar grillé, sauce parfumée au thym : 22€ par personne.",
        "Filet de turbot au coulis d’écrevisses : 23€ par personne.",
        "Filet de turbot, sauce au poivre vert : 23€ par personne.",
      ],
      note: "Chacun de ces plats sera accompagné de trois légumes différents : galette de pommes de terre, flan de légumes et brochette de légumes (sauf pour le waterzoï qui sera accompagné de riz Pilaf).",
    },
    {
      title: "Proposition de desserts : 3€ la part.",
      items: [
        "Croustillant aux trois chocolats.",
        "Framboisier.",
        "Fraisier (selon la saison).",
        "Fraisier/framboisier (selon la saison).",
        "Moelleux aux deux chocolats (biscuits moelleux chocolat et noix, mousse chocolat blanc et chocolat noir).",
        "Bavarois fruits rouges ou framboise/passion ou poire/caramel.",
        "Charlotte poire/chocolat ou fruits rouges",
        "Tutti frutti (génoise, crème mousseline et fruits)",
        "Tarte pomme/cannelle ou tarte poire/frangipane ou tarte citron",
        "Progrès café ou chocolat ou praliné",
        "Gâteau glacé. Parfum : vanille/ framboise ou vanille/fraise ou vanille/chicorée ou nougat ou passion/framboise.",
        "Assortiment de choux café, chocolat et vanille.",
        "Mousseux irlandais : biscuit aux noix, mousse café whisky, mousse chocolat blanc.",
        "Pyramide de profiteroles, glace spéculoos, sauce chocolat blanc.",
        "Pyramide de profiteroles, glace vanille, sauce chocolat noir.",
      ],
      note: "Accompagné de crème anglaise ou de coulis de fruits rouges.",
    },
  ],
}
