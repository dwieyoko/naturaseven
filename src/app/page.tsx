import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { TrustIndicatorsStrip } from "@/components/trust-indicators-strip";
import { NutritionBentoSection } from "@/components/nutrition-bento-section";
import { EditorialProductSection } from "@/components/editorial-product-section";
import { ProductCompositionSection } from "@/components/product-composition-section";
import { ConsumptionSection } from "@/components/consumption-section";
import { PricingCtaSection } from "@/components/pricing-cta-section";
import { TrustTestimonialsSection } from "@/components/trust-testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { PartnershipPreviewSection } from "@/components/partnership-preview-section";
import { ContactFooter } from "@/components/contact-footer";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { SITE_CONFIG } from "@/data/natura-seven";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: SITE_CONFIG.product.name,
    description: SITE_CONFIG.product.summary,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brand,
    },
    offers: {
      "@type": "Offer",
      price: SITE_CONFIG.product.priceNormal,
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <SiteHeader activePath="/" />
      <main className="flex-1 pb-20 md:pb-0">
        <HeroSection />
        <TrustIndicatorsStrip />
        <NutritionBentoSection />
        <EditorialProductSection />
        <ProductCompositionSection />
        <ConsumptionSection />
        <PricingCtaSection />
        <TrustTestimonialsSection />
        <FaqSection />
        <PartnershipPreviewSection />
      </main>
      <ContactFooter />
      <MobileStickyCta />
    </>
  );
}
