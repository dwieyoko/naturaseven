"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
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
import { cn } from "cn";

interface HeroSlide {
  id: string;
  code: string;
  navLabel: string;
  tag: string;
  headline: string;
  description: string;
  variant: "cutout-light" | "studio-photo" | "cutout-navy";
  topCallout: { label: string; value: string };
  bottomCallout: { label: string; value: string };
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "nutrisi",
    code: "01",
    navLabel: "Nutrisi Alami",
    tag: "NATURAL WELLNESS",
    headline: "Nutrisi alami. Untuk keseharian Anda.",
    description:
      "Kenali Channa Seven — minyak ikan gabus (Channa striata) kaya albumin 3,4 gr%, Omega-3 (EPA & DHA), Omega-6, Omega-9, asam amino esensial, zinc, dan tembaga dalam kemasan 70 kapsul @ 400 mg.",
    variant: "cutout-light",
    topCallout: { label: "Kandungan Utama", value: "Albumin 3,4 gr%" },
    bottomCallout: { label: "Asam Lemak Esensial", value: "Omega-3 · 6 · 9" },
  },
  {
    id: "kualitas",
    code: "02",
    navLabel: "Kualitas BPOM",
    tag: "TERDAFTAR RESMI BPOM",
    headline: "Ekstrak murni. Teruji dan tepercaya.",
    description:
      "Diformulasikan dari Oleum Channa striata 400 mg per kapsul dengan segel hologram keaslian oleh PT Tujuh Pilar Mulia untuk membantu menjaga kadar albumin dan pemulihan jaringan tubuh.",
    variant: "studio-photo",
    topCallout: { label: "Izin Edar Resmi", value: SITE_CONFIG.legal.izinEdar },
    bottomCallout: { label: "Komposisi Murni", value: "400 mg / Kapsul" },
  },
  {
    id: "konsumsi",
    code: "03",
    navLabel: "Praktis Harian",
    tag: "70 KAPSUL @ 400 MG",
    headline: "Praktis dikonsumsi. Pesan langsung.",
    description:
      "Cukup 1–2 kapsul per hari setelah makan. Dapatkan produk asli Channa Seven dengan harga konsumen resmi Rp 350.000 atau konsultasi langsung melalui WhatsApp resmi.",
    variant: "cutout-navy",
    topCallout: { label: "Aturan Pakai", value: "1–2 Kapsul / Hari" },
    bottomCallout: {
      label: "Harga Konsumen",
      value: formatRupiah(SITE_CONFIG.product.priceNormal),
    },
  },
] as const;

