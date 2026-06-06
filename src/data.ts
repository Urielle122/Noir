import { Article, Product } from './types';

export const fallbackProducts: Product[] = [
  {
    id: "prod_1",
    produit_nom: "Trench Asymétrique 'Neo-Dynasty' Noir",
    produit_lien: "https://www.amazon.fr/s?k=trench+noir+homme+style+minimaliste+slim&tag=noiratelier-21",
    produit_prix: "289 €",
    produit_image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_1", "art_4"]
  },
  {
    id: "prod_2",
    produit_nom: "Bottes de Combat 'Nomad-Tech'",
    produit_lien: "https://www.amazon.fr/s?k=bottes+tactiques+cuir+premium+homme&tag=noiratelier-21",
    produit_prix: "195 €",
    produit_image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_4"]
  },
  {
    id: "prod_3",
    produit_nom: "Collier Plastron Sculptural Bronze",
    produit_lien: "https://www.amazon.fr/s?k=collier+bronze+minimaliste+afrique+unisexe&tag=noiratelier-21",
    produit_prix: "115 €",
    produit_image: "/src/assets/images/noir_atelier_accessory_1780656271420.png",
    articles_lies: ["art_2"]
  },
  {
    id: "prod_4",
    produit_nom: "Eau de Parfum 'Masaï-Lumière' (50ml)",
    produit_lien: "https://www.amazon.fr/s?k=parfum+premium+homme+boise+epice&tag=noiratelier-21",
    produit_prix: "85 €",
    produit_image: "/src/assets/images/noir_atelier_grooming_1780656286666.png",
    articles_lies: ["art_3"]
  },
  {
    id: "prod_5",
    produit_nom: "Sifflet de Parure en Laiton Brossé",
    produit_lien: "https://www.amazon.fr/s?k=pendentif+laiton+geometrique+homme&tag=noiratelier-21",
    produit_prix: "65 €",
    produit_image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_2"]
  },
  {
    id: "prod_6",
    produit_nom: "Pantalons Plissés 'Sirocco' Ébène",
    produit_lien: "https://www.amazon.fr/s?k=pantalon+plisse+homme+coupe+large+noir&tag=noiratelier-21",
    produit_prix: "165 €",
    produit_image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_1"]
  },
  {
    id: "prod_7",
    produit_nom: "Manchette Sculptée d'Obsidienne",
    produit_lien: "https://www.amazon.fr/s?k=bracelet+manchette+homme+pierre+onyx+noir&tag=noiratelier-21",
    produit_prix: "130 €",
    produit_image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_2"]
  },
  {
    id: "prod_8",
    produit_nom: "Kimono Drapé 'Sahara-Midnight'",
    produit_lien: "https://www.amazon.fr/s?k=veste+kimono+lin+noir+homme+coupe+loose&tag=noiratelier-21",
    produit_prix: "210 €",
    produit_image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    articles_lies: ["art_1", "art_3"]
  }
];

