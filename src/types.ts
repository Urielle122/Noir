export interface Product {
  id: string;
  produit_nom: string;
  produit_lien: string;
  produit_prix: string;
  produit_image: string;
  articles_lies?: string[];
}

export interface Article {
  id: string;
  titre: string;
  slug: string;
  categorie: 'Style' | 'Accessoires' | 'Grooming' | 'Culture';
  image_couverture: string;
  date_publication: string;
  extrait: string;
  statut: 'publie' | 'brouillon';
  produits: string[]; // List of Product IDs
  contenu?: string; // Rich-text story element
  temps_lecture?: string;
  auteur?: {
    nom: string;
    role: string;
    avatar: string;
  };
}
