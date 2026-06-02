"use client";

import { useMemo, useState } from "react";
import { products, categories, PRODUITS_PAR_PAGE } from "@/lib/data";
import { ProductCard } from "./product-card";
import { cardClass, inputClass, mutedClass } from "./styles";

type Tri = "nom" | "prix-asc" | "prix-desc" | "notation";

export function CatalogueSection() {
  const [recherche, setRecherche] = useState("");
  const [categorieFiltre, setCategorieFiltre] = useState("Tous");
  const [tri, setTri] = useState<Tri>("nom");
  const [prixMax, setPrixMax] = useState(5000);
  const [page, setPage] = useState(1);

  const produitsFiltres = useMemo(() => {
    const terme = recherche.toLowerCase();
    return products
      .filter((p) => categorieFiltre === "Tous" || p.categorie === categorieFiltre)
      .filter((p) => p.prix <= prixMax)
      .filter(
        (p) =>
          p.nom.toLowerCase().includes(terme) ||
          p.description.toLowerCase().includes(terme) ||
          p.tags.some((t) => t.toLowerCase().includes(terme))
      )
      .sort((a, b) => {
        switch (tri) {
          case "prix-asc":
            return a.prix - b.prix;
          case "prix-desc":
            return b.prix - a.prix;
          case "notation":
            return b.notation - a.notation;
          default:
            return a.nom.localeCompare(b.nom);
        }
      });
  }, [recherche, categorieFiltre, prixMax, tri]);

  const totalPages = Math.ceil(produitsFiltres.length / PRODUITS_PAR_PAGE);
  const pageCourante = Math.min(page, totalPages || 1);
  const produitsPagines = produitsFiltres.slice(
    (pageCourante - 1) * PRODUITS_PAR_PAGE,
    pageCourante * PRODUITS_PAR_PAGE
  );

  return (
    <section id="catalogue" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold mb-6 text-center">🌿 Notre catalogue</h3>

        <div className={`rounded-xl shadow-md p-4 mb-8 ${cardClass}`}>
          <div className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={recherche}
              onChange={(e) => {
                setRecherche(e.target.value);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-lg border ${inputClass}`}
            />
            <select
              value={categorieFiltre}
              onChange={(e) => {
                setCategorieFiltre(e.target.value);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-lg border ${inputClass}`}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={tri}
              onChange={(e) => setTri(e.target.value as Tri)}
              className={`px-4 py-2 rounded-lg border ${inputClass}`}
            >
              <option value="nom">Trier par nom</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
              <option value="notation">Meilleures notes</option>
            </select>
            <div className="flex items-center space-x-2">
              <span className={`text-sm whitespace-nowrap ${mutedClass}`}>
                Max : {prixMax.toLocaleString()}
              </span>
              <input
                type="range"
                min={0}
                max={5000}
                step={100}
                value={prixMax}
                onChange={(e) => {
                  setPrixMax(Number(e.target.value));
                  setPage(1);
                }}
                className="flex-1"
              />
            </div>
          </div>
        </div>

        {produitsPagines.length === 0 ? (
          <p className={`text-center py-12 ${mutedClass}`}>Aucun produit ne correspond à votre recherche.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {produitsPagines.map((produit) => (
              <ProductCard key={produit.id} produit={produit} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={pageCourante === 1}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50"
            >
              ← Précédent
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-4 py-2 rounded-lg border ${
                  pageCourante === p
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white border-gray-300 dark:bg-gray-800 dark:border-gray-600"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={pageCourante === totalPages}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50"
            >
              Suivant →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
