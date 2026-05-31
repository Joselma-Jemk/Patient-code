export interface Product {
  id: string;
  name: string;
  image: string;
  gallery: string[];
  price: number;
  harvest: string;
  yield: string;
  description: string;
}

export interface CartItem extends Product {
  qty: number;
}

export const WHATSAPP_NUMBER = "22968995790";

export const products: Product[] = [
  {
    id: "orangers",
    name: "Orangers Sélectionnés",
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?q=80&w=1200",
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=1200",
    ],
    price: 1500,
    harvest: "2 à 3 ans",
    yield: "Fruits sucrés",
    description: "Orangers de qualité supérieure, sélectionnés pour leur productivité et la saveur exceptionnelle de leurs fruits.",
  },
  {
    id: "manguiers",
    name: "Manguiers Premium",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200",
      "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200",
      "https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1200",
    ],
    price: 2500,
    harvest: "3 à 5 ans",
    yield: "Mangues export",
    description: "Manguiers greffés de variétés exportables, reconnus pour leur rendement élevé et la qualité de leurs fruits.",
  },
  {
    id: "bananiers",
    name: "Bananiers Productifs",
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=1200",
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=1200",
      "https://images.unsplash.com/photo-1528825871115-3581a5387919?q=80&w=1200",
    ],
    price: 1000,
    harvest: "8 à 12 mois",
    yield: "Récolte rapide",
    description: "Bananiers à croissance rapide, idéaux pour une production continue et des revenus réguliers.",
  },
  {
    id: "avocatiers",
    name: "Avocatiers Greffés",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=1200",
      "https://images.unsplash.com/photo-1601039641847-7857b994d704?q=80&w=1200",
      "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?q=80&w=1200",
    ],
    price: 3000,
    harvest: "2 à 4 ans",
    yield: "Gros avocats",
    description: "Avocatiers greffés produisant de gros fruits crémeux, très demandés sur les marchés locaux et internationaux.",
  },
  {
    id: "palmiers",
    name: "Palmiers à Huile",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200",
      "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?q=80&w=1200",
      "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=1200",
    ],
    price: 3500,
    harvest: "3 à 4 ans",
    yield: "Haute production",
    description: "Palmiers sélectionnés pour leur haute productivité en huile, adaptés aux conditions climatiques de la région.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Koffi Mensah",
    location: "Cotonou, Bénin",
    rating: 5,
    text: "Excellent service ! Les plants étaient en parfaite santé à la livraison. Je recommande vivement.",
  },
  {
    id: 2,
    name: "Aminata Diallo",
    location: "Lomé, Togo",
    rating: 5,
    text: "Très satisfaite de mes manguiers. Ils ont bien pris et grandissent rapidement.",
  },
  {
    id: 3,
    name: "Jean-Pierre Kouassi",
    location: "Abidjan, Côte d'Ivoire",
    rating: 5,
    text: "Livraison rapide même à l'international. Les conseils de plantation étaient précieux.",
  },
];

export const faqs = [
  {
    question: "Livrez-vous à l'international ?",
    answer: "Oui, nous livrons dans plus de 10 pays d'Afrique de l'Ouest et au-delà. Les frais de livraison varient selon la destination.",
  },
  {
    question: "Comment passer commande ?",
    answer: "Ajoutez vos plants au panier puis cliquez sur 'Commander'. Vous serez redirigé vers WhatsApp pour finaliser votre commande.",
  },
  {
    question: "Les plants sont-ils garantis ?",
    answer: "Oui, nous offrons une garantie de reprise de 30 jours. Si un plant ne prend pas, nous le remplaçons gratuitement.",
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer: "2-3 jours pour le Bénin, 5-7 jours pour les pays voisins, et 7-14 jours pour les autres destinations.",
  },
  {
    question: "Proposez-vous des conseils de plantation ?",
    answer: "Absolument ! Chaque commande est accompagnée d'un guide de plantation détaillé et nous restons disponibles pour tout conseil.",
  },
];

export const stats = [
  { value: "5000+", label: "Plants vendus" },
  { value: "250+", label: "Clients satisfaits" },
  { value: "10+", label: "Pays livrés" },
  { value: "98%", label: "Satisfaction" },
];
