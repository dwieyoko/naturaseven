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
  navLabel: string;
  tag: string;
  headline: string;
  description: string;
  visualType: "cutout" | "studio";
  topCallout: { label: string; value: string };
  bottomCallout: { label: string; value: string };
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "nutrisi",
    navLabel: "Nutrisi Alami",
    tag: "NATURAL WELLNESS",
    headline: "Nutrisi alami. Untuk keseharian Anda.",
    description:
      "Kenali Channa Seven — minyak ikan gabus (Channa striata) kaya albumin 3,4 gr%, Omega-3 (EPA & DHA), Omega-6, Omega-9, asam amino esensial, zinc, dan tembaga dalam kemasan 70 kapsul @ 400 mg.",
    visualType: "cutout",
    topCallout: { label: "Kandungan Utama", value: "Albumin 3,4 gr%" },
    bottomCallout: { label: "Asam Lemak Esensial", value: "Omega-3 · 6 · 9" },
  },
  {
    id: "kualitas",
    navLabel: "Kualitas BPOM",
    tag: "TERDAFTAR RESMI BPOM",
    headline: "Ekstrak murni. Teruji dan tepercaya.",
    description:
      "Diformulasikan dari Oleum Channa striata 400 mg per kapsul dengan segel hologram keaslian oleh PT Tujuh Pilar Mulia untuk membantu menjaga kadar albumin dan pemulihan jaringan tubuh.",
    visualType: "studio",
    topCallout: { label: "Izin Edar Resmi", value: SITE_CONFIG.legal.izinEdar },
    bottomCallout: { label: "Komposisi Murni", value: "400 mg / Kapsul" },
  },
  {
    id: "konsumsi",
    navLabel: "Praktis Harian",
    tag: "70 KAPSUL @ 400 MG",
    headline: "Praktis dikonsumsi. Pesan langsung.",
    description:
      "Cukup 1–2 kapsul per hari setelah makan. Dapatkan produk asli Channa Seven dengan harga konsumen resmi Rp 350.000 atau konsultasi langsung melalui WhatsApp resmi.",
    visualType: "cutout",
    topCallout: { label: "Aturan Pakai", value: "1–2 Kapsul / Hari" },
    bottomCallout: {
      label: "Harga Konsumen",
      value: formatRupiah(SITE_CONFIG.product.priceNormal),
    },
  },
] as const;

