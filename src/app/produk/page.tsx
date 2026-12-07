import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, FlaskConical, HeartPulse, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ContactFooter } from "@/components/contact-footer";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { ProductCatalogView } from "@/components/product-catalog-view";
import { ProductCompositionSection } from "@/components/product-composition-section";
import { ConsumptionSection } from "@/components/consumption-section";
import { FaqSection } from "@/components/faq-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  SITE_CONFIG,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    "Katalog resmi produk Natura Seven: Channa Seven (Minyak Ikan Gabus) 70 Kapsul @ 400 mg, BPOM POM TR263016481, kandungan albumin 3,4 gr%, aturan konsumsi, dan harga resmi.",
  alternates: {
    canonical: "/produk",
  },
};

const WHY_CHANNA = [
  {
    icon: FlaskConical,
    title: "Kandungan Lengkap",
    description:
      "Albumin 3,4 gr%, Omega-3 (EPA & DHA), Omega-6, Omega-9, asam amino esensial, zinc, dan tembaga dalam satu produk.",
  },
  {
    icon: ShieldCheck,
    title: "Terdaftar BPOM",
    description: `Izin edar resmi ${SITE_CONFIG.legal.izinEdar} dari Badan Pengawas Obat dan Makanan Republik Indonesia.`,
  },
  {
    icon: HeartPulse,
    title: "Dukungan Harian",
    description:
      "Mendukung pemulihan pasca operasi, kadar albumin, dan daya tahan tubuh sebagai bagian dari pola hidup sehat.",
  },
] as const;

export default function ProdukPage() {
  return (
    <>
      <SiteHeader activePath="/produk" />
      <main className="flex-1 pb-20 md:pb-0">
        {/* Hero */}
        <section className="pt-4 pb-8 sm:pt-6 sm:pb-10">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-[10px] border border-gold/25 bg-navy-stage p-6 text-surface sm:p-10 lg:p-14 shadow-[0_24px_54px_-18px_rgba(7,16,32,0.52)]">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center gap-2 text-xs font-medium text-ice/80"
              >
                <Link href="/" className="hover:text-surface transition-colors">
                  Beranda
                </Link>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-surface">Produk</span>
              </nav>

              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <Badge
                    variant="outline"
                    className="mb-4 border-gold/40 bg-gold/10 text-gold"
                  >
                    <ShieldCheck className="text-gold" data-icon="inline-start" />
                    Katalog Produk · BPOM {SITE_CONFIG.legal.izinEdar}
                  </Badge>
                  <h1 className="font-display text-[clamp(2.125rem,4vw,3.375rem)] leading-[1.08] text-surface">
                    Solusi Kesehatan Alami &amp;{" "}
                    <span className="italic text-gold">Terdaftar Resmi</span>
                  </h1>
                  <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ice/85 sm:text-lg">
                    Temukan suplemen minyak ikan gabus{" "}
                    <strong className="text-surface">Channa Seven</strong>{" "}
                    dengan kandungan alami, izin edar resmi BPOM, dan layanan
                    konsultasi langsung via WhatsApp.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Button
                      variant="surface"
                      size="lg"
                      render={
                        <a
                          href={WHATSAPP_PURCHASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      Beli via WhatsApp
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-surface/35 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface"
                      render={
                        <a
                          href={WHATSAPP_CONSULT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      Konsultasi Gratis
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <Card variant="glass-dark" className="border-gold/30">
                    <CardContent className="flex items-center gap-5">
                      <div className="glass-dark relative size-28 shrink-0 rounded-[10px] border border-gold/25 p-2">
                        <Image
                          src={SITE_CONFIG.product.images.cutout}
                          alt={SITE_CONFIG.product.name}
                          fill
                          priority
                          sizes="112px"
                          className="object-contain p-1.5 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gold">
                          Produk Unggulan
                        </p>
                        <h2 className="mt-0.5 text-lg font-extrabold text-surface">
                          {SITE_CONFIG.product.name}
                        </h2>
                        <p className="text-xs text-ice/80">
                          {SITE_CONFIG.product.packaging}
                        </p>
                        <p className="mt-2 text-2xl font-extrabold text-surface tabular-nums">
                          {formatRupiah(SITE_CONFIG.product.priceNormal)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProductCatalogView />

        {/* Kenapa Channa Seven */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-primary">
                Kenapa Channa Seven?
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
                Diformulasikan untuk Kesehatan Anda
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {WHY_CHANNA.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="hover:-translate-y-0.5">
                    <CardHeader className="pb-2">
                      <span className="flex size-11 items-center justify-center rounded-[10px] bg-primary text-primary-foreground shadow-xs">
                        <Icon className="size-5" />
                      </span>
                      <CardTitle className="pt-2 text-xl font-bold text-foreground">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <ProductCompositionSection />
        <ConsumptionSection />
        <FaqSection />
      </main>
      <ContactFooter />
      <MobileStickyCta />
    </>
  );
}
