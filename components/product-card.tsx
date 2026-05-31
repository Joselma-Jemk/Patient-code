"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/data";
import { ShoppingCart, Images, Clock, TrendingUp, Coins } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onOpenGallery: (product: Product) => void;
}

export function ProductCard({ product, onOpenGallery }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Button
          variant="secondary"
          size="sm"
          className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
          onClick={() => onOpenGallery(product)}
        >
          <Images className="h-4 w-4 mr-2" />
          Galerie
        </Button>
      </div>
      
      <CardContent className="p-6">
        <h3 className="font-bold text-xl text-card-foreground mb-3">{product.name}</h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="space-y-2 mb-5">
          <div className="flex items-center gap-2 text-sm">
            <Coins className="h-4 w-4 text-accent" />
            <span className="font-semibold text-primary">{product.price.toLocaleString()} FCFA</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Récolte : {product.harvest}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="h-4 w-4" />
            <span>Rendement : {product.yield}</span>
          </div>
        </div>
        
        <Button
          onClick={() => addToCart(product)}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Ajouter au panier
        </Button>
      </CardContent>
    </Card>
  );
}
