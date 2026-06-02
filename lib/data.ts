// Données et types de la boutique Pati Pépinière

export type Difficulte = "Facile" | "Moyenne" | "Difficile";

export interface Product {
  id: number;
  nom: string;
  image: string;
  images: string[];
  prix: number;
  prixAvant: number | null;
  recolte: string;
  rendement: string;
  categorie: string;
  description: string;
  stock: number;
  notation: number;
  avis: number;
  tags: string[];
  hauteur: string;
  exposition: string;
  entretien: string;
  difficulte: Difficulte;
  saisonPlantation: string;
  besoinEau: string;
  temperatureMin: string;
}

export interface CartItem extends Product {
  qt: number;
}

export interface ClientInfo {
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  pays: string;
  ville: string;
  adresse: string;
  notes: string;
}

export interface Review {
  id: number;
  nom: string;
  note: number;
  commentaire: string;
  date: string;
  produitId: number;
}

export interface InvoiceArticle {
  nom: string;
  qt: number;
  prixUnitaire: number;
  total: number;
}

export interface Invoice {
  numero: string;
  date: string;
  client: string;
  telephone: string;
  email: string;
  pays: string;
  ville: string;
  adresse: string;
  articles: InvoiceArticle[];
  sousTotal: number;
  remise: number;
  total: number;
  statut: string;
}

export type NotificationType = "success" | "error" | "warning";

export interface AppNotification {
  message: string;
  type: NotificationType;
}

export interface Testimonial {
  texte: string;
  auteur: string;
  pays: string;
  note: number;
  avatar: string;
}

export interface Stat {
  valeur: string;
  libelle: string;
  icone: string;
}

export interface Avantage {
  titre: string;
  desc: string;
  icone: string;
}

export interface Faq {
  q: string;
  r: string;
}

export interface GuideStep {
  titre: string;
  description: string;
  icone: string;
}

export const WHATSAPP_NUMBER = "22968995790";
export const PRODUITS_PAR_PAGE = 6;

