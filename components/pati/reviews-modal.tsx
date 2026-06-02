"use client";

import { useState } from "react";
import { useStore } from "@/lib/store-context";
import { products } from "@/lib/data";
import { cardClass, inputClass, mutedClass } from "./styles";

export function ReviewsModal() {
  const { avisProduitId, setAvisProduitId, avisProduit, soumettreAvis } = useStore();
  const [nom, setNom] = useState("");
  const [note, setNote] = useState(5);
  const [commentaire, setCommentaire] = useState("");

  if (avisProduitId === null) return null;

  const produit = products.find((p) => p.id === avisProduitId);
  const avis = avisProduit[avisProduitId] || [];

  const fermer = () => setAvisProduitId(null);

  const publier = () => {
    const ok = soumettreAvis(avisProduitId, { nom, note, commentaire });
    if (ok) {
      setNom("");
      setNote(5);
      setCommentaire("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={fermer} />
      <div className={`absolute inset-4 md:inset-12 rounded-xl shadow-xl overflow-y-auto ${cardClass}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">⭐ Avis clients — {produit?.nom}</h3>
            <button onClick={fermer} className="text-2xl hover:text-red-500">
              ✕
            </button>
          </div>

          <div className="mb-8">
            <h4 className="font-bold mb-4">Avis ({avis.length})</h4>
            {avis.length === 0 ? (
              <p className={`text-center py-8 ${mutedClass}`}>Soyez le premier à donner votre avis !</p>
            ) : (
              <div className="space-y-4">
                {avis.map((a) => (
                  <div key={a.id} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold">{a.nom}</span>
                        <span className="text-yellow-500">{"★".repeat(a.note)}</span>
                      </div>
                      <span className={`text-xs ${mutedClass}`}>{a.date}</span>
                    </div>
                    <p className="text-sm">{a.commentaire}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 rounded-lg bg-green-50 dark:bg-gray-700">
            <h4 className="font-bold mb-4">Donner votre avis</h4>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Votre nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border ${inputClass}`}
              />
              <div className="flex items-center space-x-2">
                <span>Note :</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setNote(n)}
                    className={`text-xl ${n <= note ? "text-yellow-500" : "text-gray-300"}`}
                    aria-label={`Note ${n}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                placeholder="Votre commentaire..."
                value={commentaire}
                onChange={(e) => setCommentaire(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border ${inputClass}`}
                rows={3}
              />
              <button
                onClick={publier}
                className="w-full bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700 transition"
              >
                Publier mon avis ⭐
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
