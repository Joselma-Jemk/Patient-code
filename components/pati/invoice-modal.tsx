"use client";

import { useStore } from "@/lib/store-context";

export function InvoiceModal() {
  const {
    factureVisible,
    setFactureVisible,
    panier,
    economieTotale,
    totalPanier,
    numeroFacture,
    dateFacture,
    infosClient,
  } = useStore();

  if (!factureVisible) return null;

  const imprimerFacture = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const lignes = panier
      .map(
        (item) =>
          `<tr><td>${item.nom}</td><td class="text-right">${item.qt}</td><td class="text-right">${item.prix.toLocaleString()} FCFA</td><td class="text-right">${(item.prix * item.qt).toLocaleString()} FCFA</td></tr>`
      )
      .join("");

    const totaux =
      economieTotale > 0
        ? `<div class="total-row"><span>Sous-total</span><span>${(totalPanier + economieTotale).toLocaleString()} FCFA</span></div>
           <div class="total-row" style="color:#15803d;"><span>Remise</span><span>-${economieTotale.toLocaleString()} FCFA</span></div>`
        : "";

    const factureHTML = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Facture ${numeroFacture}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f5f5f5; padding: 40px; }
    .facture-container { max-width: 800px; margin: 0 auto; background: white; padding: 50px; box-shadow: 0 0 20px rgba(0,0,0,0.1); }
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; padding-bottom: 30px; border-bottom: 3px solid #15803d; }
    .logo-section { display: flex; align-items: center; gap: 15px; }
    .logo-icon { font-size: 48px; }
    .logo-text h1 { color: #15803d; font-size: 28px; }
    .logo-text p { color: #666; font-size: 12px; }
    .facture-info { text-align: right; }
    .facture-info h2 { color: #15803d; font-size: 32px; margin-bottom: 10px; }
    .facture-info p { color: #666; margin: 5px 0; }
    .badge-payee { display: inline-block; background: #dcfce7; color: #15803d; padding: 8px 20px; border-radius: 20px; font-weight: bold; font-size: 14px; margin-top: 10px; }
    .section { margin-bottom: 30px; }
    .section-title { color: #15803d; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; font-weight: bold; }
    .client-info { background: #f0fdf4; padding: 20px; border-radius: 10px; }
    .client-info p { margin: 5px 0; color: #333; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th { background: #15803d; color: white; padding: 15px; text-align: left; font-weight: 600; }
    td { padding: 15px; border-bottom: 1px solid #e5e7eb; color: #333; }
    tr:nth-child(even) { background: #f9fafb; }
    .text-right { text-align: right; }
    .totals { margin-top: 30px; border-top: 2px solid #e5e7eb; padding-top: 20px; }
    .total-row { display: flex; justify-content: space-between; padding: 10px 0; }
    .total-row.grand-total { font-size: 20px; font-weight: bold; color: #15803d; border-top: 2px solid #15803d; margin-top: 10px; padding-top: 15px; }
    .footer { margin-top: 50px; padding-top: 30px; border-top: 1px solid #e5e7eb; text-align: center; color: #666; font-size: 12px; }
    .footer p { margin: 5px 0; }
    @media print { body { background: white; padding: 0; } .facture-container { box-shadow: none; padding: 30px; } }
  </style>
</head>
<body>
  <div class="facture-container">
    <div class="header">
      <div class="logo-section">
        <span class="logo-icon">🌿</span>
        <div class="logo-text">
          <h1>Pati Pépinière</h1>
          <p>Plants sélectionnés &amp; expédition internationale</p>
          <p>Cotonou, Bénin | +229 68 99 57 90</p>
        </div>
      </div>
      <div class="facture-info">
        <h2>FACTURE</h2>
        <p><strong>N° ${numeroFacture}</strong></p>
        <p>Date: ${dateFacture}</p>
        <span class="badge-payee">✓ PAYÉE</span>
      </div>
    </div>
    <div class="section">
      <p class="section-title">Facturer à</p>
      <div class="client-info">
        <p><strong>${infosClient.prenom} ${infosClient.nom}</strong></p>
        <p>📞 ${infosClient.telephone}</p>
        ${infosClient.email ? `<p>✉️ ${infosClient.email}</p>` : ""}
        <p>📍 ${infosClient.adresse}</p>
        <p>${infosClient.ville}, ${infosClient.pays}</p>
      </div>
    </div>
    <div class="section">
      <p class="section-title">Détails de la commande</p>
      <table>
        <thead><tr><th>Produit</th><th class="text-right">Qté</th><th class="text-right">Prix unitaire</th><th class="text-right">Total</th></tr></thead>
        <tbody>${lignes}</tbody>
      </table>
    </div>
    <div class="totals">
      ${totaux}
      <div class="total-row grand-total"><span>TOTAL À PAYER</span><span>${totalPanier.toLocaleString()} FCFA</span></div>
    </div>
    <div class="footer">
      <p><strong>Merci pour votre confiance !</strong></p>
      <p>Garantie de survie 98% | Support technique 6 mois inclus</p>
    </div>
  </div>
  <script>window.onload = () => { window.print(); };</script>
</body>
</html>`;

    printWindow.document.write(factureHTML);
    printWindow.document.close();
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={() => setFactureVisible(false)}
    >
      <div
        className="rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🌿</div>
          <h2 className="text-3xl font-bold text-green-900 dark:text-white">Facture générée</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">N° {numeroFacture}</p>
          <p className="text-sm text-gray-500">{dateFacture}</p>
        </div>

        <div className="rounded-xl p-6 mb-6 bg-green-50 dark:bg-gray-700">
          <h3 className="font-bold mb-4 text-gray-900 dark:text-white">📋 Récapitulatif</h3>
          <div className="space-y-2">
            {panier.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-700 dark:text-gray-300">
                  {item.nom} x{item.qt}
                </span>
                <span className="font-bold">{(item.prix * item.qt).toLocaleString()} FCFA</span>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 border-green-200 dark:border-gray-600">
            {economieTotale > 0 && (
              <div className="flex justify-between text-sm text-green-600 mb-2">
                <span>Remise</span>
                <span>-{economieTotale.toLocaleString()} FCFA</span>
              </div>
            )}
            <div className="flex justify-between text-xl font-bold">
              <span className="text-gray-900 dark:text-white">Total</span>
              <span className="text-green-600">{totalPanier.toLocaleString()} FCFA</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={imprimerFacture}
            className="bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition"
          >
            🖨️ Imprimer / PDF
          </button>
          <button
            onClick={() => setFactureVisible(false)}
            className="py-3 rounded-xl font-bold transition bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
