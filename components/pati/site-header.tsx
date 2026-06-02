"use client";

import { useState } from "react";
import { useStore } from "@/lib/store-context";
import { ThemeToggle } from "./theme-toggle";
import { headerBgClass } from "./styles";

const liens = [
  { href: "#catalogue", label: "Catalogue" },
  { href: "#calculateur", label: "Calculateur" },
  { href: "#guide", label: "Guide" },
  { href: "#apropos", label: "À propos" },
];

export function SiteHeader() {
  const {
    totalArticles,
    comparaison,
    factures,
    setPanierOuvert,
    setComparaisonOuverte,
    setHistoriqueOuvert,
  } = useStore();
  const [menuMobileOuvert, setMenuMobileOuvert] = useState(false);

  return (
    <header className={`${headerBgClass} shadow-md sticky top-0 z-40 transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌱</span>
            <h1 className="text-xl font-bold text-green-700 dark:text-green-400">Pati Pépinière</h1>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {liens.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-green-600 transition">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <ThemeToggle />

            <button
              onClick={() => setHistoriqueOuvert(true)}
              className="relative p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition"
              title="Historique des factures"
            >
              📄
              {factures.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {factures.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setComparaisonOuverte(true)}
              className="relative p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition"
              title="Comparaison"
            >
              ⚖️
              {comparaison.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {comparaison.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setPanierOuvert(true)}
              className="relative p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
              title="Panier"
            >
              🛒
              {totalArticles > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalArticles}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuMobileOuvert((v) => !v)}
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
              aria-label="Menu"
            >
              {menuMobileOuvert ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuMobileOuvert && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            {liens.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuMobileOuvert(false)}
                className="block py-2 hover:text-green-600"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
