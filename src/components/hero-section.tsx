import Image from "next/image";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ProductInfoDialog } from "@/components/product-info-dialog";
import {
  SITE_CONFIG,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";

export function HeroSection() {
  return (
    <section id="beranda" className="pt-4 pb-8 sm:pt-6 sm:pb-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[10px] border border-border bg-[linear-gradient(135deg,#FFFFFF_0%,#EAF4F2_48%,#C5E4DE_100%)] p-6 sm:p-10 lg:p-14 xl:p-16 shadow-[0_8px_32px_-12px_rgba(22,118,101,0.12)]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy & Conversion Column */}
            <div className="flex flex-col items-start lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="surface">
                  NATURAL WELLNESS
                </Badge>

                <Tooltip>
                  <TooltipTrigger
                    render={
                      <button
                        type="button"
                        className="inline-flex h-7 items-center gap-1.5 rounded-[10px] border border-primary/25 bg-primary/10 px-3.5 text-xs font-semibold text-primary-hover transition-colors hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    }
                  >
                    <ShieldCheck className="size-3.5" />
                    BPOM {SITE_CONFIG.legal.izinEdar}
                  </TooltipTrigger>
                  <TooltipContent>
                    Izin edar resmi Badan POM RI atas nama{" "}
                    {SITE_CONFIG.company}
                  </TooltipContent>
                </Tooltip>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px] xl:text-[64px]">
                Nutrisi alami. Untuk keseharian Anda.
              </h1>

              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Kenali <strong className="font-semibold text-foreground">Channa Seven</strong> — minyak
                ikan gabus (<span className="italic">Channa striata</span>) kaya
                albumin 3,4 gr%, Omega-3 (EPA &amp; DHA), Omega-6, Omega-9,
                asam amino esensial, zinc, dan tembaga dalam kemasan 70 kapsul
                @ 400 mg.
              </p>

              {/* Price & Quick Spec Anchor */}
              <div className="mt-7 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[10px] border border-border bg-surface/90 px-5 py-3 shadow-2xs">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Harga Resmi
                  </span>
                  <span className="text-2xl font-extrabold tracking-tight text-foreground tabular-nums">
                    {formatRupiah(SITE_CONFIG.product.priceNormal)}
                  </span>
                </div>
                <div className="hidden h-8 w-px bg-border sm:block" />
                <div className="text-xs text-muted-foreground">
                  <span className="block font-semibold text-foreground">
                    {SITE_CONFIG.product.packaging}
                  </span>
                  <span>Konsumsi 1–2 kapsul / hari setelah makan</span>
                </div>
              </div>

              {/* Primary & Secondary Pill CTAs */}
              <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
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
                  className="w-full bg-surface/75 sm:w-auto"
                  render={<a href="#mengenal-produk" />}
                >
                  Lihat Produk
                </Button>

                <ProductInfoDialog
                  triggerLabel="Info BPOM & Dosis"
                  triggerVariant="ghost"
                  triggerSize="default"
                  triggerClassName="text-muted-foreground hover:text-foreground"
                />
              </div>
            </div>

            {/* Right Product Photography Stage */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              {/* Subtle concentric wellness rings */}
              <div
                aria-hidden="true"
                className="relative flex aspect-square w-full max-w-[440px] items-center justify-center rounded-[10px] border border-sage/35 bg-surface/35 p-4 sm:p-5"
              >
                <div className="relative flex size-full items-center justify-center rounded-[10px] border border-mint/60 bg-surface/45 p-3 sm:p-4">
                  <div className="relative size-full max-h-[370px] max-w-[330px]">
                    <Image
                      src={SITE_CONFIG.product.images.cutout}
                      alt="Kemasan resmi Channa Seven Minyak Ikan Gabus 70 kapsul @ 400 mg"
                      fill
                      priority
                      sizes="(max-width: 1024px) 85vw, 38vw"
                      className="object-contain drop-shadow-[0_24px_32px_rgba(22,118,101,0.18)]"
                    />
                  </div>
                </div>
              </div>

              {/* Clean floating nutrient pills outside packaging */}
              <div className="absolute top-3 right-0 sm:top-6 sm:right-2 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(5,7,7,0.12)]">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Kandungan Utama
                </p>
                <p className="text-sm font-bold text-primary">Albumin 3,4 gr%</p>
              </div>

              <div className="absolute bottom-3 left-0 sm:bottom-6 sm:left-2 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(5,7,7,0.12)]">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Asam Lemak Esensial
                </p>
                <p className="text-sm font-bold text-foreground">
                  Omega-3 · 6 · 9
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
