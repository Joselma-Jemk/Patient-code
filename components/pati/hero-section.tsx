"use client";

import { useStore } from "@/lib/store-context";

export function HeroSection() {
  const { setGuideOuvert } = useStore();

  return (
    <section className="relative bg-gradient-to-r from-green-800 to-green-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Plants de qualité pour un avenir verdoyant 🌿
        </h2>
        <p className="text-xl mb-8 text-green-100">
          Pépinière spécialisée en plants fruitiers et agricoles au Bénin
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#catalogue"
            className="inline-block bg-white text-green-800 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition"
          >
            Découvrir le catalogue
          </a>
          <button
            onClick={() => setGuideOuvert(true)}
            className="inline-block bg-green-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition border border-green-500"
          >
            📖 Guide de plantation
          </button>
        </div>
      </div>
    </section>
  );
}
