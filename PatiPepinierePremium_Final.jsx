import { useState, useEffect, useCallback } from "react";

export default function PatiPepinierePremium() {
  const [panier, setPanier] = useState(() => {
    if (typeof window !== 'undefined') {
      const sauvegarde = localStorage.getItem('pati_panier');
      return sauvegarde ? JSON.parse(sauvegarde) : [];
    }
    return [];
  });

  const [galerieSelectionnee, setGalerieSelectionnee] = useState(null);
  const [produitCalcSelectionne, setProduitCalcSelectionne] = useState(0);
  const [quantite, setQuantite] = useState(1);
  const [menuMobileOuvert, setMenuMobileOuvert] = useState(false);
  const [panierOuvert, setPanierOuvert] = useState(false);
  const [categorieFiltre, setCategorieFiltre] = useState("Tous");
  const [prixMax, setPrixMax] = useState(5000);
  const [recherche, setRecherche] = useState("");
  const [tri, setTri] = useState("nom");
  const [notification, setNotification] = useState(null);
  const [pageActuelle, setPageActuelle] = useState(1);
  const [modeSombre, setModeSombre] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('pati_mode_sombre') === 'true';
    }
    return false;
  });
  const [comparaison, setComparaison] = useState([]);
  const [modalComparaison, setModalComparaison] = useState(false);
  const [etapeCommande, setEtapeCommande] = useState(0);
  const [infosClient, setInfosClient] = useState({ 
    nom: "", 
    prenom: "",
    telephone: "", 
    email: "",
    pays: "Bénin", 
    ville: "", 
    adresse: "",
    notes: ""
  });
  const [chargement, setChargement] = useState(false);
  const [favoris, setFavoris] = useState(() => {
    if (typeof window !== 'undefined') {
      return JSON.parse(localStorage.getItem('pati_favoris') || '[]');
    }
    return [];
  });
  const [imageGalerieIndex, setImageGalerieIndex] = useState(0);

  // NOUVEAU: Avis clients
  const [avisProduit, setAvisProduit] = useState(() => {
    if (typeof window !== 'undefined') {
      return JSON.parse(localStorage.getItem('pati_avis') || '{}');
    }
    return {};
  });
  const [nouvelAvis, setNouvelAvis] = useState({ nom: "", note: 5, commentaire: "" });
  const [modalAvis, setModalAvis] = useState(null);

  // NOUVEAU: Newsletter
  const [emailNewsletter, setEmailNewsletter] = useState("");
  const [newsletterInscrit, setNewsletterInscrit] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('pati_newsletter') === 'true';
    }
    return false;
  });

  // NOUVEAU: Alertes stock
  const [alertesStock, setAlertesStock] = useState(() => {
    if (typeof window !== 'undefined') {
      return JSON.parse(localStorage.getItem('pati_alertes_stock') || '[]');
    }
    return [];
  });

  // NOUVEAU: Guide entretien
  const [guideOuvert, setGuideOuvert] = useState(false);
  const [guideEtape, setGuideEtape] = useState(0);

  const numeroWhatsapp = "22968995790";
  const produitsParPage = 6;

  const produits = [
    {
      id: 1,
      nom: "Orangers Valencia",
      image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200",
        "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?q=80&w=1200",
        "https://images.unsplash.com/photo-1590502593747-42a996133562?q=80&w=1200"
      ],
      prix: 1500,
      prixAvant: 1800,
      recolte: "2 à 3 ans",
      rendement: "200 tonnes/ha",
      categorie: "Agrumes",
      description: "Variété résistante à la sécheresse, idéale pour les zones tropicales. Fruits juteux et sucrés, parfaits pour le jus frais.",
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
      temperatureMin: "15°C"
    },
    {
      id: 2,
      nom: "Manguiers Kent Greffés",
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200",
        "https://images.unsplash.com/photo-1559181567-c3190ca9959b?q=80&w=1200"
      ],
      prix: 2500,
      prixAvant: 3000,
      recolte: "3 à 5 ans",
      rendement: "15 tonnes/ha",
      categorie: "Fruitiers",
      description: "Greffés pour production précoce. Fruits de calibre export avec chair fibreuse et sucrée. Très demandé en Europe.",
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
      temperatureMin: "20°C"
    },
    {
      id: 3,
      nom: "Bananiers Cavendish Nain",
      image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=1200",
        "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=1200"
      ],
      prix: 1000,
      prixAvant: null,
      recolte: "8 à 12 mois",
      rendement: "40 tonnes/ha",
      categorie: "Bananiers",
      description: "Cycle court et rendement élevé. Parfait pour petites exploitations et vente locale. Résistant aux maladies courantes.",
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
      temperatureMin: "18°C"
    },
    {
      id: 4,
      nom: "Avocatiers Hass Greffés",
      image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=1200",
        "https://images.unsplash.com/photo-1590004987778-bece5c9adab6?q=80&w=1200"
      ],
      prix: 3000,
      prixAvant: 3500,
      recolte: "2 à 4 ans",
      rendement: "12 tonnes/ha",
      categorie: "Fruitiers",
      description: "Variété Hass premium, très demandée internationalement. Huile riche et chair onctueuse. Greffe assurée.",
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
      temperatureMin: "15°C"
    },
    {
      id: 5,
      nom: "Palmiers à Huile Tenera",
      image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200",
        "https://images.unsplash.com/photo-1591086700348-d14f6d49b01a?q=80&w=1200"
      ],
      prix: 3500,
      prixAvant: 4000,
      recolte: "3 à 4 ans",
      rendement: "25 tonnes FFB/ha",
      categorie: "Industriels",
      description: "Hybride Tenera à haut rendement en huile. 20-25 tonnes de FFB/ha/an après la 4ème année. Investissement rentable.",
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
      temperatureMin: "22°C"
    },
    {
      id: 6,
      nom: "Cocotiers Hybrides PB121",
      image: "https://images.unsplash.com/photo-1544376798-89aa6b82c970?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1544376798-89aa6b82c970?q=80&w=1200",
        "https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200"
      ],
      prix: 2000,
      prixAvant: null,
      recolte: "4 à 6 ans",
      rendement: "150 noix/an",
      categorie: "Industriels",
      description: "Hybrides à croissance rapide. Production de coprah de qualité supérieure pour l'huile et la noix de coco.",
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
      temperatureMin: "20°C"
    },
    {
      id: 7,
      nom: "Papayers Solo",
      image: "https://images.unsplash.com/photo-1617112848923-cc2234396a8d?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1617112848923-cc2234396a8d?q=80&w=1200",
        "https://images.unsplash.com/photo-1526317625008-45905b9c3d8e?q=80&w=1200"
      ],
      prix: 800,
      prixAvant: 1000,
      recolte: "6 à 9 mois",
      rendement: "80 fruits/an",
      categorie: "Fruitiers",
      description: "Variété hermaphrodite autofertile. Production continue avec fruits de 1-2 kg. Cycle le plus court du marché.",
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
      temperatureMin: "18°C"
    },
    {
      id: 8,
      nom: "Anacardiers Améliorés",
      image: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1599599810694-b5b37304c041?q=80&w=1200",
        "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=1200"
      ],
      prix: 1800,
      prixAvant: 2200,
      recolte: "3 à 4 ans",
      rendement: "15 kg noix/an",
      categorie: "Industriels",
      description: "Greffés pour résistance aux maladies. Pomme et noix de haute qualité pour l'export vers l'Inde et le Vietnam.",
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
      temperatureMin: "20°C"
    },
    {
      id: 9,
      nom: "Citronniers Meyer",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200",
        "https://images.unsplash.com/photo-1568569350062-ebfa3cb195df?q=80&w=1200"
      ],
      prix: 1200,
      prixAvant: null,
      recolte: "1 à 2 ans",
      rendement: "50 kg/an",
      categorie: "Agrumes",
      description: "Hybride orange-citron, plus résistant au froid. Parfait pour jus et cuisine. Arôme unique et subtil.",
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
      temperatureMin: "10°C"
    },
    {
      id: 10,
      nom: "Safoutiers (Prunier Africain)",
      image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
        "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200"
      ],
      prix: 2200,
      prixAvant: 2600,
      recolte: "4 à 5 ans",
      rendement: "200 fruits/an",
      categorie: "Fruitiers",
      description: "Arbre fruitier indigène très nutritif. Fruit à consistance huileuse, riche en vitamines A et C. Marché local fort.",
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
      temperatureMin: "18°C"
    },
    {
      id: 11,
      nom: "Goyaviers Feuille de Laurier",
      image: "https://images.unsplash.com/photo-1537640538965-1756cd58090e?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1537640538965-1756cd58090e?q=80&w=1200",
        "https://images.unsplash.com/photo-1537640538965-1756cd58090e?q=80&w=1200"
      ],
      prix: 1500,
      prixAvant: null,
      recolte: "2 à 3 ans",
      rendement: "30 kg/an",
      categorie: "Fruitiers",
      description: "Feuilles utilisées en cuisine et fruits riches en antioxydants. Croissance vigoureuse et résistance exceptionnelle.",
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
      temperatureMin: "15°C"
    },
    {
      id: 12,
      nom: "Corossoliers Graviola",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200",
        "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200"
      ],
      prix: 1600,
      prixAvant: 1900,
      recolte: "3 à 4 ans",
      rendement: "50 fruits/an",
      categorie: "Fruitiers",
      description: "Fruit exotique à forte demande médicinale. Chair blanche crémeuse et parfumée. Marché européen en expansion.",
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
      temperatureMin: "20°C"
    },
    {
      id: 13,
      nom: "Pommiers Anna Tropical",
      image: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=1200",
        "https://images.unsplash.com/photo-1568702846914-96b305d2uj2b?q=80&w=1200"
      ],
      prix: 2800,
      prixAvant: 3200,
      recolte: "2 à 3 ans",
      rendement: "80 kg/an",
      categorie: "Fruitiers",
      description: "Variété adaptée aux tropiques. Pommes croquantes et sucrées, résistantes aux maladies. Niche premium.",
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
      temperatureMin: "12°C"
    },
    {
      id: 14,
      nom: "Cacaoyers Forastero",
      image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=1200",
        "https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=1200"
      ],
      prix: 1200,
      prixAvant: null,
      recolte: "3 à 5 ans",
      rendement: "1 tonne fèves/ha",
      categorie: "Industriels",
      description: "Variété robuste pour chocolat de qualité. Requiert ombre partielle et humidité. Marché du cacao en forte croissance.",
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
      temperatureMin: "18°C"
    },
    {
      id: 15,
      nom: "Grenadiers Rouge Wonderful",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=1200",
        "https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200"
      ],
      prix: 2000,
      prixAvant: 2400,
      recolte: "2 à 3 ans",
      rendement: "100 fruits/an",
      categorie: "Fruitiers",
      description: "Grenades juteuses et antioxydantes. Très demandées pour jus, cosmétiques et pharmaceutique. Haute valeur ajoutée.",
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
      temperatureMin: "15°C"
    }
  ];

  useEffect(() => {
    localStorage.setItem('pati_panier', JSON.stringify(panier));
  }, [panier]);

  useEffect(() => {
    localStorage.setItem('pati_favoris', JSON.stringify(favoris));
  }, [favoris]);

  useEffect(() => {
    localStorage.setItem('pati_mode_sombre', modeSombre);
  }, [modeSombre]);

  useEffect(() => {
    localStorage.setItem('pati_avis', JSON.stringify(avisProduit));
  }, [avisProduit]);

  useEffect(() => {
    localStorage.setItem('pati_alertes_stock', JSON.stringify(alertesStock));
  }, [alertesStock]);

  const montrerNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const ajouterAuPanier = useCallback((produit, qt = 1) => {
    setPanier((precedent) => {
      const existe = precedent.find((p) => p.id === produit.id);
      if (existe) {
        montrerNotification(`${produit.nom} quantité mise à jour !`);
        return precedent.map((p) =>
          p.id === produit.id ? { ...p, qt: p.qt + qt } : p
        );
      }
      montrerNotification(`${produit.nom} ajouté au panier !`);
      return [...precedent, { ...produit, qt }];
    });
  }, [montrerNotification]);

  const retirerDuPanier = useCallback((id) => {
    setPanier((precedent) => {
      const produit = precedent.find(p => p.id === id);
      if (produit) montrerNotification(`${produit.nom} retiré du panier`);
      return precedent.filter((p) => p.id !== id);
    });
  }, [montrerNotification]);

  const modifierQuantitePanier = useCallback((id, nouvelleQt) => {
    if (nouvelleQt < 1) {
      retirerDuPanier(id);
      return;
    }
    setPanier((precedent) =>
      precedent.map((p) => (p.id === id ? { ...p, qt: nouvelleQt } : p))
    );
  }, [retirerDuPanier]);

  const viderPanier = useCallback(() => {
    setPanier([]);
    montrerNotification('Panier vidé');
  }, [montrerNotification]);

  const totalArticles = panier.reduce((a, b) => a + b.qt, 0);
  const totalPanier = panier.reduce((a, b) => a + b.prix * b.qt, 0);
  const economieTotale = panier.reduce((a, b) => a + ((b.prixAvant || b.prix) - b.prix) * b.qt, 0);

  const toggleFavori = useCallback((id) => {
    setFavoris(prev => {
      const existe = prev.includes(id);
      const produit = produits.find(p => p.id === id);
      if (existe) {
        montrerNotification(`${produit.nom} retiré des favoris`);
        return prev.filter(f => f !== id);
      }
      montrerNotification(`${produit.nom} ajouté aux favoris ❤️`);
      return [...prev, id];
    });
  }, [montrerNotification]);

  const toggleComparaison = useCallback((id) => {
    setComparaison(prev => {
      const existe = prev.includes(id);
      if (existe) return prev.filter(c => c !== id);
      if (prev.length >= 3) {
        montrerNotification('Maximum 3 produits comparables', 'warning');
        return prev;
      }
      montrerNotification('Produit ajouté à la comparaison');
      return [...prev, id];
    });
  }, [montrerNotification]);

  // NOUVEAU: Partage social
  const partagerProduit = (produit, plateforme) => {
    const texte = `Découvrez ${produit.nom} chez Pati Pépinière ! ${produit.prix.toLocaleString()} FCFA — ${produit.description.substring(0, 100)}...`;
    const url = typeof window !== 'undefined' ? window.location.href : '';

    let shareUrl = '';
    switch(plateforme) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(texte + ' ' + url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(texte)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(texte)}&url=${encodeURIComponent(url)}`;
        break;
      default:
        if (navigator.share) {
          navigator.share({ title: produit.nom, text: texte, url });
          return;
        }
    }
    if (shareUrl) window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  // NOUVEAU: Newsletter
  const inscrireNewsletter = (e) => {
    e.preventDefault();
    if (!emailNewsletter || !emailNewsletter.includes('@')) {
      montrerNotification('Veuillez entrer un email valide', 'error');
      return;
    }
    setNewsletterInscrit(true);
    localStorage.setItem('pati_newsletter', 'true');
    montrerNotification('Inscription newsletter confirmée ! 📧');
    setEmailNewsletter('');
  };

  // NOUVEAU: Alertes stock
  const toggleAlerteStock = (produitId) => {
    setAlertesStock(prev => {
      const existe = prev.includes(produitId);
      const produit = produits.find(p => p.id === produitId);
      if (existe) {
        montrerNotification(`Alerte stock désactivée pour ${produit.nom}`);
        return prev.filter(id => id !== produitId);
      }
      montrerNotification(`Vous serez alerté quand ${produit.nom} revient en stock !`);
      return [...prev, produitId];
    });
  };

  // NOUVEAU: Avis clients
  const soumettreAvis = (produitId) => {
    if (!nouvelAvis.nom || !nouvelAvis.commentaire) {
      montrerNotification('Veuillez remplir tous les champs', 'error');
      return;
    }
    const avis = {
      id: Date.now(),
      ...nouvelAvis,
      date: new Date().toLocaleDateString('fr-FR'),
      produitId
    };
    setAvisProduit(prev => ({
      ...prev,
      [produitId]: [...(prev[produitId] || []), avis]
    }));
    setNouvelAvis({ nom: "", note: 5, commentaire: "" });
    setModalAvis(null);
    montrerNotification('Avis publié avec succès ! ⭐');
  };

  const produitsCompares = produits.filter(p => comparaison.includes(p.id));

  const categories = ["Tous", ...new Set(produits.map(p => p.categorie))];

  const produitsFiltres = produits
    .filter(p => categorieFiltre === "Tous" || p.categorie === categorieFiltre)
    .filter(p => p.prix <= prixMax)
    .filter(p => p.nom.toLowerCase().includes(recherche.toLowerCase()) || 
                 p.description.toLowerCase().includes(recherche.toLowerCase()) ||
                 p.tags.some(t => t.toLowerCase().includes(recherche.toLowerCase())))
    .sort((a, b) => {
      switch(tri) {
        case 'prix-asc': return a.prix - b.prix;
        case 'prix-desc': return b.prix - a.prix;
        case 'recolte': return a.recolte.localeCompare(b.recolte);
        case 'notation': return b.notation - a.notation;
        default: return a.nom.localeCompare(b.nom);
      }
    });

  const totalPages = Math.ceil(produitsFiltres.length / produitsParPage);
  const produitsPagines = produitsFiltres.slice((pageActuelle - 1) * produitsParPage, pageActuelle * produitsParPage);

  const totalCalcule = quantite * produits[produitCalcSelectionne].prix;
  const beneficeEstime = quantite * produits[produitCalcSelectionne].prix * 3;

  const gererChangementQuantite = (e) => {
    const val = parseInt(e.target.value, 10);
    setQuantite(isNaN(val) || val < 1 ? 1 : Math.min(val, 1000));
  };

  const envoyerCommande = () => {
    if (etapeCommande === 0) {
      setPanierOuvert(true);
      setEtapeCommande(1);
      return;
    }

    if (!infosClient.nom || !infosClient.telephone) {
      montrerNotification('Veuillez remplir tous les champs obligatoires', 'error');
      return;
    }

    setChargement(true);

    const msg = panier
      .map((i) => `• ${i.nom} x${i.qt} = ${(i.prix * i.qt).toLocaleString()} FCFA`)
      .join("%0A");

    const total = `%0A%0A*Total : ${totalPanier.toLocaleString()} FCFA*%0A%0A`;
    const client = `*Client :* ${infosClient.prenom} ${infosClient.nom}%0A📞 ${infosClient.telephone}%0A✉️ ${infosClient.email || 'Non fourni'}%0A📍 ${infosClient.ville}, ${infosClient.pays}%0A🏠 ${infosClient.adresse}%0A📝 ${infosClient.notes || 'Aucune note'}`;

    setTimeout(() => {
      setChargement(false);
      setEtapeCommande(2);
      window.open(
        `https://wa.me/${numeroWhatsapp}?text=🌱 *NOUVELLE COMMANDE PATI PÉPINIÈRE*%0A%0A${msg}${total}${client}`,
        "_blank",
        "noopener,noreferrer"
      );
    }, 1500);
  };

  const reinitialiserCommande = () => {
    setEtapeCommande(0);
    setInfosClient({ nom: "", prenom: "", telephone: "", email: "", pays: "Bénin", ville: "", adresse: "", notes: "" });
  };

  const statistiques = [
    { valeur: "15000+", libelle: "Plants vendus", icone: "🌱" },
    { valeur: "500+", libelle: "Clients satisfaits", icone: "👥" },
    { valeur: "15", libelle: "Variétés premium", icone: "🌿" },
    { valeur: "12", libelle: "Pays livrés", icone: "🌍" },
    { valeur: "98%", libelle: "Taux de survie", icone: "💚" },
    { valeur: "24/7", libelle: "Support client", icone: "📞" },
  ];

  const temoignages = [
    { texte: "Les plants sont arrivés en parfait état à Abidjan. Qualité exceptionnelle et service rapide. Je recommande vivement !", auteur: "Kouamé A.", pays: "Côte d'Ivoire", note: 5, avatar: "K" },
    { texte: "J'ai planté 50 avocatiers Hass il y a 2 ans. Déjà en production ! Merci Pati Pépinière pour votre expertise.", auteur: "Marie D.", pays: "Bénin", note: 5, avatar: "M" },
    { texte: "Livraison internationale impeccable. Emballage professionnel et plants vigoureux. À refaire sans hésiter.", auteur: "Paul M.", pays: "Togo", note: 5, avatar: "P" },
    { texte: "Le meilleur rapport qualité-prix du marché. Le guide de plantation inclus est très détaillé et utile.", auteur: "Issa K.", pays: "Burkina Faso", note: 5, avatar: "I" },
  ];

  const faqs = [
    { q: "Comment garantissez-vous la survie des plants ?", r: "Tous nos plants sont produits avec des techniques de greffage certifiées et accompagnés d'un guide de plantation détaillé. Nous garantissons un taux de survie de 98% avec suivi gratuit pendant 6 mois." },
    { q: "Quels sont les délais de livraison ?", r: "Livraison nationale (Bénin) : 24-48h. Internationale : 3-7 jours ouvrés selon le pays. Toutes les commandes sont expédiées avec emballage spécialisé et suivi en temps réel." },
    { q: "Proposez-vous des conseils agricoles ?", r: "Absolument ! Notre équipe d'ingénieurs agronomes accompagne chaque client dans le choix des variétés adaptées à son sol et son climat. Consultation gratuite via WhatsApp ou appel vidéo." },
    { q: "Quels modes de paiement acceptez-vous ?", r: "Mobile Money (MTN MoMo, Moov Money), virement bancaire, Western Union, et paiement à la livraison pour le Bénin. Paiement sécurisé et traçable." },
    { q: "Les plants sont-ils certifiés ?", r: "Oui, tous nos plants sont certifiés par le Ministère de l'Agriculture du Bénin et accompagnés d'un certificat phytosanitaire international pour l'export." },
    { q: "Y a-t-il une garantie ?", r: "Nous offrons une garantie de remplacement de 30 jours si le plant ne reprend pas, sous réserve du respect de notre guide de plantation. Votre réussite est notre priorité." },
  ];

  const avantages = [
    { titre: "Plants Certifiés", desc: "Certification phytosanitaire et traçabilité complète de chaque plant", icone: "✅" },
    { titre: "Expertise Agronomique", desc: "Conseils personnalisés par nos ingénieurs agronomes diplômés", icone: "🎓" },
    { titre: "Garantie Survie 98%", desc: "Guide de plantation inclus + suivi gratuit pendant 6 mois", icone: "🛡️" },
    { titre: "Livraison Express", desc: "Emballage spécialisé et suivi en temps réel dans 12 pays", icone: "🚚" },
  ];

  const paysLivraison = ["Bénin", "Côte d'Ivoire", "Togo", "Ghana", "Nigeria", "Burkina Faso", "Mali", "Sénégal", "Cameroun", "Gabon", "RDC", "Niger"];

  const difficulteCouleur = {
    "Facile": "text-green-600 bg-green-100",
    "Moyenne": "text-yellow-600 bg-yellow-100",
    "Difficile": "text-red-600 bg-red-100"
  };

  // NOUVEAU: Guide entretien
  const etapesGuide = [
    { titre: "Choisir le bon emplacement", description: "Assurez-vous que le sol est bien drainé et que l'exposition correspond aux besoins de la plante.", icone: "📍" },
    { titre: "Préparer le trou de plantation", description: "Creusez un trou 2x plus large que la motte. Mélangez le sol avec du compost.", icone: "⛏️" },
    { titre: "Planter avec soin", description: "Déposez la plante au même niveau que dans le pot. Tassez doucement le sol autour.", icone: "🌱" },
    { titre: "Arroser abondamment", description: "Premier arrosage copieux pour éliminer les poches d'air. Maintenez l'humidité les 2 premières semaines.", icone: "💧" },
    { titre: "Pailler le sol", description: "Ajoutez une couche de paillage pour conserver l'humidité et limiter les mauvaises herbes.", icone: "🍂" },
    { titre: "Surveiller et entretenir", description: "Observez régulièrement. Taillez si nécessaire. Fertilisez selon les recommandations.", icone: "👀" }
  ];

  const ouvrirGalerie = (produit, index = 0) => {
    setGalerieSelectionnee(produit);
    setImageGalerieIndex(index);
  };

  const fermerGalerie = () => {
    setGalerieSelectionnee(null);
    setImageGalerieIndex(0);
  };

  const imageSuivante = () => {
    if (galerieSelectionnee) {
      setImageGalerieIndex((prev) => (prev + 1) % galerieSelectionnee.images.length);
    }
  };

  const imagePrecedente = () => {
    if (galerieSelectionnee) {
      setImageGalerieIndex((prev) => (prev - 1 + galerieSelectionnee.images.length) % galerieSelectionnee.images.length);
    }
  };

  const theme = modeSombre ? 'dark' : 'light';
  const bgMain = modeSombre ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900';
  const bgCard = modeSombre ? 'bg-gray-800 text-white' : 'bg-white text-gray-900';
  const bgHeader = modeSombre ? 'bg-gray-800' : 'bg-white';
  const textMuted = modeSombre ? 'text-gray-400' : 'text-gray-500';
  const borderColor = modeSombre ? 'border-gray-700' : 'border-gray-200';
  const inputBg = modeSombre ? 'bg-gray-700 text-white border-gray-600' : 'bg-white text-gray-900 border-gray-300';

  return (
    <div className={`min-h-screen ${bgMain} transition-colors duration-300`}>
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 ${
          notification.type === 'error' ? 'bg-red-500 text-white' :
          notification.type === 'warning' ? 'bg-yellow-500 text-white' :
          'bg-green-600 text-white'
        }`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <header className={`${bgHeader} shadow-md sticky top-0 z-40 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🌱</span>
              <h1 className="text-xl font-bold text-green-700">Pati Pépinière</h1>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <a href="#catalogue" className="hover:text-green-600 transition">Catalogue</a>
              <a href="#calculateur" className="hover:text-green-600 transition">Calculateur</a>
              <a href="#guide" className="hover:text-green-600 transition">Guide</a>
              <a href="#apropos" className="hover:text-green-600 transition">À propos</a>
            </nav>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setModeSombre(!modeSombre)}
                className={`p-2 rounded-full ${modeSombre ? 'bg-gray-700 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}
                title={modeSombre ? 'Mode clair' : 'Mode sombre'}
              >
                {modeSombre ? '☀️' : '🌙'}
              </button>

              <button
                onClick={() => setModalComparaison(true)}
                className="relative p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
              >
                ⚖️
                {comparaison.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {comparaison.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setPanierOuvert(true)}
                className="relative p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
              >
                🛒
                {totalArticles > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalArticles}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMenuMobileOuvert(!menuMobileOuvert)}
                className="md:hidden p-2 rounded-lg bg-gray-100"
              >
                {menuMobileOuvert ? '✕' : '☰'}
              </button>
            </div>
          </div>

          {menuMobileOuvert && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <a href="#catalogue" className="block py-2 hover:text-green-600">Catalogue</a>
              <a href="#calculateur" className="block py-2 hover:text-green-600">Calculateur</a>
              <a href="#guide" className="block py-2 hover:text-green-600">Guide</a>
              <a href="#apropos" className="block py-2 hover:text-green-600">À propos</a>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Plants de qualité pour un avenir verdoyant 🌿</h2>
          <p className="text-xl mb-8 text-green-100">Pépinière spécialisée en plants fruitiers et agricoles au Bénin</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#catalogue" className="inline-block bg-white text-green-800 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition">
              Découvrir le catalogue
            </a>
            <button
              onClick={() => setGuideOuvert(true)}
              className="inline-block bg-green-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition border border-green-500"
            >
              📖 Guide de plantation
            </button>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className={`py-12 ${bgHeader}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statistiques.slice(0, 4).map((stat, idx) => (
              <div key={idx} className={`text-center p-6 rounded-xl ${bgCard} shadow-md`}>
                <div className="text-3xl mb-2">{stat.icone}</div>
                <div className="text-2xl font-bold text-green-600">{stat.valeur}</div>
                <div className={`${textMuted}`}>{stat.libelle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculateur */}
      <section id="calculateur" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold mb-6 text-center">📊 Calculateur de rendement</h3>
          <div className={`${bgCard} rounded-xl shadow-lg p-6 max-w-2xl mx-auto`}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${textMuted}`}>Produit</label>
                <select
                  value={produitCalcSelectionne}
                  onChange={(e) => setProduitCalcSelectionne(Number(e.target.value))}
                  className={`w-full px-4 py-2 rounded-lg border ${inputBg}`}
                >
                  {produits.map((p, i) => (
                    <option key={p.id} value={i}>{p.nom} — {p.prix.toLocaleString()} FCFA</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textMuted}`}>Quantité de plants</label>
                <input
                  type="number"
                  value={quantite}
                  onChange={gererChangementQuantite}
                  className={`w-full px-4 py-2 rounded-lg border ${inputBg}`}
                  min="1"
                  max="1000"
                />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div className={`p-4 rounded-lg ${modeSombre ? 'bg-gray-700' : 'bg-green-50'}`}>
                <div className="text-sm text-gray-500">Investissement</div>
                <div className="text-xl font-bold text-green-600">{totalCalcule.toLocaleString()} FCFA</div>
              </div>
              <div className={`p-4 rounded-lg ${modeSombre ? 'bg-gray-700' : 'bg-green-50'}`}>
                <div className="text-sm text-gray-500">Récolte estimée</div>
                <div className="text-xl font-bold text-green-600">{produits[produitCalcSelectionne].recolte}</div>
              </div>
              <div className={`p-4 rounded-lg ${modeSombre ? 'bg-gray-700' : 'bg-green-50'}`}>
                <div className="text-sm text-gray-500">Bénéfice estimé (×3)</div>
                <div className="text-xl font-bold text-green-600">{beneficeEstime.toLocaleString()} FCFA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold mb-6 text-center">🌿 Notre catalogue</h3>

          {/* Filtres */}
          <div className={`${bgCard} rounded-xl shadow-md p-4 mb-8`}>
            <div className="grid md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={recherche}
                onChange={(e) => { setRecherche(e.target.value); setPageActuelle(1); }}
                className={`px-4 py-2 rounded-lg border ${inputBg}`}
              />
              <select
                value={categorieFiltre}
                onChange={(e) => { setCategorieFiltre(e.target.value); setPageActuelle(1); }}
                className={`px-4 py-2 rounded-lg border ${inputBg}`}
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select
                value={tri}
                onChange={(e) => setTri(e.target.value)}
                className={`px-4 py-2 rounded-lg border ${inputBg}`}
              >
                <option value="nom">Trier par nom</option>
                <option value="prix-asc">Prix croissant</option>
                <option value="prix-desc">Prix décroissant</option>
                <option value="notation">Meilleures notes</option>
              </select>
              <div className="flex items-center space-x-2">
                <span className={`text-sm ${textMuted}`}>Max: {prixMax.toLocaleString()} FCFA</span>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={prixMax}
                  onChange={(e) => { setPrixMax(Number(e.target.value)); setPageActuelle(1); }}
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* Grille produits */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {produitsPagines.map((produit) => (
              <div key={produit.id} className={`${bgCard} rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group`}>
                <div className="relative">
                  <img
                    src={produit.image}
                    alt={produit.nom}
                    className="w-full h-48 object-cover cursor-pointer"
                    onClick={() => ouvrirGalerie(produit)}
                  />
                  {produit.prixAvant && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      -{Math.round((1 - produit.prix/produit.prixAvant) * 100)}%
                    </span>
                  )}
                  {produit.stock < 50 && (
                    <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                      Bientôt épuisé
                    </span>
                  )}
                  <div className="absolute top-2 right-2 flex flex-col space-y-2">
                    <button
                      onClick={() => toggleFavori(produit.id)}
                      className="p-2 rounded-full bg-white/80 hover:bg-white transition"
                    >
                      {favoris.includes(produit.id) ? '❤️' : '🤍'}
                    </button>
                    <button
                      onClick={() => toggleAlerteStock(produit.id)}
                      className={`p-2 rounded-full transition ${alertesStock.includes(produit.id) ? 'bg-green-500 text-white' : 'bg-white/80 hover:bg-white'}`}
                      title={alertesStock.includes(produit.id) ? 'Alerte active' : 'M'alerter en cas de retour stock'}
                    >
                      🔔
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg">{produit.nom}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${modeSombre ? 'bg-gray-700' : 'bg-gray-100'}`}>
                      {produit.categorie}
                    </span>
                  </div>
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-500">{'★'.repeat(Math.floor(produit.notation))}</span>
                    <span className={`text-sm ml-1 ${textMuted}`}>({produit.avis})</span>
                    <button
                      onClick={() => setModalAvis(produit.id)}
                      className="ml-2 text-xs text-green-600 hover:text-green-700 underline"
                    >
                      Voir avis
                    </button>
                  </div>
                  <p className={`text-sm mb-3 ${textMuted} line-clamp-2`}>{produit.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {produit.tags.map(tag => (
                      <span key={tag} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xl font-bold text-green-600">{produit.prix.toLocaleString()} FCFA</span>
                      {produit.prixAvant && (
                        <span className="text-sm text-gray-400 line-through ml-2">{produit.prixAvant.toLocaleString()} FCFA</span>
                      )}
                    </div>
                    <span className={`text-xs ${produit.stock < 50 ? 'text-red-500' : textMuted}`}>
                      Stock: {produit.stock}
                    </span>
                  </div>

                  {/* Partage social */}
                  <div className="flex justify-center space-x-2 mb-3">
                    <button onClick={() => partagerProduit(produit, 'whatsapp')} className="p-1.5 rounded-full bg-green-500 text-white text-xs hover:bg-green-600">📱</button>
                    <button onClick={() => partagerProduit(produit, 'facebook')} className="p-1.5 rounded-full bg-blue-600 text-white text-xs hover:bg-blue-700">📘</button>
                    <button onClick={() => partagerProduit(produit, 'twitter')} className="p-1.5 rounded-full bg-sky-500 text-white text-xs hover:bg-sky-600">🐦</button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => ajouterAuPanier(produit)}
                      className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium"
                    >
                      Ajouter 🛒
                    </button>
                    <button
                      onClick={() => toggleComparaison(produit.id)}
                      className={`py-2 rounded-lg border transition font-medium ${
                        comparaison.includes(produit.id)
                          ? 'bg-green-100 text-green-800 border-green-300'
                          : `${modeSombre ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-50'}`
                      }`}
                    >
                      {comparaison.includes(produit.id) ? '✓ Comparé' : 'Comparer'}
                    </button>
                  </div>
                  <button
                    onClick={() => ouvrirGalerie(produit)}
                    className="w-full mt-2 text-sm text-green-600 hover:text-green-700 font-medium"
                  >
                    Voir les détails →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              <button
                onClick={() => setPageActuelle(p => Math.max(1, p - 1))}
                disabled={pageActuelle === 1}
                className="px-4 py-2 rounded-lg border disabled:opacity-50"
              >
                ← Précédent
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPageActuelle(p)}
                  className={`px-4 py-2 rounded-lg ${
                    pageActuelle === p
                      ? 'bg-green-600 text-white'
                      : `${modeSombre ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPageActuelle(p => Math.min(totalPages, p + 1))}
                disabled={pageActuelle === totalPages}
                className="px-4 py-2 rounded-lg border disabled:opacity-50"
              >
                Suivant →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Guide de plantation */}
      <section id="guide" className={`py-12 ${bgHeader}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold mb-6 text-center">📖 Guide de plantation interactif</h3>
          <div className={`${bgCard} rounded-xl shadow-lg p-8 max-w-3xl mx-auto`}>
            <div className="flex justify-between items-center mb-6">
              <span className={`text-sm ${textMuted}`}>Étape {guideEtape + 1} sur {etapesGuide.length}</span>
              <div className="flex space-x-1">
                {etapesGuide.map((_, i) => (
                  <div key={i} className={`w-8 h-1 rounded-full ${i <= guideEtape ? 'bg-green-600' : modeSombre ? 'bg-gray-700' : 'bg-gray-200'}`} />
                ))}
              </div>
            </div>
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{etapesGuide[guideEtape].icone}</div>
              <h4 className="text-xl font-bold mb-2">{etapesGuide[guideEtape].titre}</h4>
              <p className={`${textMuted} max-w-lg mx-auto`}>{etapesGuide[guideEtape].description}</p>
            </div>
            <div className="flex justify-between">
              <button
                onClick={() => setGuideEtape(p => Math.max(0, p - 1))}
                disabled={guideEtape === 0}
                className="px-6 py-2 rounded-lg border disabled:opacity-50"
              >
                ← Précédent
              </button>
              <button
                onClick={() => setGuideEtape(p => Math.min(etapesGuide.length - 1, p + 1))}
                disabled={guideEtape === etapesGuide.length - 1}
                className="px-6 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition disabled:opacity-50"
              >
                {guideEtape === etapesGuide.length - 1 ? 'Terminé ✅' : 'Suivant →'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className={`py-12 ${bgHeader}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Pourquoi choisir Pati Pépinière ?</h3>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div className={`p-6 rounded-xl ${bgCard} shadow-md`}>
              <div className="text-4xl mb-4">🌱</div>
              <h4 className="font-bold text-lg mb-2">Plants certifiés</h4>
              <p className={textMuted}>Tous nos plants sont sélectionnés et contrôlés pour garantir la meilleure qualité et un taux de survie optimal.</p>
            </div>
            <div className={`p-6 rounded-xl ${bgCard} shadow-md`}>
              <div className="text-4xl mb-4">🚚</div>
              <h4 className="font-bold text-lg mb-2">Livraison partout au Bénin</h4>
              <p className={textMuted}>Nous livrons vos plants dans les meilleures conditions pour préserver leur santé pendant le transport.</p>
            </div>
            <div className={`p-6 rounded-xl ${bgCard} shadow-md`}>
              <div className="text-4xl mb-4">📞</div>
              <h4 className="font-bold text-lg mb-2">Conseil personnalisé</h4>
              <p className={textMuted}>Notre équipe d'experts vous accompagne dans le choix des variétés adaptées à votre sol et votre climat.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className={`py-12 ${modeSombre ? 'bg-green-900' : 'bg-green-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-4xl mb-4">📧</div>
          <h3 className="text-2xl font-bold mb-2">Restez informé</h3>
          <p className={`mb-6 ${textMuted}`}>Recevez nos offres, nouveautés et conseils de jardinage</p>

          {newsletterInscrit ? (
            <div className={`inline-flex items-center px-6 py-3 rounded-lg ${modeSombre ? 'bg-green-800' : 'bg-green-100'} text-green-700`}>
              ✅ Vous êtes inscrit à notre newsletter !
            </div>
          ) : (
            <form onSubmit={inscrireNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                value={emailNewsletter}
                onChange={(e) => setEmailNewsletter(e.target.value)}
                className={`flex-1 px-4 py-3 rounded-lg border ${inputBg}`}
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
              >
                S'inscrire
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className={`${modeSombre ? 'bg-gray-800' : 'bg-green-800'} text-white py-12`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">🌱</span>
                <h4 className="text-xl font-bold">Pati Pépinière</h4>
              </div>
              <p className="text-green-200">Votre partenaire pour un agriculture prospère et durable au Bénin.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-green-200">📞 +229 68 99 57 90</p>
              <p className="text-green-200">📍 Bénin</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Horaires</h4>
              <p className="text-green-200">Lun - Sam: 7h - 18h</p>
              <p className="text-green-200">Dimanche: Sur rendez-vous</p>
            </div>
          </div>
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-300">
            © 2024 Pati Pépinière. Tous droits réservés.
          </div>
        </div>
      </footer>

      {/* Panier Slide-over */}
      {panierOuvert && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setPanierOuvert(false)} />
          <div className={`absolute right-0 top-0 h-full w-full max-w-md ${bgCard} shadow-xl overflow-y-auto`}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">🛒 Votre panier</h3>
                <button onClick={() => setPanierOuvert(false)} className="text-2xl hover:text-red-500">✕</button>
              </div>

              {panier.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛒</div>
                  <p className={textMuted}>Votre panier est vide</p>
                  <button
                    onClick={() => setPanierOuvert(false)}
                    className="mt-4 text-green-600 hover:text-green-700 font-medium"
                  >
                    Continuer les achats →
                  </button>
                </div>
              ) : (
                <>
                  {etapeCommande === 0 && (
                    <>
                      <div className="space-y-4 mb-6">
                        {panier.map((item) => (
                          <div key={item.id} className={`flex items-center space-x-4 p-3 rounded-lg ${modeSombre ? 'bg-gray-700' : 'bg-gray-50'}`}>
                            <img src={item.image} alt={item.nom} className="w-16 h-16 object-cover rounded-lg" />
                            <div className="flex-1">
                              <h4 className="font-medium text-sm">{item.nom}</h4>
                              <p className="text-green-600 font-bold">{(item.prix * item.qt).toLocaleString()} FCFA</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <button
                                  onClick={() => modifierQuantitePanier(item.id, item.qt - 1)}
                                  className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm"
                                >-</button>
                                <span className="text-sm font-medium">{item.qt}</span>
                                <button
                                  onClick={() => modifierQuantitePanier(item.id, item.qt + 1)}
                                  className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm"
                                >+</button>
                              </div>
                            </div>
                            <button
                              onClick={() => retirerDuPanier(item.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              🗑️
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className={`border-t ${borderColor} pt-4 mb-4`}>
                        <div className="flex justify-between mb-2">
                          <span>Sous-total</span>
                          <span className="font-bold">{totalPanier.toLocaleString()} FCFA</span>
                        </div>
                        {economieTotale > 0 && (
                          <div className="flex justify-between mb-2 text-green-600">
                            <span>Économie</span>
                            <span>-{economieTotale.toLocaleString()} FCFA</span>
                          </div>
                        )}
                        <div className="flex justify-between text-xl font-bold border-t border-gray-300 pt-2">
                          <span>Total</span>
                          <span className="text-green-600">{totalPanier.toLocaleString()} FCFA</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <button
                          onClick={envoyerCommande}
                          className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition"
                        >
                          Commander via WhatsApp 📱
                        </button>
                        <button
                          onClick={viderPanier}
                          className="w-full border border-red-300 text-red-500 py-2 rounded-lg hover:bg-red-50 transition"
                        >
                          Vider le panier
                        </button>
                      </div>
                    </>
                  )}

                  {etapeCommande === 1 && (
                    <div className="space-y-4">
                      <h4 className="font-bold text-lg">📋 Vos informations</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Prénom"
                          value={infosClient.prenom}
                          onChange={(e) => setInfosClient({...infosClient, prenom: e.target.value})}
                          className={`px-3 py-2 rounded-lg border ${inputBg}`}
                        />
                        <input
                          type="text"
                          placeholder="Nom *"
                          value={infosClient.nom}
                          onChange={(e) => setInfosClient({...infosClient, nom: e.target.value})}
                          className={`px-3 py-2 rounded-lg border ${inputBg}`}
                        />
                      </div>
                      <input
                        type="tel"
                        placeholder="Téléphone *"
                        value={infosClient.telephone}
                        onChange={(e) => setInfosClient({...infosClient, telephone: e.target.value})}
                        className={`w-full px-3 py-2 rounded-lg border ${inputBg}`}
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        value={infosClient.email}
                        onChange={(e) => setInfosClient({...infosClient, email: e.target.value})}
                        className={`w-full px-3 py-2 rounded-lg border ${inputBg}`}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Pays"
                          value={infosClient.pays}
                          onChange={(e) => setInfosClient({...infosClient, pays: e.target.value})}
                          className={`px-3 py-2 rounded-lg border ${inputBg}`}
                        />
                        <input
                          type="text"
                          placeholder="Ville"
                          value={infosClient.ville}
                          onChange={(e) => setInfosClient({...infosClient, ville: e.target.value})}
                          className={`px-3 py-2 rounded-lg border ${inputBg}`}
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Adresse de livraison"
                        value={infosClient.adresse}
                        onChange={(e) => setInfosClient({...infosClient, adresse: e.target.value})}
                        className={`w-full px-3 py-2 rounded-lg border ${inputBg}`}
                      />
                      <textarea
                        placeholder="Notes (optionnel)"
                        value={infosClient.notes}
                        onChange={(e) => setInfosClient({...infosClient, notes: e.target.value})}
                        className={`w-full px-3 py-2 rounded-lg border ${inputBg}`}
                        rows="3"
                      />
                      <div className="flex space-x-3">
                        <button
                          onClick={() => setEtapeCommande(0)}
                          className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition"
                        >
                          ← Retour
                        </button>
                        <button
                          onClick={envoyerCommande}
                          disabled={chargement}
                          className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:opacity-50"
                        >
                          {chargement ? 'Envoi...' : 'Confirmer ✅'}
                        </button>
                      </div>
                    </div>
                  )}

                  {etapeCommande === 2 && (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">✅</div>
                      <h4 className="text-xl font-bold mb-2">Commande envoyée !</h4>
                      <p className={`mb-6 ${textMuted}`}>Redirection vers WhatsApp...</p>
                      <button
                        onClick={reinitialiserCommande}
                        className="text-green-600 hover:text-green-700 font-medium"
                      >
                        Nouvelle commande
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Comparaison */}
      {modalComparaison && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setModalComparaison(false)} />
          <div className={`absolute inset-4 md:inset-12 ${bgCard} rounded-xl shadow-xl overflow-y-auto`}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">⚖️ Comparaison ({produitsCompares.length}/3)</h3>
                <button onClick={() => setModalComparaison(false)} className="text-2xl hover:text-red-500">✕</button>
              </div>

              {produitsCompares.length === 0 ? (
                <div className="text-center py-12">
                  <p className={textMuted}>Aucun produit à comparer</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={`border-b ${borderColor}`}>
                        <th className="text-left p-3">Critère</th>
                        {produitsCompares.map(p => (
                          <th key={p.id} className="p-3 text-center min-w-[150px]">
                            <img src={p.image} alt={p.nom} className="w-20 h-20 object-cover rounded-lg mx-auto mb-2" />
                            <div className="font-bold text-sm">{p.nom}</div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {['prix', 'recolte', 'rendement', 'stock', 'notation', 'difficulte', 'exposition'].map(critere => (
                        <tr key={critere} className={`border-b ${borderColor}`}>
                          <td className="p-3 font-medium capitalize">{critere}</td>
                          {produitsCompares.map(p => (
                            <td key={p.id} className="p-3 text-center">
                              {critere === 'prix' ? `${p[critere].toLocaleString()} FCFA` : p[critere]}
                            </td>
                          ))}
                        </tr>
                      ))}
                      <tr>
                        <td className="p-3 font-medium">Action</td>
                        {produitsCompares.map(p => (
                          <td key={p.id} className="p-3 text-center">
                            <button
                              onClick={() => toggleComparaison(p.id)}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              Retirer
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Avis Clients */}
      {modalAvis && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setModalAvis(null)} />
          <div className={`absolute inset-4 md:inset-12 ${bgCard} rounded-xl shadow-xl overflow-y-auto`}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">
                  ⭐ Avis clients — {produits.find(p => p.id === modalAvis)?.nom}
                </h3>
                <button onClick={() => setModalAvis(null)} className="text-2xl hover:text-red-500">✕</button>
              </div>

              {/* Liste des avis existants */}
              <div className="mb-8">
                <h4 className="font-bold mb-4">Avis ({(avisProduit[modalAvis] || []).length})</h4>
                {(avisProduit[modalAvis] || []).length === 0 ? (
                  <p className={`${textMuted} text-center py-8`}>Soyez le premier à donner votre avis !</p>
                ) : (
                  <div className="space-y-4">
                    {(avisProduit[modalAvis] || []).map(avis => (
                      <div key={avis.id} className={`p-4 rounded-lg ${modeSombre ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold">{avis.nom}</span>
                            <span className="text-yellow-500">{'★'.repeat(avis.note)}</span>
                          </div>
                          <span className={`text-xs ${textMuted}`}>{avis.date}</span>
                        </div>
                        <p className="text-sm">{avis.commentaire}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Formulaire nouvel avis */}
              <div className={`p-4 rounded-lg ${modeSombre ? 'bg-gray-700' : 'bg-green-50'}`}>
                <h4 className="font-bold mb-4">Donner votre avis</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Votre nom"
                    value={nouvelAvis.nom}
                    onChange={(e) => setNouvelAvis({...nouvelAvis, nom: e.target.value})}
                    className={`w-full px-3 py-2 rounded-lg border ${inputBg}`}
                  />
                  <div className="flex items-center space-x-2">
                    <span>Note:</span>
                    {[1,2,3,4,5].map(n => (
                      <button
                        key={n}
                        onClick={() => setNouvelAvis({...nouvelAvis, note: n})}
                        className={`text-xl ${n <= nouvelAvis.note ? 'text-yellow-500' : 'text-gray-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <textarea
                    placeholder="Votre commentaire..."
                    value={nouvelAvis.commentaire}
                    onChange={(e) => setNouvelAvis({...nouvelAvis, commentaire: e.target.value})}
                    className={`w-full px-3 py-2 rounded-lg border ${inputBg}`}
                    rows="3"
                  />
                  <button
                    onClick={() => soumettreAvis(modalAvis)}
                    className="w-full bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700 transition"
                  >
                    Publier mon avis ⭐
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Galerie */}
      {galerieSelectionnee && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
          <button
            onClick={fermerGalerie}
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
          >
            ✕
          </button>
          <button
            onClick={imagePrecedente}
            className="absolute left-4 text-white text-4xl hover:text-gray-300"
          >
            ←
          </button>
          <div className="max-w-4xl max-h-[80vh]">
            <img
              src={galerieSelectionnee.images[imageGalerieIndex]}
              alt={galerieSelectionnee.nom}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-center text-white mt-4">
              <p className="font-bold">{galerieSelectionnee.nom}</p>
              <p className="text-sm text-gray-300">
                {imageGalerieIndex + 1} / {galerieSelectionnee.images.length}
              </p>
            </div>
          </div>
          <button
            onClick={imageSuivante}
            className="absolute right-4 text-white text-4xl hover:text-gray-300"
          >
            →
          </button>
        </div>
      )}

      {/* Modal Guide de plantation */}
      {guideOuvert && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setGuideOuvert(false)} />
          <div className={`absolute inset-4 md:inset-12 ${bgCard} rounded-xl shadow-xl overflow-y-auto`}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">📖 Guide de plantation complet</h3>
                <button onClick={() => setGuideOuvert(false)} className="text-2xl hover:text-red-500">✕</button>
              </div>
              <div className="space-y-6">
                {etapesGuide.map((etape, i) => (
                  <div key={i} className={`flex items-start space-x-4 p-4 rounded-lg ${i === guideEtape ? (modeSombre ? 'bg-green-900' : 'bg-green-50') : ''}`}>
                    <div className="text-3xl">{etape.icone}</div>
                    <div>
                      <h4 className="font-bold text-lg">{i + 1}. {etape.titre}</h4>
                      <p className={textMuted}>{etape.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button
                  onClick={() => setGuideOuvert(false)}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
                >
                  J'ai compris ! 🌱
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
