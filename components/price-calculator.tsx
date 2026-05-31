"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { products } from "@/lib/data";
import { Calculator, TreePalm, Coins } from "lucide-react";

export function PriceCalculator() {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [quantity, setQuantity] = useState(10);

  const total = selectedProduct.price * quantity;
  const savings = quantity >= 50 ? total * 0.1 : quantity >= 20 ? total * 0.05 : 0;
  const finalTotal = total - savings;

  return (
    <div className="bg-card rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-xl">
          <Calculator className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-card-foreground">Calculateur de Prix</h3>
          <p className="text-sm text-muted-foreground">Estimez le coût de votre commande</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-3">
            Type de plant
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className={`p-3 rounded-xl text-sm font-medium transition-all ${
                  selectedProduct.id === product.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {product.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-card-foreground">Quantité</label>
            <span className="text-2xl font-bold text-primary">{quantity}</span>
          </div>
          <Slider
            value={[quantity]}
            onValueChange={(value) => setQuantity(value[0])}
            min={1}
            max={100}
            step={1}
            className="py-4"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1 plant</span>
            <span>100 plants</span>
          </div>
        </div>

        <div className="border-t border-border pt-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <TreePalm className="h-4 w-4" />
              Prix unitaire
            </span>
            <span className="font-medium text-card-foreground">{selectedProduct.price.toLocaleString()} FCFA</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Sous-total</span>
            <span className="text-card-foreground">{total.toLocaleString()} FCFA</span>
          </div>

          {savings > 0 && (
            <div className="flex items-center justify-between text-sm text-primary">
              <span>Remise ({quantity >= 50 ? "10%" : "5%"})</span>
              <span>-{savings.toLocaleString()} FCFA</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <span className="flex items-center gap-2 font-semibold text-card-foreground">
              <Coins className="h-5 w-5 text-accent" />
              Total
            </span>
            <span className="text-2xl font-bold text-primary">{finalTotal.toLocaleString()} FCFA</span>
          </div>
        </div>

        {quantity < 20 && (
          <p className="text-xs text-muted-foreground text-center bg-muted p-3 rounded-lg">
            Commandez 20+ plants pour 5% de réduction, ou 50+ pour 10% !
          </p>
        )}
      </div>
    </div>
  );
}