export const products: Product[] = [
  {
    id: 1,
    nom: "Orangers Valencia",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Ambersweet_oranges.jpg/960px-Ambersweet_oranges.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Ambersweet_oranges.jpg/960px-Ambersweet_oranges.jpg",
    ],
    prix: 1500,
    prixAvant: 1800,
    recolte: "2 à 3 ans",
    rendement: "200 tonnes/ha",
    categorie: "Agrumes",
    description:
      "Variété résistante à la sécheresse, idéale pour les zones tropicales. Fruits juteux et sucrés, parfaits pour le jus frais.",
    stock: 450,
    notation: 4.8,
    avis: 124,
    tags: ["résistant", "export", "jus"],
    hauteur: "2-3 m",
    exposition: "Plein soleil",
    entretien: "Arrosage modéré, taille annuelle",
    difficulte: "Facile",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Modéré",
    temperatureMin: "15°C",
  },
  {
    id: 2,
    nom: "Manguiers Kent Greffés",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200",
    ],
    prix: 2500,
    prixAvant: 3000,
    recolte: "3 à 5 ans",
    rendement: "15 tonnes/ha",
    categorie: "Fruitiers",
    description:
      "Greffés pour production précoce. Fruits de calibre export avec chair fibreuse et sucrée. Très demandé en Europe.",
    stock: 320,
    notation: 4.9,
    avis: 89,
    tags: ["export", "greffé", "premium"],
    hauteur: "8-10 m",
    exposition: "Plein soleil",
    entretien: "Fertilisation trimestrielle",
    difficulte: "Moyenne",
    saisonPlantation: "Octobre à Mars",
    besoinEau: "Élevé",
    temperatureMin: "20°C",
  },
  {
    id: 3,
    nom: "Bananiers Cavendish Nain",
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=1200",
    ],
    prix: 1000,
    prixAvant: null,
    recolte: "8 à 12 mois",
    rendement: "40 tonnes/ha",
    categorie: "Bananiers",
    description:
      "Cycle court et rendement élevé. Parfait pour petites exploitations et vente locale. Résistant aux maladies courantes.",
    stock: 800,
    notation: 4.7,
    avis: 256,
    tags: ["rapide", "local", "rentable"],
    hauteur: "2-3 m",
    exposition: "Mi-ombre",
    entretien: "Mulchage recommandé",
    difficulte: "Facile",
    saisonPlantation: "Toute l'année",
    besoinEau: "Élevé",
    temperatureMin: "18°C",
  },
  {
    id: 4,
    nom: "Avocatiers Hass Greffés",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=1200",
    ],
    prix: 3000,
    prixAvant: 3500,
    recolte: "2 à 4 ans",
    rendement: "12 tonnes/ha",
    categorie: "Fruitiers",
    description:
      "Variété Hass premium, très demandée internationalement. Huile riche et chair onctueuse. Greffe assurée.",
    stock: 280,
    notation: 4.9,
    avis: 67,
    tags: ["premium", "export", "huile"],
    hauteur: "10-12 m",
    exposition: "Plein soleil",
    entretien: "Pollinisation croisée recommandée",
    difficulte: "Moyenne",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Modéré",
    temperatureMin: "15°C",
  },
  {
    id: 5,
    nom: "Palmiers à Huile Tenera",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Oil_palm_Plantation_%283%29.JPG/960px-Oil_palm_Plantation_%283%29.JPG",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Oil_palm_Plantation_%283%29.JPG/960px-Oil_palm_Plantation_%283%29.JPG",
    ],
    prix: 3500,
    prixAvant: 4000,
    recolte: "3 à 4 ans",
    rendement: "25 tonnes FFB/ha",
    categorie: "Industriels",
    description:
      "Hybride Tenera à haut rendement en huile. 20-25 tonnes de FFB/ha/an après la 4ème année. Investissement rentable.",
    stock: 150,
    notation: 4.6,
    avis: 45,
    tags: ["industriel", "huile", "rentable"],
    hauteur: "10-15 m",
    exposition: "Plein soleil",
    entretien: "Espacement 9m x 9m",
    difficulte: "Moyenne",
    saisonPlantation: "Mars à Mai",
    besoinEau: "Élevé",
    temperatureMin: "22°C",
  },
  {
    id: 6,
    nom: "Cocotiers Hybrides PB121",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Coconut_Tree.JPG/960px-Coconut_Tree.JPG",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Coconut_Tree.JPG/960px-Coconut_Tree.JPG",
    ],
    prix: 2000,
    prixAvant: null,
    recolte: "4 à 6 ans",
    rendement: "150 noix/an",
    categorie: "Industriels",
    description:
      "Hybrides à croissance rapide. Production de coprah de qualité supérieure pour l'huile et la noix de coco.",
    stock: 200,
    notation: 4.5,
    avis: 34,
    tags: ["coprah", "noix", "huile"],
    hauteur: "15-20 m",
    exposition: "Plein soleil",
    entretien: "Arrosage régulier jeunes plants",
    difficulte: "Facile",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Élevé",
    temperatureMin: "20°C",
  },
  {
    id: 7,
    nom: "Papayers Solo",
    image: "https://images.unsplash.com/photo-1617112848923-cc2234396a8d?q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1617112848923-cc2234396a8d?q=80&w=1200",
    ],
    prix: 800,
    prixAvant: 1000,
    recolte: "6 à 9 mois",
    rendement: "80 fruits/an",
    categorie: "Fruitiers",
    description:
      "Variété hermaphrodite autofertile. Production continue avec fruits de 1-2 kg. Cycle le plus court du marché.",
    stock: 600,
    notation: 4.7,
    avis: 198,
    tags: ["rapide", "continu", "local"],
    hauteur: "3-5 m",
    exposition: "Plein soleil",
    entretien: "Protection contre le vent",
    difficulte: "Facile",
    saisonPlantation: "Toute l'année",
    besoinEau: "Modéré",
    temperatureMin: "18°C",
  },
  {
    id: 8,
    nom: "Anacardiers Améliorés",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/39/Anacardium_occidentale--_Cashew_apple_and_nut_%2830853573405%29.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/3/39/Anacardium_occidentale--_Cashew_apple_and_nut_%2830853573405%29.jpg",
    ],
    prix: 1800,
    prixAvant: 2200,
    recolte: "3 à 4 ans",
    rendement: "15 kg noix/an",
    categorie: "Industriels",
    description:
      "Greffés pour résistance aux maladies. Pomme et noix de haute qualité pour l'export vers l'Inde et le Vietnam.",
    stock: 350,
    notation: 4.6,
    avis: 56,
    tags: ["export", "noix", "greffé"],
    hauteur: "10-12 m",
    exposition: "Plein soleil",
    entretien: "Taille de formation essentielle",
    difficulte: "Moyenne",
    saisonPlantation: "Juin à Septembre",
    besoinEau: "Modéré",
    temperatureMin: "20°C",
  },
  {
    id: 9,
    nom: "Citronniers Meyer",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Lemon_-_whole_and_split.jpg/960px-Lemon_-_whole_and_split.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Lemon_-_whole_and_split.jpg/960px-Lemon_-_whole_and_split.jpg",
    ],
    prix: 1200,
    prixAvant: null,
    recolte: "1 à 2 ans",
    rendement: "50 kg/an",
    categorie: "Agrumes",
    description:
      "Hybride orange-citron, plus résistant au froid. Parfait pour jus et cuisine. Arôme unique et subtil.",
    stock: 500,
    notation: 4.8,
    avis: 112,
    tags: ["rapide", "cuisine", "jus"],
    hauteur: "2-3 m",
    exposition: "Plein soleil",
    entretien: "Protection hivernale si nécessaire",
    difficulte: "Facile",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Modéré",
    temperatureMin: "10°C",
  },
  {
    id: 10,
    nom: "Safoutiers (Prunier Africain)",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Safou_fruit_cutaway.jpg/960px-Safou_fruit_cutaway.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Safou_fruit_cutaway.jpg/960px-Safou_fruit_cutaway.jpg",
    ],
    prix: 2200,
    prixAvant: 2600,
    recolte: "4 à 5 ans",
    rendement: "200 fruits/an",
    categorie: "Fruitiers",
    description:
      "Arbre fruitier indigène très nutritif. Fruit à consistance huileuse, riche en vitamines A et C. Marché local fort.",
    stock: 180,
    notation: 4.4,
    avis: 23,
    tags: ["indigène", "nutritif", "traditionnel"],
    hauteur: "15-20 m",
    exposition: "Mi-ombre",
    entretien: "Ombrage jeunes plants",
    difficulte: "Moyenne",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Modéré",
    temperatureMin: "18°C",
  },
  {
    id: 11,
    nom: "Goyaviers Feuille de Laurier",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Guava_-_Psidium_guajava_fruit_of_Cuba.jpg/960px-Guava_-_Psidium_guajava_fruit_of_Cuba.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Guava_-_Psidium_guajava_fruit_of_Cuba.jpg/960px-Guava_-_Psidium_guajava_fruit_of_Cuba.jpg",
    ],
    prix: 1500,
    prixAvant: null,
    recolte: "2 à 3 ans",
    rendement: "30 kg/an",
    categorie: "Fruitiers",
    description:
      "Feuilles utilisées en cuisine et fruits riches en antioxydants. Croissance vigoureuse et résistance exceptionnelle.",
    stock: 400,
    notation: 4.5,
    avis: 41,
    tags: ["culinaire", "antioxydant", "feuille"],
    hauteur: "5-8 m",
    exposition: "Plein soleil",
    entretien: "Taille régulière pour haie",
    difficulte: "Facile",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Modéré",
    temperatureMin: "15°C",
  },
  {
    id: 12,
    nom: "Corossoliers Graviola",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Soursop%2C_Annona_muricata.jpg/960px-Soursop%2C_Annona_muricata.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Soursop%2C_Annona_muricata.jpg/960px-Soursop%2C_Annona_muricata.jpg",
    ],
    prix: 1600,
    prixAvant: 1900,
    recolte: "3 à 4 ans",
    rendement: "50 fruits/an",
    categorie: "Fruitiers",
    description:
      "Fruit exotique à forte demande médicinale. Chair blanche crémeuse et parfumée. Marché européen en expansion.",
    stock: 250,
    notation: 4.7,
    avis: 38,
    tags: ["médicinal", "exotique", "crémeux"],
    hauteur: "4-6 m",
    exposition: "Mi-ombre",
    entretien: "Humidité constante requise",
    difficulte: "Moyenne",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Élevé",
    temperatureMin: "20°C",
  },
  {
    id: 13,
    nom: "Pommiers Anna Tropical",
    image: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=1200",
    ],
    prix: 2800,
    prixAvant: 3200,
    recolte: "2 à 3 ans",
    rendement: "80 kg/an",
    categorie: "Fruitiers",
    description:
      "Variété adaptée aux tropiques. Pommes croquantes et sucrées, résistantes aux maladies. Niche premium.",
    stock: 120,
    notation: 4.6,
    avis: 29,
    tags: ["tropical", "croquant", "rare"],
    hauteur: "3-4 m",
    exposition: "Plein soleil",
    entretien: "Refroidissement nocturne bénéfique",
    difficulte: "Difficile",
    saisonPlantation: "Octobre à Février",
    besoinEau: "Modéré",
    temperatureMin: "12°C",
  },
  {
    id: 14,
    nom: "Cacaoyers Forastero",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Cacao_Tree_%28Theobroma_cacao%29_green_pods_%2817348751253%29.jpg/960px-Cacao_Tree_%28Theobroma_cacao%29_green_pods_%2817348751253%29.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Cacao_Tree_%28Theobroma_cacao%29_green_pods_%2817348751253%29.jpg/960px-Cacao_Tree_%28Theobroma_cacao%29_green_pods_%2817348751253%29.jpg",
    ],
    prix: 1200,
    prixAvant: null,
    recolte: "3 à 5 ans",
    rendement: "1 tonne fèves/ha",
    categorie: "Industriels",
    description:
      "Variété robuste pour chocolat de qualité. Requiert ombre partielle et humidité. Marché du cacao en forte croissance.",
    stock: 300,
    notation: 4.5,
    avis: 52,
    tags: ["chocolat", "export", "ombre"],
    hauteur: "4-8 m",
    exposition: "Ombre",
    entretien: "Plantation sous ombrage",
    difficulte: "Moyenne",
    saisonPlantation: "Mars à Juin",
    besoinEau: "Élevé",
    temperatureMin: "18°C",
  },
  {
    id: 15,
    nom: "Grenadiers Rouge Wonderful",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Pomegranate02_edit.jpg/960px-Pomegranate02_edit.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Pomegranate02_edit.jpg/960px-Pomegranate02_edit.jpg",
    ],
    prix: 2000,
    prixAvant: 2400,
    recolte: "2 à 3 ans",
    rendement: "100 fruits/an",
    categorie: "Fruitiers",
    description:
      "Grenades juteuses et antioxydantes. Très demandées pour jus, cosmétiques et pharmaceutique. Haute valeur ajoutée.",
    stock: 220,
    notation: 4.8,
    avis: 74,
    tags: ["antioxydant", "jus", "cosmétique"],
    hauteur: "3-5 m",
    exposition: "Plein soleil",
    entretien: "Taille pour aération",
    difficulte: "Moyenne",
    saisonPlantation: "Mars à Mai",
    besoinEau: "Modéré",
    temperatureMin: "15°C",
  },
];

