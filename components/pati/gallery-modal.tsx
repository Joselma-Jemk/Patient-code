"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store-context";

export function GalleryModal() {
  const { galerieProduit, galerieIndex, fermerGalerie, imageSuivante, imagePrecedente } = useStore();

  useEffect(() => {
    if (!galerieProduit) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermerGalerie();
      if (e.key === "ArrowRight") imageSuivante();
      if (e.key === "ArrowLeft") imagePrecedente();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [galerieProduit, fermerGalerie, imageSuivante, imagePrecedente]);

  if (!galerieProduit) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
      <button onClick={fermerGalerie} className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300">
        ✕
      </button>
      <button onClick={imagePrecedente} className="absolute left-4 text-white text-4xl hover:text-gray-300">
        ←
      </button>
      <div className="max-w-4xl max-h-[80vh] px-4">
        <img
          src={galerieProduit.images[galerieIndex]}
          alt={galerieProduit.nom}
          className="max-w-full max-h-[80vh] object-contain rounded-lg mx-auto"
        />
        <div className="text-center text-white mt-4">
          <p className="font-bold">{galerieProduit.nom}</p>
          <p className="text-sm text-gray-300">
            {galerieIndex + 1} / {galerieProduit.images.length}
          </p>
        </div>
      </div>
      <button onClick={imageSuivante} className="absolute right-4 text-white text-4xl hover:text-gray-300">
        →
      </button>
    </div>
  );
}
