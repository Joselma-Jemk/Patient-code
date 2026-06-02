"use client";

import { useStore } from "@/lib/store-context";
import type { Product } from "@/lib/data";
import { mutedClass } from "./styles";

type Plateforme = "whatsapp" | "facebook" | "twitter";

function partagerProduit(produit: Product, plateforme: Plateforme) {
  const texte = `Découvrez ${produit.nom} chez Pati Pépinière ! ${produit.prix.toLocaleString()} FCFA — ${produit.description.substring(0, 100)}...`;
  const url = typeof window !== "undefined" ? window.location.href : "";
  let shareUrl = "";
  switch (plateforme) {
    case "whatsapp":
      shareUrl = `https://wa.me/?text=${encodeURIComponent(texte + " " + url)}`;
      break;
    case "facebook":
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(texte)}`;
      break;
    case "twitter":
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(texte)}&url=${encodeURIComponent(url)}`;
      break;
  }
  if (shareUrl) window.open(shareUrl, "_blank", "noopener,noreferrer");
}

export function ProductCard({ produit }: { produit: Product }) {
  const {
    ajouterAuPanier,
    toggleFavori,
    favoris,
    toggleComparaison,
    comparaison,
    toggleAlerteStock,
    alertesStock,
    setAvisProduitId,
    ouvrirGalerie,
  } = useStore();

  const estFavori = favoris.includes(produit.id);
  const estCompare = comparaison.includes(produit.id);
  const aAlerte = alertesStock.includes(produit.id);

  return (
    <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
      <div className="relative">
        <img
          src={produit.image}
          alt={produit.nom}
          className="w-full h-48 object-cover cursor-pointer"
          onClick={() => ouvrirGalerie(produit)}
        />
        {produit.prixAvant ? (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            -{Math.round((1 - produit.prix / produit.prixAvant) * 100)}%
          </span>
        ) : produit.stock < 50 ? (
          <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
            Bientôt épuisé
          </span>
        ) : null}
        <div className="absolute top-2 right-2 flex flex-col space-y-2">
          <button
            onClick={() => toggleFavori(produit.id)}
            className="p-2 rounded-full bg-white/80 hover:bg-white transition"
            aria-label="Favori"
          >
            {estFavori ? "❤️" : "🤍"}
          </button>
          <button
            onClick={() => toggleAlerteStock(produit.id)}
            className={`p-2 rounded-full transition ${aAlerte ? "bg-green-500 text-white" : "bg-white/80 hover:bg-white"}`}
            title={aAlerte ? "Alerte active" : "M'alerter en cas de retour stock"}
          >
            🔔
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-bold text-lg">{produit.nom}</h4>
          <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700">
            {produit.categorie}
          </span>
        </div>

        <div className="flex items-center mb-2">
          <span className="text-yellow-500">{"★".repeat(Math.floor(produit.notation))}</span>
          <span className={`text-sm ml-1 ${mutedClass}`}>({produit.avis})</span>
          <button
            onClick={() => setAvisProduitId(produit.id)}
            className="ml-2 text-xs text-green-600 hover:text-green-700 underline"
          >
            Voir avis
          </button>
        </div>

        <p className={`text-sm mb-3 line-clamp-2 ${mutedClass}`}>{produit.description}</p>

        <div className="flex flex-wrap gap-1 mb-3">
          {produit.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xl font-bold text-green-600">{produit.prix.toLocaleString()} FCFA</span>
            {produit.prixAvant && (
              <span className="text-sm text-gray-400 line-through ml-2">
                {produit.prixAvant.toLocaleString()} FCFA
              </span>
            )}
          </div>
          <span className={`text-xs ${produit.stock < 50 ? "text-red-500" : mutedClass}`}>
            Stock : {produit.stock}
          </span>
        </div>

        <div className="flex justify-center space-x-2 mb-3">
          <button
            onClick={() => partagerProduit(produit, "whatsapp")}
            className="p-1.5 rounded-full bg-green-500 text-white text-xs hover:bg-green-600"
            aria-label="Partager sur WhatsApp"
          >
            📱
          </button>
          <button
            onClick={() => partagerProduit(produit, "facebook")}
            className="p-1.5 rounded-full bg-blue-600 text-white text-xs hover:bg-blue-700"
            aria-label="Partager sur Facebook"
          >
            📘
          </button>
          <button
            onClick={() => partagerProduit(produit, "twitter")}
            className="p-1.5 rounded-full bg-sky-500 text-white text-xs hover:bg-sky-600"
            aria-label="Partager sur Twitter"
          >
            🐦
          </button>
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
              estCompare
                ? "bg-green-100 text-green-800 border-green-300 dark:bg-green-900 dark:text-green-200"
                : "border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
            }`}
          >
            {estCompare ? "✓ Comparé" : "Comparer"}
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
  );
}
