"use client";

import { useStore } from "@/lib/store-context";
import { etapesGuide } from "@/lib/data";
import { cardClass, mutedClass } from "./styles";

export function GuideModal() {
  const { guideOuvert, setGuideOuvert } = useStore();
  if (!guideOuvert) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setGuideOuvert(false)} />
      <div className={`absolute inset-4 md:inset-12 rounded-xl shadow-xl overflow-y-auto ${cardClass}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">📖 Guide de plantation complet</h3>
            <button onClick={() => setGuideOuvert(false)} className="text-2xl hover:text-red-500">
              ✕
            </button>
          </div>
          <div className="space-y-6">
            {etapesGuide.map((etape, i) => (
              <div key={etape.titre} className="flex items-start space-x-4 p-4 rounded-lg">
                <div className="text-3xl">{etape.icone}</div>
                <div>
                  <h4 className="font-bold text-lg">
                    {i + 1}. {etape.titre}
                  </h4>
                  <p className={mutedClass}>{etape.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button
              onClick={() => setGuideOuvert(false)}
              className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
            >
              J&apos;ai compris ! 🌱
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