export const categories: string[] = ["Tous", ...Array.from(new Set(products.map((p) => p.categorie)))];

export const statistiques: Stat[] = [
  { valeur: "15000+", libelle: "Plants vendus", icone: "🌱" },
  { valeur: "500+", libelle: "Clients satisfaits", icone: "👥" },
  { valeur: "15", libelle: "Variétés premium", icone: "🌿" },
  { valeur: "12", libelle: "Pays livrés", icone: "🌍" },
  { valeur: "98%", libelle: "Taux de survie", icone: "💚" },
  { valeur: "24/7", libelle: "Support client", icone: "📞" },
];

export const temoignages: Testimonial[] = [
  {
    texte:
      "Les plants sont arrivés en parfait état à Abidjan. Qualité exceptionnelle et service rapide. Je recommande vivement !",
    auteur: "Kouamé A.",
    pays: "Côte d'Ivoire",
    note: 5,
    avatar: "K",
  },
  {
    texte:
      "J'ai planté 50 avocatiers Hass il y a 2 ans. Déjà en production ! Merci Pati Pépinière pour votre expertise.",
    auteur: "Marie D.",
    pays: "Bénin",
    note: 5,
    avatar: "M",
  },
  {
    texte:
      "Livraison internationale impeccable. Emballage professionnel et plants vigoureux. À refaire sans hésiter.",
    auteur: "Paul M.",
    pays: "Togo",
    note: 5,
    avatar: "P",
  },
  {
    texte:
      "Le meilleur rapport qualité-prix du marché. Le guide de plantation inclus est très détaillé et utile.",
    auteur: "Issa K.",
    pays: "Burkina Faso",
    note: 5,
    avatar: "I",
  },
];

