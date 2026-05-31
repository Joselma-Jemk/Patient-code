"use client";

import { useState } from "react";
import { CartProvider } from "@/lib/cart-context";
import { CartButton } from "@/components/cart-button";
import { ProductCard } from "@/components/product-card";
import { GalleryModal } from "@/components/gallery-modal";
import { PriceCalculator } from "@/components/price-calculator";
import { FAQSection } from "@/components/faq-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { products, testimonials, stats, WHATSAPP_NUMBER, type Product } from "@/lib/data";
import { 
  ChevronDown, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle,
  Leaf,
  Truck,
  Shield,
  Award
} from "lucide-react";

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2000&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-foreground/80" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full mb-6">
          <Leaf className="h-4 w-4" />
          <span className="text-sm font-medium">Pépinière Premium au Bénin</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 text-balance">
          Pati Pépinière
        </h1>

        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 text-pretty max-w-2xl mx-auto">
          Plants fruitiers sélectionnés pour une agriculture prospère. 
          Qualité garantie et expédition internationale.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
          >
            <a href="#catalogue">
              Voir le catalogue
              <ChevronDown className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-6 text-lg shadow-lg"
          >
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Bonjour, je suis intéressé par vos plants. Pouvez-vous m'aider ?`} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Nous contacter
            </a>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-primary-foreground/60" />
      </div>
    </section>
  );
}

function PromoBar() {
  return (
    <div className="bg-primary text-primary-foreground py-3 px-4">
      <p className="text-center font-medium text-sm md:text-base">
        🎉 Promotion de lancement — Plants à partir de <strong>1 000 FCFA</strong> — Livraison offerte dès 50 000 FCFA
      </p>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="py-16 bg-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</p>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Leaf,
      title: "Plants Sélectionnés",
      description: "Variétés choisies pour leur qualité et leur rendement exceptionnel",
    },
    {
      icon: Truck,
      title: "Livraison Internationale",
      description: "Expédition dans plus de 10 pays d'Afrique et au-delà",
    },
    {
      icon: Shield,
      title: "Garantie Reprise",
      description: "Remplacement gratuit si le plant ne prend pas sous 30 jours",
    },
    {
      icon: Award,
      title: "Expertise Reconnue",
      description: "Plus de 5 ans d'expérience en pépinière professionnelle",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pourquoi Nous Choisir
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Une expertise reconnue au service de votre réussite agricole
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CatalogueSection({ onOpenGallery }: { onOpenGallery: (product: Product) => void }) {
  return (
    <section id="catalogue" className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Notre Catalogue Premium
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre sélection de plants fruitiers de qualité supérieure
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenGallery={onOpenGallery}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CalculatorSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Estimez Votre Commande
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Utilisez notre calculateur pour obtenir une estimation instantanée
          </p>
        </div>

        <PriceCalculator />
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ce Que Disent Nos Clients
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            La satisfaction de nos clients est notre plus belle récompense
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-card-foreground mb-4 italic">&quot;{testimonial.text}&quot;</p>
                <div>
                  <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSectionWrapper() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Questions Fréquentes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>

        <FAQSection />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Pati Pépinière</h3>
            <p className="text-background/70 mb-4">
              Votre partenaire de confiance pour des plants fruitiers de qualité premium.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-background/70">
              <a 
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="flex items-center gap-3 hover:text-background transition-colors"
              >
                <Phone className="h-5 w-5" />
                +229 68 99 57 90
              </a>
              <a 
                href="mailto:patipepiniere@gmail.com"
                className="flex items-center gap-3 hover:text-background transition-colors"
              >
                <Mail className="h-5 w-5" />
                patipepiniere@gmail.com
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5" />
                Cotonou, Bénin
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Horaires</h4>
            <div className="space-y-2 text-background/70">
              <p>Lundi - Vendredi : 8h - 18h</p>
              <p>Samedi : 8h - 14h</p>
              <p>Dimanche : Fermé</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>© {new Date().getFullYear()} Pati Pépinière. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-primary hover:bg-primary/90 text-primary-foreground w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
      aria-label="Contacter via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

export default function PatiPepinierePage() {
  const [selectedGallery, setSelectedGallery] = useState<Product | null>(null);

  return (
    <CartProvider>
      <main className="min-h-screen bg-background">
        <PromoBar />
        <CartButton />
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <CatalogueSection onOpenGallery={setSelectedGallery} />
        <CalculatorSection />
        <TestimonialsSection />
        <FAQSectionWrapper />
        <Footer />
        <WhatsAppButton />

        {selectedGallery && (
          <GalleryModal
            product={selectedGallery}
            onClose={() => setSelectedGallery(null)}
          />
        )}
      </main>
    </CartProvider>
  );
}
