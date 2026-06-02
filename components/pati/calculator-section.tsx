"use client";

import { useState } from "react";
import { products } from "@/lib/data";
import { cardClass, inputClass, mutedClass } from "./styles";

export function CalculatorSection() {
  const [index, setIndex] = useState(0);
  const [quantite, setQuantite] = useState(1);

  const produit = products[index];
  const totalCalcule = quantite * produit.prix;
  const beneficeEstime = totalCalcule * 3;

  const gererQuantite = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setQuantite(isNaN(val) || val < 1 ? 1 : Math.min(val, 1000));
  };

  return (
    <section id="calculateur" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold mb-6 text-center">📊 Calculateur de rendement</h3>
        <div className={`rounded-xl shadow-lg p-6 max-w-2xl mx-auto ${cardClass}`}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={`block text-sm font-medium mb-2 ${mutedClass}`}>Produit</label>
              <select
                value={index}
                onChange={(e) => setIndex(Number(e.target.value))}
                className={`w-full px-4 py-2 rounded-lg border ${inputClass}`}
              >
                {products.map((p, i) => (
                  <option key={p.id} value={i}>
                    {p.nom} — {p.prix.toLocaleString()} FCFA
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${mutedClass}`}>Quantité de plants</label>
              <input
                type="number"
                value={quantite}
                onChange={gererQuantite}
                className={`w-full px-4 py-2 rounded-lg border ${inputClass}`}
                min={1}
                max={1000}
              />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-lg bg-green-50 dark:bg-gray-700">
              <div className={`text-sm ${mutedClass}`}>Investissement</div>
              <div className="text-xl font-bold text-green-600">{totalCalcule.toLocaleString()} FCFA</div>
            </div>
            <div className="p-4 rounded-lg bg-green-50 dark:bg-gray-700">
              <div className={`text-sm ${mutedClass}`}>Récolte estimée</div>
              <div className="text-xl font-bold text-green-600">{produit.recolte}</div>
            </div>
            <div className="p-4 rounded-lg bg-green-50 dark:bg-gray-700">
              <div className={`text-sm ${mutedClass}`}>Bénéfice estimé (×3)</div>
              <div className="text-xl font-bold text-green-600">{beneficeEstime.toLocaleString()} FCFA</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
