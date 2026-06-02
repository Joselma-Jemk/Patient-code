"use client";

import { useStore } from "@/lib/store-context";
import { borderClass, cardClass, inputClass, mutedClass } from "./styles";

export function CartDrawer() {
  const {
    panier,
    panierOuvert,
    setPanierOuvert,
    etapeCommande,
    setEtapeCommande,
    modifierQuantitePanier,
    retirerDuPanier,
    viderPanier,
    totalPanier,
    economieTotale,
    infosClient,
    setInfosClient,
    chargement,
    envoyerCommande,
    reinitialiserCommande,
  } = useStore();

  if (!panierOuvert) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setPanierOuvert(false)} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-md shadow-xl overflow-y-auto ${cardClass}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">🛒 Votre panier</h3>
            <button onClick={() => setPanierOuvert(false)} className="text-2xl hover:text-red-500">
              ✕
            </button>
          </div>

          {panier.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <p className={mutedClass}>Votre panier est vide</p>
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
                      <div
                        key={item.id}
                        className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
                      >
                        <img src={item.image} alt={item.nom} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{item.nom}</h4>
                          <p className="text-green-600 font-bold">
                            {(item.prix * item.qt).toLocaleString()} FCFA
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <button
                              onClick={() => modifierQuantitePanier(item.id, item.qt - 1)}
                              className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-sm"
                            >
                              −
                            </button>
                            <span className="text-sm font-medium">{item.qt}</span>
                            <button
                              onClick={() => modifierQuantitePanier(item.id, item.qt + 1)}
                              className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-sm"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => retirerDuPanier(item.id)}
                          className="text-red-500 hover:text-red-700"
                          aria-label="Retirer"
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className={`border-t pt-4 mb-4 ${borderClass}`}>
                    <div className="flex justify-between mb-2">
                      <span>Sous-total</span>
                      <span className="font-bold">{(totalPanier + economieTotale).toLocaleString()} FCFA</span>
                    </div>
                    {economieTotale > 0 && (
                      <div className="flex justify-between mb-2 text-green-600">
                        <span>Économie</span>
                        <span>-{economieTotale.toLocaleString()} FCFA</span>
                      </div>
                    )}
                    <div className={`flex justify-between text-xl font-bold border-t pt-2 ${borderClass}`}>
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
                      className="w-full border border-red-300 text-red-500 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 transition"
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
                      onChange={(e) => setInfosClient({ ...infosClient, prenom: e.target.value })}
                      className={`px-3 py-2 rounded-lg border ${inputClass}`}
                    />
                    <input
                      type="text"
                      placeholder="Nom *"
                      value={infosClient.nom}
                      onChange={(e) => setInfosClient({ ...infosClient, nom: e.target.value })}
                      className={`px-3 py-2 rounded-lg border ${inputClass}`}
                    />
                  </div>
                  <input
                    type="tel"
                    placeholder="Téléphone *"
                    value={infosClient.telephone}
                    onChange={(e) => setInfosClient({ ...infosClient, telephone: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${inputClass}`}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={infosClient.email}
                    onChange={(e) => setInfosClient({ ...infosClient, email: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${inputClass}`}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Pays"
                      value={infosClient.pays}
                      onChange={(e) => setInfosClient({ ...infosClient, pays: e.target.value })}
                      className={`px-3 py-2 rounded-lg border ${inputClass}`}
                    />
                    <input
                      type="text"
                      placeholder="Ville"
                      value={infosClient.ville}
                      onChange={(e) => setInfosClient({ ...infosClient, ville: e.target.value })}
                      className={`px-3 py-2 rounded-lg border ${inputClass}`}
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Adresse de livraison"
                    value={infosClient.adresse}
                    onChange={(e) => setInfosClient({ ...infosClient, adresse: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${inputClass}`}
                  />
                  <textarea
                    placeholder="Notes (optionnel)"
                    value={infosClient.notes}
                    onChange={(e) => setInfosClient({ ...infosClient, notes: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${inputClass}`}
                    rows={3}
                  />
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setEtapeCommande(0)}
                      className="flex-1 border border-gray-300 dark:border-gray-600 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                    >
                      ← Retour
                    </button>
                    <button
                      onClick={envoyerCommande}
                      disabled={chargement}
                      className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:opacity-50"
                    >
                      {chargement ? "Envoi..." : "Confirmer ✅"}
                    </button>
                  </div>
                </div>
              )}

              {etapeCommande === 2 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✅</div>
                  <h4 className="text-xl font-bold mb-2">Commande envoyée !</h4>
                  <p className={`mb-6 ${mutedClass}`}>Redirection vers WhatsApp...</p>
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
  );
}
