"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import {
  products,
  WHATSAPP_NUMBER,
  INITIAL_CLIENT_INFO,
  genererNumeroFacture,
  type Product,
  type CartItem,
  type ClientInfo,
  type Review,
  type Invoice,
  type AppNotification,
  type NotificationType,
} from "@/lib/data";

interface StoreContextType {
  // Panier
  panier: CartItem[];
  totalArticles: number;
  totalPanier: number;
  economieTotale: number;
  ajouterAuPanier: (produit: Product, qt?: number) => void;
  retirerDuPanier: (id: number) => void;
  modifierQuantitePanier: (id: number, nouvelleQt: number) => void;
  viderPanier: () => void;

  // Favoris / comparaison / alertes
  favoris: number[];
  toggleFavori: (id: number) => void;
  comparaison: number[];
  toggleComparaison: (id: number) => void;
  alertesStock: number[];
  toggleAlerteStock: (id: number) => void;

  // Avis
  avisProduit: Record<number, Review[]>;
  soumettreAvis: (produitId: number, avis: Omit<Review, "id" | "date" | "produitId">) => boolean;

  // Newsletter
  newsletterInscrit: boolean;
  inscrireNewsletter: (email: string) => void;

  // Notifications
  notification: AppNotification | null;
  montrerNotification: (message: string, type?: NotificationType) => void;

  // Commande
  infosClient: ClientInfo;
  setInfosClient: (infos: ClientInfo) => void;
  etapeCommande: number;
  setEtapeCommande: (etape: number) => void;
  chargement: boolean;
  envoyerCommande: () => void;
  reinitialiserCommande: () => void;

  // Facturation
  factures: Invoice[];
  numeroFacture: string;
  dateFacture: string;

