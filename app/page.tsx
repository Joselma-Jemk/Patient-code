import { StoreProvider } from "@/lib/store-context";
import { Notification } from "@/components/pati/notification";
import { SiteHeader } from "@/components/pati/site-header";
import { HeroSection } from "@/components/pati/hero-section";
import { StatsSection } from "@/components/pati/stats-section";
import { CalculatorSection } from "@/components/pati/calculator-section";
import { CatalogueSection } from "@/components/pati/catalogue-section";
import { GuideSection } from "@/components/pati/guide-section";
import { AboutSection } from "@/components/pati/about-section";
import { NewsletterSection } from "@/components/pati/newsletter-section";
import { SiteFooter } from "@/components/pati/site-footer";
import { CartDrawer } from "@/components/pati/cart-drawer";
import { ComparisonModal } from "@/components/pati/comparison-modal";
import { ReviewsModal } from "@/components/pati/reviews-modal";
import { GalleryModal } from "@/components/pati/gallery-modal";
import { GuideModal } from "@/components/pati/guide-modal";
import { InvoiceModal } from "@/components/pati/invoice-modal";
import { InvoiceHistoryModal } from "@/components/pati/invoice-history-modal";

export default function Page() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
        <Notification />
        <SiteHeader />

        <main>
          <HeroSection />
          <StatsSection />
          <CalculatorSection />
          <CatalogueSection />
          <GuideSection />
          <AboutSection />
          <NewsletterSection />
        </main>

        <SiteFooter />

        {/* Overlays / modals (rendus conditionnellement via le contexte) */}
        <CartDrawer />
        <ComparisonModal />
        <ReviewsModal />
        <GalleryModal />
        <GuideModal />
        <InvoiceModal />
        <InvoiceHistoryModal />
      </div>
    </StoreProvider>
  );
}