const SLIDE_INTERVAL_MS = 5000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const touchStartX = React.useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;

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
  }, [activeIndex, isPaused, slideCount]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 48) {
      goTo(diff > 0 ? activeIndex + 1 : activeIndex - 1);
    }
    touchStartX.current = null;
  };

  return (
    <section id="beranda" className="pt-4 pb-8 sm:pt-6 sm:pb-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Sorotan produk Channa Seven"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden rounded-[10px] border border-navy-royal/45 bg-navy-stage text-surface shadow-[0_20px_50px_-18px_rgba(11,21,40,0.55)]"
        >
          {/* Horizontal Sliding Track */}
          <div
            data-testid="hero-slider-track"
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const HeadingTag = idx === 0 ? "h1" : "h2";
              return (
                <div
                  key={slide.id}
                  aria-hidden={idx !== activeIndex}
                  className="w-full shrink-0 px-6 pt-8 pb-20 sm:px-16 sm:pt-12 sm:pb-18 lg:px-20 lg:pt-14 lg:pb-18"
                >
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
                    {/* Left Copy & Conversion Controls */}
                    <div className="flex flex-col items-start lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge
                          variant="outline"
                          className="border-surface/25 bg-surface/10 text-surface"
                        >
                          {slide.tag}
                        </Badge>

                        <Tooltip>
                          <TooltipTrigger
                            render={
                              <button
                                type="button"
                                tabIndex={idx === activeIndex ? 0 : -1}
                                className="inline-flex h-7 items-center gap-1.5 rounded-[10px] border border-surface/25 bg-surface/10 px-3.5 text-xs font-semibold text-surface transition-colors hover:bg-surface/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface"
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

                      <HeadingTag className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-surface sm:text-5xl lg:text-[54px] xl:text-[60px]">
                        {slide.headline}
                      </HeadingTag>

                      <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ice/85 sm:text-lg">
                        {slide.description}
                      </p>

                      {/* Price & Quick Spec Anchor */}
                      <div className="mt-7 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[10px] border border-surface/20 bg-surface/10 px-5 py-3 text-surface">
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ice/80">
                            Harga Resmi
                          </span>
                          <span className="text-2xl font-extrabold tracking-tight tabular-nums">
                            {formatRupiah(SITE_CONFIG.product.priceNormal)}
                          </span>
                        </div>
                        <div className="hidden h-8 w-px bg-surface/20 sm:block" />
                        <div className="text-xs text-ice/85">
                          <span className="block font-semibold text-surface">
                            {SITE_CONFIG.product.packaging}
                          </span>
                          <span>Konsumsi 1–2 kapsul / hari setelah makan</span>
                        </div>
                      </div>

                      {/* Primary & Secondary CTAs */}
                      <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto">
                        <Button
                          size="lg"
                          variant="surface"
                          className="w-full sm:w-auto"
                          tabIndex={idx === activeIndex ? 0 : -1}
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
                          className="w-full border-surface/35 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface sm:w-auto"
                          tabIndex={idx === activeIndex ? 0 : -1}
                          render={<a href="#mengenal-produk" />}
                        >
                          Lihat Produk
                        </Button>

                        <ProductInfoDialog
                          triggerLabel="Info BPOM & Dosis"
                          triggerVariant="ghost"
                          triggerSize="default"
                          triggerClassName="text-ice hover:bg-surface/10 hover:text-surface"
                        />
                      </div>
                    </div>

                    {/* Right Product Visual Stage */}
                    <div className="relative flex items-center justify-center lg:col-span-5">
                      <div className="relative flex w-full max-w-[430px] items-center justify-center">
                        {slide.visualType === "studio" ? (
                          <div className="relative aspect-square w-full overflow-hidden rounded-[10px] border border-surface/20 bg-navy-deep shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)]">
                            <Image
                              src={SITE_CONFIG.product.images.hero}
                              alt="Kemasan asli Channa Seven di atas batu alam dengan rosemary dan kain linen"
                              fill
                              priority={idx === 0}
                              sizes="(max-width: 1024px) 85vw, 38vw"
                              className="object-cover object-center"
                            />
                          </div>
                        ) : (
                          <div className="relative flex aspect-square w-full items-center justify-center rounded-[10px] border border-surface/15 bg-surface/5 p-4 sm:p-5">
                            <div className="relative flex size-full items-center justify-center rounded-[10px] border border-surface/20 bg-surface/10 p-3 sm:p-4">
                              <div className="animate-hero-float relative size-full max-h-[350px] max-w-[310px]">
                                <Image
                                  src={SITE_CONFIG.product.images.cutout}
                                  alt="Kemasan resmi Channa Seven Minyak Ikan Gabus 70 kapsul @ 400 mg"
                                  fill
                                  priority={idx === 0}
                                  sizes="(max-width: 1024px) 85vw, 38vw"
                                  className="object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.5)]"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Callout Badges */}
                        <div className="absolute top-3 right-0 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_10px_28px_-8px_rgba(0,0,0,0.35)] sm:top-5 sm:right-2">
                          <p className="text-[11px] font-medium text-muted-foreground">
                            {slide.topCallout.label}
                          </p>
                          <p className="text-sm font-bold text-primary">
                            {slide.topCallout.value}
                          </p>
                        </div>

                        <div className="absolute bottom-3 left-0 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_10px_28px_-8px_rgba(0,0,0,0.35)] sm:bottom-5 sm:left-2">
                          <p className="text-[11px] font-medium text-muted-foreground">
                            {slide.bottomCallout.label}
                          </p>
                          <p className="text-sm font-bold text-foreground">
                            {slide.bottomCallout.value}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Standard Left & Right Arrow Controls */}
          <button
            type="button"
            aria-label="Slide sebelumnya"
            onClick={() => goTo(activeIndex - 1)}
            className="absolute bottom-4 left-4 z-10 flex size-9 items-center justify-center rounded-[10px] border border-surface/25 bg-navy-deep/80 text-surface backdrop-blur-xs transition-all hover:border-surface/60 hover:bg-surface hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface sm:bottom-auto sm:top-1/2 sm:left-4 sm:size-10 sm:-translate-y-1/2"
          >
            <ChevronLeft className="size-5" />
          </button>

          <button
            type="button"
            aria-label="Slide berikutnya"
            onClick={() => goTo(activeIndex + 1)}
            className="absolute right-4 bottom-4 z-10 flex size-9 items-center justify-center rounded-[10px] border border-surface/25 bg-navy-deep/80 text-surface backdrop-blur-xs transition-all hover:border-surface/60 hover:bg-surface hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface sm:right-4 sm:bottom-auto sm:top-1/2 sm:size-10 sm:-translate-y-1/2"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Standard Bottom Pagination Dots */}
          <div
            role="tablist"
            aria-label="Pilih slide hero"
            className="absolute bottom-5.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-6"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.navLabel}`}
                  onClick={() => goTo(idx)}
                  className={cn(
                    "h-2.5 rounded-[10px] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface",
                    isActive
                      ? "w-8 bg-surface shadow-xs"
                      : "w-2.5 bg-surface/35 hover:bg-surface/65"
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
