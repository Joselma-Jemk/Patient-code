"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store-context";
import { products, type Product } from "@/lib/data";
import { borderClass, cardClass, mutedClass } from "./styles";

const criteres: { cle: keyof Product; label: string }[] = [
  { cle: "prix", label: "Prix" },
  { cle: "recolte", label: "Récolte" },
  { cle: "rendement", label: "Rendement" },
  { cle: "stock", label: "Stock" },
  { cle: "notation", label: "Notation" },
  { cle: "difficulte", label: "Difficulté" },
  { cle: "exposition", label: "Exposition" },
];

export function ComparisonModal() {
  const { comparaison, comparaisonOuverte, setComparaisonOuverte, toggleComparaison } = useStore();

  const produitsCompares = useMemo(
    () => products.filter((p) => comparaison.includes(p.id)),
    [comparaison]
  );

  if (!comparaisonOuverte) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setComparaisonOuverte(false)} />
      <div className={`absolute inset-4 md:inset-12 rounded-xl shadow-xl overflow-y-auto ${cardClass}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">⚖️ Comparaison ({produitsCompares.length}/3)</h3>
            <button onClick={() => setComparaisonOuverte(false)} className="text-2xl hover:text-red-500">
              ✕
            </button>
          </div>

          {produitsCompares.length === 0 ? (
            <div className="text-center py-12">
              <p className={mutedClass}>Aucun produit à comparer</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${borderClass}`}>
                    <th className="text-left p-3">Critère</th>
                    {produitsCompares.map((p) => (
                      <th key={p.id} className="p-3 text-center min-w-[150px]">
                        <img src={p.image} alt={p.nom} className="w-20 h-20 object-cover rounded-lg mx-auto mb-2" />
                        <div className="font-bold text-sm">{p.nom}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {criteres.map(({ cle, label }) => (
                    <tr key={cle} className={`border-b ${borderClass}`}>
                      <td className="p-3 font-medium">{label}</td>
                      {produitsCompares.map((p) => (
                        <td key={p.id} className="p-3 text-center">
                          {cle === "prix" ? `${p.prix.toLocaleString()} FCFA` : String(p[cle])}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="p-3 font-medium">Action</td>
                    {produitsCompares.map((p) => (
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
  );
}
