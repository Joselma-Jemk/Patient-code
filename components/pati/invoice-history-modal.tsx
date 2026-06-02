"use client";

import { useStore } from "@/lib/store-context";
import { mutedClass } from "./styles";

export function InvoiceHistoryModal() {
  const { historiqueOuvert, setHistoriqueOuvert, factures } = useStore();
  if (!historiqueOuvert) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={() => setHistoriqueOuvert(false)}
    >
      <div
        className="rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">📄 Historique des factures</h2>
          <button onClick={() => setHistoriqueOuvert(false)} className="text-2xl hover:text-red-500 transition">
            ✕
          </button>
        </div>

        {factures.length === 0 ? (
          <div className="text-center py-10">
            <div className="text-5xl mb-4">📭</div>
            <p className={mutedClass}>Aucune facture générée</p>
          </div>
        ) : (
          <div className="space-y-3">
            {factures.map((facture) => (
              <div
                key={facture.numero}
                className="rounded-xl p-4 bg-gray-50 dark:bg-gray-700 flex justify-between items-center"
              >
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">{facture.numero}</p>
                  <p className={`text-sm ${mutedClass}`}>
                    {facture.date} • {facture.client || "Client"}
                  </p>
                  <p className="text-sm text-green-600 font-bold">{facture.total.toLocaleString()} FCFA</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">
                  {facture.statut}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