export const faqs: Faq[] = [
  {
    q: "Comment garantissez-vous la survie des plants ?",
    r: "Tous nos plants sont produits avec des techniques de greffage certifiées et accompagnés d'un guide de plantation détaillé. Nous garantissons un taux de survie de 98% avec suivi gratuit pendant 6 mois.",
  },
  {
    q: "Quels sont les délais de livraison ?",
    r: "Livraison nationale (Bénin) : 24-48h. Internationale : 3-7 jours ouvrés selon le pays. Toutes les commandes sont expédiées avec emballage spécialisé et suivi en temps réel.",
  },
  {
    q: "Proposez-vous des conseils agricoles ?",
    r: "Absolument ! Notre équipe d'ingénieurs agronomes accompagne chaque client dans le choix des variétés adaptées à son sol et son climat. Consultation gratuite via WhatsApp ou appel vidéo.",
  },
  {
    q: "Quels modes de paiement acceptez-vous ?",
    r: "Mobile Money (MTN MoMo, Moov Money), virement bancaire, Western Union, et paiement à la livraison pour le Bénin. Paiement sécurisé et traçable.",
  },
  {
    q: "Les plants sont-ils certifiés ?",
    r: "Oui, tous nos plants sont certifiés par le Ministère de l'Agriculture du Bénin et accompagnés d'un certificat phytosanitaire international pour l'export.",
  },
  {
    q: "Y a-t-il une garantie ?",
    r: "Nous offrons une garantie de remplacement de 30 jours si le plant ne reprend pas, sous réserve du respect de notre guide de plantation. Votre réussite est notre priorité.",
  },
];