  // Overlays
  panierOuvert: boolean;
  setPanierOuvert: (v: boolean) => void;
  comparaisonOuverte: boolean;
  setComparaisonOuverte: (v: boolean) => void;
  avisProduitId: number | null;
  setAvisProduitId: (v: number | null) => void;
  galerieProduit: Product | null;
  galerieIndex: number;
  ouvrirGalerie: (produit: Product, index?: number) => void;
  fermerGalerie: () => void;
  imageSuivante: () => void;
  imagePrecedente: () => void;
  guideOuvert: boolean;
  setGuideOuvert: (v: boolean) => void;
  factureVisible: boolean;
  setFactureVisible: (v: boolean) => void;
  historiqueOuvert: boolean;
  setHistoriqueOuvert: (v: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

function lireLocalStorage<T>(cle: string, defaut: T): T {
  if (typeof window === "undefined") return defaut;
  try {
    const brut = localStorage.getItem(cle);
    return brut ? (JSON.parse(brut) as T) : defaut;
  } catch {
    return defaut;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  const [panier, setPanier] = useState<CartItem[]>([]);
  const [favoris, setFavoris] = useState<number[]>([]);
  const [comparaison, setComparaison] = useState<number[]>([]);
  const [avisProduit, setAvisProduit] = useState<Record<number, Review[]>>({});
  const [alertesStock, setAlertesStock] = useState<number[]>([]);
  const [newsletterInscrit, setNewsletterInscrit] = useState(false);
  const [factures, setFactures] = useState<Invoice[]>([]);

  const [notification, setNotification] = useState<AppNotification | null>(null);
  const [infosClient, setInfosClient] = useState<ClientInfo>(INITIAL_CLIENT_INFO);
  const [etapeCommande, setEtapeCommande] = useState(0);
  const [chargement, setChargement] = useState(false);
  const [numeroFacture, setNumeroFacture] = useState("");
  const [dateFacture, setDateFacture] = useState("");

  // Overlays
  const [panierOuvert, setPanierOuvert] = useState(false);
  const [comparaisonOuverte, setComparaisonOuverte] = useState(false);
  const [avisProduitId, setAvisProduitId] = useState<number | null>(null);
  const [galerieProduit, setGalerieProduit] = useState<Product | null>(null);
  const [galerieIndex, setGalerieIndex] = useState(0);
  const [guideOuvert, setGuideOuvert] = useState(false);
  const [factureVisible, setFactureVisible] = useState(false);
  const [historiqueOuvert, setHistoriqueOuvert] = useState(false);

  // Chargement initial depuis localStorage (après montage, évite les mismatches SSR)
  useEffect(() => {
    setPanier(lireLocalStorage("pati_panier", []));
    setFavoris(lireLocalStorage("pati_favoris", []));
    setAvisProduit(lireLocalStorage("pati_avis", {}));
    setAlertesStock(lireLocalStorage("pati_alertes_stock", []));
    setFactures(lireLocalStorage("pati_factures", []));
    setNewsletterInscrit(lireLocalStorage("pati_newsletter", false));
    setHydrated(true);
  }, []);

  // Persistance
  useEffect(() => {
    if (hydrated) localStorage.setItem("pati_panier", JSON.stringify(panier));
  }, [panier, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("pati_favoris", JSON.stringify(favoris));
  }, [favoris, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("pati_avis", JSON.stringify(avisProduit));
  }, [avisProduit, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("pati_alertes_stock", JSON.stringify(alertesStock));
  }, [alertesStock, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("pati_factures", JSON.stringify(factures));
  }, [factures, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("pati_newsletter", JSON.stringify(newsletterInscrit));
  }, [newsletterInscrit, hydrated]);

  const montrerNotification = useCallback((message: string, type: NotificationType = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const ajouterAuPanier = useCallback(
    (produit: Product, qt = 1) => {
      setPanier((precedent) => {
        const existe = precedent.find((p) => p.id === produit.id);
        if (existe) {
          montrerNotification(`${produit.nom} quantité mise à jour !`);
          return precedent.map((p) => (p.id === produit.id ? { ...p, qt: p.qt + qt } : p));
        }
        montrerNotification(`${produit.nom} ajouté au panier !`);
        return [...precedent, { ...produit, qt }];
      });
    },
    [montrerNotification]
  );

  const retirerDuPanier = useCallback(
    (id: number) => {
      setPanier((precedent) => {
        const produit = precedent.find((p) => p.id === id);
        if (produit) montrerNotification(`${produit.nom} retiré du panier`);
        return precedent.filter((p) => p.id !== id);
      });
    },
    [montrerNotification]
  );

  const modifierQuantitePanier = useCallback(
    (id: number, nouvelleQt: number) => {
      if (nouvelleQt < 1) {
        retirerDuPanier(id);
        return;
      }
      setPanier((precedent) => precedent.map((p) => (p.id === id ? { ...p, qt: nouvelleQt } : p)));
    },
    [retirerDuPanier]
  );

  const viderPanier = useCallback(() => {
    setPanier([]);
    montrerNotification("Panier vidé");
  }, [montrerNotification]);

  const totalArticles = useMemo(() => panier.reduce((a, b) => a + b.qt, 0), [panier]);
  const totalPanier = useMemo(() => panier.reduce((a, b) => a + b.prix * b.qt, 0), [panier]);
  const economieTotale = useMemo(
    () => panier.reduce((a, b) => a + ((b.prixAvant || b.prix) - b.prix) * b.qt, 0),
    [panier]
  );

  const toggleFavori = useCallback(
    (id: number) => {
      setFavoris((prev) => {
        const produit = products.find((p) => p.id === id);
        if (prev.includes(id)) {
          if (produit) montrerNotification(`${produit.nom} retiré des favoris`);
          return prev.filter((f) => f !== id);
        }
        if (produit) montrerNotification(`${produit.nom} ajouté aux favoris ❤️`);
        return [...prev, id];
      });
    },
    [montrerNotification]
  );

  const toggleComparaison = useCallback(
    (id: number) => {
      setComparaison((prev) => {
        if (prev.includes(id)) return prev.filter((c) => c !== id);
        if (prev.length >= 3) {
          montrerNotification("Maximum 3 produits comparables", "warning");
          return prev;
        }
        montrerNotification("Produit ajouté à la comparaison");
        return [...prev, id];
      });
    },
    [montrerNotification]
  );

  const toggleAlerteStock = useCallback(
    (id: number) => {
      setAlertesStock((prev) => {
        const produit = products.find((p) => p.id === id);
        if (prev.includes(id)) {
          if (produit) montrerNotification(`Alerte stock désactivée pour ${produit.nom}`);
          return prev.filter((a) => a !== id);
        }
        if (produit) montrerNotification(`Vous serez alerté quand ${produit.nom} revient en stock !`);
        return [...prev, id];
      });
    },
    [montrerNotification]
  );

  const soumettreAvis = useCallback(
    (produitId: number, avis: Omit<Review, "id" | "date" | "produitId">) => {
      if (!avis.nom || !avis.commentaire) {
        montrerNotification("Veuillez remplir tous les champs", "error");
        return false;
      }
      const nouvel: Review = {
        id: Date.now(),
        produitId,
        date: new Date().toLocaleDateString("fr-FR"),
        ...avis,
      };
      setAvisProduit((prev) => ({
        ...prev,
        [produitId]: [...(prev[produitId] || []), nouvel],
      }));
      montrerNotification("Avis publié avec succès ! ⭐");
      return true;
    },
    [montrerNotification]
  );

  const inscrireNewsletter = useCallback(
    (email: string) => {
      if (!email || !email.includes("@")) {
        montrerNotification("Veuillez entrer un email valide", "error");
        return;
      }
      setNewsletterInscrit(true);
      montrerNotification("Inscription newsletter confirmée ! 📧");
    },
    [montrerNotification]
  );

  const creerFacture = useCallback(() => {
    const num = genererNumeroFacture();
    const date = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    setNumeroFacture(num);
    setDateFacture(date);

    const nouvelleFacture: Invoice = {
      numero: num,
      date,
      client: `${infosClient.prenom} ${infosClient.nom}`.trim(),
      telephone: infosClient.telephone,
      email: infosClient.email,
      pays: infosClient.pays,
      ville: infosClient.ville,
      adresse: infosClient.adresse,
      articles: panier.map((item) => ({
        nom: item.nom,
        qt: item.qt,
        prixUnitaire: item.prix,
        total: item.prix * item.qt,
      })),
      sousTotal: totalPanier + economieTotale,
      remise: economieTotale,
      total: totalPanier,
      statut: "Payée",
    };

    setFactures((prev) => [nouvelleFacture, ...prev]);
    setFactureVisible(true);
    montrerNotification("Facture générée avec succès !");
  }, [infosClient, panier, totalPanier, economieTotale, montrerNotification]);

  const envoyerCommande = useCallback(() => {
    if (etapeCommande === 0) {
      setPanierOuvert(true);
      setEtapeCommande(1);
      return;
    }
    if (!infosClient.nom || !infosClient.telephone) {
      montrerNotification("Veuillez remplir tous les champs obligatoires", "error");
      return;
    }
    setChargement(true);

    const msg = panier
      .map((i) => `• ${i.nom} x${i.qt} = ${(i.prix * i.qt).toLocaleString()} FCFA`)
      .join("%0A");
    const total = `%0A%0A*Total : ${totalPanier.toLocaleString()} FCFA*%0A%0A`;
    const client = `*Client :* ${infosClient.prenom} ${infosClient.nom}%0A📞 ${infosClient.telephone}%0A✉️ ${
      infosClient.email || "Non fourni"
    }%0A📍 ${infosClient.ville}, ${infosClient.pays}%0A🏠 ${infosClient.adresse}%0A📝 ${
      infosClient.notes || "Aucune note"
    }`;

    setTimeout(() => {
      setChargement(false);
      setEtapeCommande(2);
      creerFacture();
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=🌱 *NOUVELLE COMMANDE PATI PÉPINIÈRE*%0A%0A${msg}${total}${client}`,
        "_blank",
        "noopener,noreferrer"
      );
    }, 1500);
  }, [etapeCommande, infosClient, panier, totalPanier, montrerNotification, creerFacture]);

  const reinitialiserCommande = useCallback(() => {
    setEtapeCommande(0);
    setInfosClient(INITIAL_CLIENT_INFO);
  }, []);

  const ouvrirGalerie = useCallback((produit: Product, index = 0) => {
    setGalerieProduit(produit);
    setGalerieIndex(index);
  }, []);
  const fermerGalerie = useCallback(() => {
    setGalerieProduit(null);
    setGalerieIndex(0);
  }, []);
  const imageSuivante = useCallback(() => {
    setGalerieProduit((p) => {
      if (p) setGalerieIndex((i) => (i + 1) % p.images.length);
      return p;
    });
  }, []);
  const imagePrecedente = useCallback(() => {
    setGalerieProduit((p) => {
      if (p) setGalerieIndex((i) => (i - 1 + p.images.length) % p.images.length);
      return p;
    });
  }, []);

  const value: StoreContextType = {
    panier,
    totalArticles,
    totalPanier,
    economieTotale,
    ajouterAuPanier,
    retirerDuPanier,
    modifierQuantitePanier,
    viderPanier,
    favoris,
    toggleFavori,
    comparaison,
    toggleComparaison,
    alertesStock,
    toggleAlerteStock,
    avisProduit,
    soumettreAvis,
    newsletterInscrit,
    inscrireNewsletter,
    notification,
    montrerNotification,
    infosClient,
    setInfosClient,
    etapeCommande,
    setEtapeCommande,
    chargement,
    envoyerCommande,
    reinitialiserCommande,
    factures,
    numeroFacture,
    dateFacture,
    panierOuvert,
    setPanierOuvert,
    comparaisonOuverte,
    setComparaisonOuverte,
    avisProduitId,
    setAvisProduitId,
    galerieProduit,
    galerieIndex,
    ouvrirGalerie,
    fermerGalerie,
    imageSuivante,
    imagePrecedente,
    guideOuvert,
    setGuideOuvert,
    factureVisible,
    setFactureVisible,
    historiqueOuvert,
    setHistoriqueOuvert,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (ctx === undefined) {
    throw new Error("useStore doit être utilisé à l'intérieur d'un StoreProvider");
  }
  return ctx;
}
