"use client";

import { useState } from "react";
import { etapesGuide } from "@/lib/data";
import { cardClass, headerBgClass, mutedClass } from "./styles";

export function GuideSection() {
  const [etape, setEtape] = useState(0);
  const courante = etapesGuide[etape];

  return (
    <section id="guide" className={`py-12 ${headerBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold mb-6 text-center">📖 Guide de plantation interactif</h3>
        <div className={`rounded-xl shadow-lg p-8 max-w-3xl mx-auto ${cardClass}`}>
          <div className="flex justify-between items-center mb-6">
            <span className={`text-sm ${mutedClass}`}>
              Étape {etape + 1} sur {etapesGuide.length}
            </span>
            <div className="flex space-x-1">
              {etapesGuide.map((_, i) => (
                <div
                  key={i}
                  className={`w-8 h-1 rounded-full ${
                    i <= etape ? "bg-green-600" : "bg-gray-200 dark:bg-gray-700"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{courante.icone}</div>
            <h4 className="text-xl font-bold mb-2">{courante.titre}</h4>
            <p className={`max-w-lg mx-auto ${mutedClass}`}>{courante.description}</p>
          </div>
          <div className="flex justify-between">
            <button
              onClick={() => setEtape((p) => Math.max(0, p - 1))}
              disabled={etape === 0}
              className="px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50"
            >
              ← Précédent
            </button>
            <button
              onClick={() => setEtape((p) => Math.min(etapesGuide.length - 1, p + 1))}
              disabled={etape === etapesGuide.length - 1}
              className="px-6 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition disabled:opacity-50"
            >
              {etape === etapesGuide.length - 1 ? "Terminé ✅" : "Suivant →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