export const avantages: Avantage[] = [
  { titre: "Plants Certifiés", desc: "Certification phytosanitaire et traçabilité complète de chaque plant", icone: "✅" },
  { titre: "Expertise Agronomique", desc: "Conseils personnalisés par nos ingénieurs agronomes diplômés", icone: "🎓" },
  { titre: "Garantie Survie 98%", desc: "Guide de plantation inclus + suivi gratuit pendant 6 mois", icone: "🛡️" },
  { titre: "Livraison Express", desc: "Emballage spécialisé et suivi en temps réel dans 12 pays", icone: "🚚" },
];

export const paysLivraison: string[] = [
  "Bénin",
  "Côte d'Ivoire",
  "Togo",
  "Ghana",
  "Nigeria",
  "Burkina Faso",
  "Mali",
  "Sénégal",
  "Cameroun",
  "Gabon",
  "RDC",
  "Niger",
];

export const difficulteCouleur: Record<Difficulte, string> = {
  Facile: "text-green-600 bg-green-100",
  Moyenne: "text-yellow-600 bg-yellow-100",
  Difficile: "text-red-600 bg-red-100",
};

export const etapesGuide: GuideStep[] = [
  {
    titre: "Choisir le bon emplacement",
    description: "Assurez-vous que le sol est bien drainé et que l'exposition correspond aux besoins de la plante.",
    icone: "📍",
  },
  {
    titre: "Préparer le trou de plantation",
    description: "Creusez un trou 2x plus large que la motte. Mélangez le sol avec du compost.",
    icone: "⛏️",
  },
  {
    titre: "Planter avec soin",
    description: "Déposez la plante au même niveau que dans le pot. Tassez doucement le sol autour.",
    icone: "🌱",
  },
  {
    titre: "Arroser abondamment",
    description:
      "Premier arrosage copieux pour éliminer les poches d'air. Maintenez l'humidité les 2 premières semaines.",
    icone: "💧",
  },
  {
    titre: "Pailler le sol",
    description: "Ajoutez une couche de paillage pour conserver l'humidité et limiter les mauvaises herbes.",
    icone: "🍂",
  },
  {
    titre: "Surveiller et entretenir",
    description: "Observez régulièrement. Taillez si nécessaire. Fertilisez selon les recommandations.",
    icone: "👀",
  },
];

export const INITIAL_CLIENT_INFO: ClientInfo = {
  nom: "",
  prenom: "",
  telephone: "",
  email: "",
  pays: "Bénin",
  ville: "",
  adresse: "",
  notes: "",
};

// Génère un numéro de facture du type PP-AAMMJJ-XXXX
export function genererNumeroFacture(): string {
  const date = new Date();
  const annee = date.getFullYear().toString().slice(-2);
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  const jour = String(date.getDate()).padStart(2, "0");
  const random = Math.floor(1000 + Math.random() * 9000);
  return `PP-${annee}${mois}${jour}-${random}`;
}
