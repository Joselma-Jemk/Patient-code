"use client";

import { useState } from "react";
import { useStore } from "@/lib/store-context";
import { inputClass, mutedClass } from "./styles";

export function NewsletterSection() {
  const { newsletterInscrit, inscrireNewsletter } = useStore();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    inscrireNewsletter(email);
    if (email.includes("@")) setEmail("");
  };

  return (
    <section className="py-12 bg-green-50 dark:bg-green-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-4xl mb-4">📧</div>
        <h3 className="text-2xl font-bold mb-2">Restez informé</h3>
        <p className={`mb-6 ${mutedClass}`}>Recevez nos offres, nouveautés et conseils de jardinage</p>

        {newsletterInscrit ? (
          <div className="inline-flex items-center px-6 py-3 rounded-lg bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-100">
            ✅ Vous êtes inscrit à notre newsletter !
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`flex-1 px-4 py-3 rounded-lg border ${inputClass}`}
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
            >
              S&apos;inscrire
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
