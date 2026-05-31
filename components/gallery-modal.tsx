"use client";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

interface GalleryModalProps {
  product: Product;
  onClose: () => void;
}

export function GalleryModal({ product, onClose }: GalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setCurrentIndex((prev) => (prev > 0 ? prev - 1 : product.gallery.length - 1));
      if (e.key === "ArrowRight") setCurrentIndex((prev) => (prev < product.gallery.length - 1 ? prev + 1 : 0));
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, product.gallery.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : product.gallery.length - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < product.gallery.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-foreground/90 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl mx-4">
        <Button
          variant="ghost"
          size="icon"
          className="absolute -top-12 right-0 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={onClose}
        >
          <X className="h-6 w-6" />
        </Button>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl bg-card">
            <img
              src={product.gallery[currentIndex]}
              alt={`${product.name} - Image ${currentIndex + 1}`}
              className="w-full h-[60vh] object-cover"
            />
          </div>

          <Button
            variant="secondary"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
            onClick={goToPrevious}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
            onClick={goToNext}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="mt-6 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-2">{product.name}</h2>
          <p className="text-primary-foreground/80 mb-4">{product.description}</p>

          <div className="flex justify-center gap-2">
            {product.gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary-foreground w-6"
                    : "bg-primary-foreground/50 hover:bg-primary-foreground/70"
                }`}
                aria-label={`Voir image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