export const fallbackArticles: Article[] = [
  {
    id: "art_1",
    titre: "La Silhouette Neo-Tailoring : Redéfinir la Couture Masculine",
    slug: "silhouette-neo-tailoring-masculine-afrofuturiste",
    categorie: "Style",
    image_couverture: "/src/assets/images/noir_atelier_hero_1780656254664.png",
    date_publication: "2026-06-01",
    extrait: "Comment les drapés ancestraux s'unissent à des coupes géométriques modernes pour façonner l'armure de l'homme moderne.",
    statut: "publie",
    produits: ["prod_1"],
    temps_lecture: "5 min",
    auteur: {
      nom: "Kofi Adebayo",
      role: "Directeur de Création",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `L'afrofuturisme n'est pas seulement une projection imaginaire ; c'est un langage matériel. Aujourd'hui, le vestiaire masculin transcende la dualité classique du costume occidental. Chez Noir Atelier, nous observons la convergence entre la rigueur géométrique et la fluidité des drapés d'Afrique de l'Ouest.

### L'Origine de la Ligne
Le *Neo-Tailoring* s'articule autour de volumes audacieux. Finis les revers étriqués et les silhouettes étouffantes. La veste de costume moderne est déconstruite, asymétrique, souvent ceinturée à la taille par une bande de cuir ou des sangles de nylon high-tech rappelant l'utilitarisme nomade.

> "Nous redéfinissons le costume non pas comme un uniforme de conformisme, mais comme une œuvre architecturale en mouvement."

### Les Matières Étoiles
Ce métissage stylistique s'épanouit à travers des mélanges de lin brut, de brocard texturé à motifs sub-sahariens discrets, et d'inserts en métaux brossés rutilants. Les coloris se concentrent sur la profondeur : vert sauge profond (#2D4A3E), noir d'encre absolu (#0A0A0A) et reflets d'or bruni comme rappel de nos origines royales.`
  },
  {
    id: "art_2",
    titre: "L'Or Brut & Le Bronze : Parures Masculines d'Avant-Garde",
    slug: "or-brut-bronze-parures-masculines",
    categorie: "Accessoires",
    image_couverture: "/src/assets/images/noir_atelier_accessory_1780656271420.png",
    date_publication: "2026-05-24",
    extrait: "Du talisman traditionnel aux structures minimalistes chromées. Décryptage du renouveau de l'orfèvrerie masculine.",
    statut: "publie",
    produits: ["prod_3", "prod_5"],
    temps_lecture: "4 min",
    auteur: {
      nom: "Tariq El-Amin",
      role: "Rédacteur Joaillerie",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `Pendant trop longtemps, l'orfèvrerie masculine s'est cantonnée à de simples gourmettes chromées et des alliances discrètes. La révolution afrofuturiste balaye ces restrictions pour remettre au cœur de la tenue la parure comme affirmation d'autorité et de spiritualité moderne.

### Le Sacre du Bronze
Le bronze brut séduit par sa capacité à s'oxyder au contact du porteur, enregistrant l'histoire de ses voyages physiques et intérieurs. Nos sélections mettent en avant des formes monolithiques, inspirées des sculptures de l'ancien Royaume de Bénin, mais épurées selon un minimalisme digne d'une métropole du 21e siècle.

\`\`\`
+------------------------------------------+
|  LES PRINCIPES DE LA COHÉRENCE DU BRONZE  |
|  1. Limiter à 2 pièces fortes par tenue  |
|  2. Privilégier les peaux sombres        |
|  3. Associer au lin brut et au coton bio|
+------------------------------------------+
\`\`\`

### Métallurgie Conceptuelle
Les bagues se parent de surfaces martelées et les bracelets d'embouts sculpturaux rappelant des interfaces numériques ancestrales. Le bijou ne complète plus le vêtement, il en dessine le rythme.`
  },
  {
    id: "art_3",
    titre: "Grooming Alchimique : Les Essences Spirituelles du Sahel",
    slug: "grooming-alchimique-essences-sahel",
    categorie: "Grooming",
    image_couverture: "/src/assets/images/noir_atelier_grooming_1780656286666.png",
    date_publication: "2026-05-18",
    extrait: "Prendre soin de son corps et de sa barbe comme un rituel sacré. Entre herboristerie traditionnelle et science cosmique.",
    statut: "publie",
    produits: ["prod_4"],
    temps_lecture: "3 min",
    auteur: {
      nom: "Zola Nkosana",
      role: "Expert Grooming & Aromas",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `Le grooming chez l'homme afro-futuriste n'est pas une coquetterie de surface, c'est une alchimie quotidienne. Dans un contexte urbain international, la peau et la barbe font face aux agressions environnementales. La réponse réside dans la sagesse botanique sahélienne couplée à des protocoles de précision.

### Le Karité Cosmique
Loin des crèmes industrielles saturées d'additifs artificiels, les essences naturelles de vétiver noir, de bois de santal de l'Océan Indien et d'huile concentrée de nigelle d'Égypte forment le triptyque aromatique idéal. Elles stimulent aussi bien l'hydratation de l'épiderme que l'esprit créatif du citadin migrateur.

### Parfum comme Signature Stellaire
Votre sillage précède votre présence. Les nouvelles nuances d'odeur de la saison marient agréablement l'oliban fumé, le gousse de vanille de Madagascar macérée et un soupçon métallique de feuille de violette. Une empreinte mystique, ténébreuse et chaleureuse qui incarne l'attitude Noir Atelier.`
  },
  {
    id: "art_4",
    titre: "La Cité Silencieuse : Nomadisme et Architecture Circulaire",
    slug: "cite-silencieuse-nomadisme-architecture-africaine",
    categorie: "Culture",
    image_couverture: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    date_publication: "2026-05-10",
    extrait: "Exploration des métropoles de demain où l'habit s'harmonise avec l'espace architectural et la préservation écologique.",
    statut: "publie",
    produits: ["prod_1", "prod_2"],
    temps_lecture: "6 min",
    auteur: {
      nom: "Kofi Adebayo",
      role: "Directeur de Création",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    contenu: `Comment concevons-nous notre place dans l'espace physique ? L'afrofuturisme combine de manière unique les formes géométriques sacrées de l'architecture traditionnelle (comme les villages fractals Camerounais) avec les impératifs contemporains d'autosuffisance ou d'autoconsommation.

### Vêtir l'Habitation, Habiter le Vêtement
Dans cette perspective globale, notre habillement devient notre premier abri portable. Le vestiaire réagit intelligemment aux fluctuations de température, alliant isolation hermétique avec des membranes respirantes d'origine végétale. Nous marchons dans la ville vêtus d'habits éco-conçus dont chaque fibre respecte le cycle circulaire de la nature.

Une poésie en action pour l'homme de demain.`
  }
];