const SLIDE_INTERVAL_MS = 6000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goTo = React.useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount]
  );

  React.useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const isDarkStage = activeSlide.variant === "cutout-navy";

  return (
    <section id="beranda" className="pt-4 pb-8 sm:pt-6 sm:pb-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className={cn(
            "relative overflow-hidden rounded-[10px] border transition-colors duration-500 p-6 sm:p-10 lg:p-14 xl:p-16",
            isDarkStage
              ? "border-foreground/80 bg-[linear-gradient(135deg,#0B1528_0%,#132648_58%,#1D3866_100%)] text-surface shadow-[0_16px_42px_-16px_rgba(11,21,40,0.45)]"
              : "border-border bg-[linear-gradient(135deg,#FFFFFF_0%,#F2F6FC_48%,#E4ECF8_100%)] text-foreground shadow-[0_8px_32px_-12px_rgba(22,44,82,0.12)]"
          )}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Animated Copy & Fixed Conversion Controls */}
            <div className="flex flex-col items-start lg:col-span-7">
              <div
                key={`copy-${activeSlide.id}`}
                className="animate-hero-reveal flex flex-col items-start"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge
                    variant={isDarkStage ? "outline" : "surface"}
                    className={
                      isDarkStage
                        ? "border-surface/25 bg-surface/10 text-surface"
                        : ""
                    }
                  >
                    {activeSlide.tag}
                  </Badge>

                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <button
                          type="button"
                          className={cn(
                            "inline-flex h-7 items-center gap-1.5 rounded-[10px] border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isDarkStage
                              ? "border-surface/25 bg-surface/10 text-surface hover:bg-surface/20"
                              : "border-primary/20 bg-primary/10 text-primary hover:bg-primary/15"
                          )}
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

                <h1
                  className={cn(
                    "mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[56px] xl:text-[62px]",
                    isDarkStage ? "text-surface" : "text-foreground"
                  )}
                >
                  {activeSlide.headline}
                </h1>

                <p
                  className={cn(
                    "mt-5 max-w-[54ch] text-base leading-relaxed sm:text-lg",
                    isDarkStage ? "text-surface/80" : "text-muted-foreground"
                  )}
                >
                  {activeSlide.description}
                </p>
              </div>

              {/* Price & Quick Spec Anchor */}
              <div
                className={cn(
                  "mt-7 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[10px] border px-5 py-3 shadow-2xs transition-colors duration-300",
                  isDarkStage
                    ? "border-surface/20 bg-surface/10 text-surface"
                    : "border-border bg-surface/95 text-foreground"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "block text-[11px] font-semibold uppercase tracking-wider",
                      isDarkStage ? "text-surface/75" : "text-muted-foreground"
                    )}
                  >
                    Harga Resmi
                  </span>
                  <span className="text-2xl font-extrabold tracking-tight tabular-nums">
                    {formatRupiah(SITE_CONFIG.product.priceNormal)}
                  </span>
                </div>
                <div
                  className={cn(
                    "hidden h-8 w-px sm:block",
                    isDarkStage ? "bg-surface/20" : "bg-border"
                  )}
                />
                <div
                  className={cn(
                    "text-xs",
                    isDarkStage ? "text-surface/80" : "text-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "block font-semibold",
                      isDarkStage ? "text-surface" : "text-foreground"
                    )}
                  >
                    {SITE_CONFIG.product.packaging}
                  </span>
                  <span>Konsumsi 1–2 kapsul / hari setelah makan</span>
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto">
                <Button
                  size="lg"
                  variant={isDarkStage ? "surface" : "default"}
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
                  className={cn(
                    "w-full sm:w-auto",
                    isDarkStage
                      ? "border-surface/35 bg-transparent text-surface hover:bg-surface/10 hover:text-surface"
                      : "bg-surface/80"
                  )}
                  render={<a href="#mengenal-produk" />}
                >
                  Lihat Produk
                </Button>

                <ProductInfoDialog
                  triggerLabel="Info BPOM & Dosis"
                  triggerVariant="ghost"
                  triggerSize="default"
                  triggerClassName={
                    isDarkStage
                      ? "text-surface/85 hover:bg-surface/10 hover:text-surface"
                      : "text-muted-foreground hover:text-foreground"
                  }
                />
              </div>
            </div>

            {/* Right Animated Visual Stage */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              <div
                key={`visual-${activeSlide.id}`}
                className="animate-hero-reveal relative flex w-full max-w-[440px] items-center justify-center"
              >
                {activeSlide.variant === "studio-photo" ? (
                  <div className="relative aspect-square w-full overflow-hidden rounded-[10px] border border-border bg-surface shadow-[0_18px_40px_-16px_rgba(11,21,40,0.28)]">
                    <Image
                      src={SITE_CONFIG.product.images.hero}
                      alt="Kemasan asli Channa Seven di atas batu alam dengan rosemary dan kain linen"
                      fill
                      priority
                      sizes="(max-width: 1024px) 85vw, 38vw"
                      className="object-cover object-center"
                    />
                  </div>
                ) : (
                  <div
                    className={cn(
                      "relative flex aspect-square w-full items-center justify-center rounded-[10px] border p-4 sm:p-5",
                      isDarkStage
                        ? "border-surface/20 bg-surface/5"
                        : "border-border bg-surface/55"
                    )}
                  >
                    <div
                      className={cn(
                        "relative flex size-full items-center justify-center rounded-[10px] border p-3 sm:p-4",
                        isDarkStage
                          ? "border-surface/20 bg-surface/10"
                          : "border-accent bg-surface/75"
                      )}
                    >
                      <div className="animate-hero-float relative size-full max-h-[360px] max-w-[320px]">
                        <Image
                          src={SITE_CONFIG.product.images.cutout}
                          alt="Kemasan resmi Channa Seven Minyak Ikan Gabus 70 kapsul @ 400 mg"
                          fill
                          priority
                          sizes="(max-width: 1024px) 85vw, 38vw"
                          className={cn(
                            "object-contain",
                            isDarkStage
                              ? "drop-shadow-[0_24px_36px_rgba(0,0,0,0.45)]"
                              : "drop-shadow-[0_24px_32px_rgba(22,44,82,0.22)]"
                          )}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Floating kinetic metric callouts */}
                <div className="animate-hero-reveal absolute top-3 right-0 sm:top-5 sm:right-2 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_8px_24px_-8px_rgba(11,21,40,0.16)]">
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {activeSlide.topCallout.label}
                  </p>
                  <p className="text-sm font-bold text-primary">
                    {activeSlide.topCallout.value}
                  </p>
                </div>

                <div className="animate-hero-reveal absolute bottom-3 left-0 sm:bottom-5 sm:left-2 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_8px_24px_-8px_rgba(11,21,40,0.16)]">
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {activeSlide.bottomCallout.label}
                  </p>
                  <p className="text-sm font-bold text-foreground">
                    {activeSlide.bottomCallout.value}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Slider Controls & Progress Indicators */}
          <div
            className={cn(
              "mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-5",
              isDarkStage ? "border-surface/15" : "border-border"
            )}
          >
            <div
              role="tablist"
              aria-label="Pilih slide hero"
              className="flex flex-wrap items-center gap-2"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goTo(idx)}
                    className={cn(
                      "group relative flex items-center gap-2 overflow-hidden rounded-[10px] border px-3.5 py-2 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? isDarkStage
                          ? "border-surface/40 bg-surface text-foreground"
                          : "border-primary bg-primary text-primary-foreground"
                        : isDarkStage
                          ? "border-surface/20 bg-surface/5 text-surface/75 hover:bg-surface/15 hover:text-surface"
                          : "border-border bg-surface/80 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span className="tabular-nums opacity-75">{slide.code}</span>
                    <span className="hidden sm:inline">{slide.navLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label="Slide sebelumnya"
                onClick={() => goTo(activeIndex - 1)}
                className={
                  isDarkStage
                    ? "border-surface/30 bg-surface/10 text-surface hover:bg-surface/20 hover:text-surface"
                    : "bg-surface"
                }
              >
                <ChevronLeft />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label="Slide berikutnya"
                onClick={() => goTo(activeIndex + 1)}
                className={
                  isDarkStage
                    ? "border-surface/30 bg-surface/10 text-surface hover:bg-surface/20 hover:text-surface"
                    : "bg-surface"
                }
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
