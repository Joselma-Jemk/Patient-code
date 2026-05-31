"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { WHATSAPP_NUMBER } from "@/lib/data";
import { ShoppingCart, X, Plus, Minus, MessageCircle } from "lucide-react";
import { useState } from "react";

export function CartButton() {
  const { cart, totalItems, totalPrice, updateQuantity, removeFromCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const sendToWhatsApp = () => {
    const message = cart
      .map((item) => `• ${item.name} x${item.qty} = ${(item.price * item.qty).toLocaleString()} FCFA`)
      .join("\n");
    
    const total = `\n\nTotal: ${totalPrice.toLocaleString()} FCFA`;
    const fullMessage = encodeURIComponent(`Bonjour ! Je souhaite commander:\n\n${message}${total}`);
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${fullMessage}`, "_blank");
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 z-50 bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
        size="lg"
      >
        <ShoppingCart className="h-5 w-5 mr-2" />
        <span className="font-semibold">{totalItems}</span>
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-end">
          <div 
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          <div className="relative w-full max-w-md bg-card m-4 rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-right">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-card-foreground">Votre Panier</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Votre panier est vide
                </p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 bg-muted rounded-xl"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-card-foreground truncate">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {item.price.toLocaleString()} FCFA
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.qty - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.qty}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.qty + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-border bg-muted/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-card-foreground">Total</span>
                  <span className="text-xl font-bold text-primary">
                    {totalPrice.toLocaleString()} FCFA
                  </span>
                </div>
                <Button
                  onClick={sendToWhatsApp}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Commander via WhatsApp
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
