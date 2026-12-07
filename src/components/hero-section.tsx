"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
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
import { trackConversionEvent } from "@/lib/analytics";
import { cn } from "cn";

interface HeroSlide {
  id: string;
  code: string;
  navLabel: string;
  tag: string;
  headlineStart: string;
  headlineAccent: string;
  description: string;
  visualType: "cutout-spotlight" | "studio-kenburns" | "routine-showcase";
  spotlightPosition: string;
  topCallout: { label: string; value: string };
  bottomCallout: { label: string; value: string };
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "nutrisi",
    code: "01",
    navLabel: "Nutrisi Alami",
    tag: "NATURAL WELLNESS",
    headlineStart: "Nutrisi alami.",
    headlineAccent: "Untuk keseharian Anda.",
    description:
      "Kenali Channa Seven — minyak ikan gabus (Channa striata) kaya albumin 3,4 gr%, Omega-3 (EPA & DHA), Omega-6, Omega-9, asam amino esensial, zinc, dan tembaga dalam kemasan 70 kapsul @ 400 mg.",
    visualType: "cutout-spotlight",
    spotlightPosition: "76% 32%",
    topCallout: { label: "Kandungan Utama", value: "Albumin 3,4 gr%" },
    bottomCallout: { label: "Asam Lemak Esensial", value: "Omega-3 · 6 · 9" },
  },
  {
    id: "kualitas",
    code: "02",
    navLabel: "Kualitas BPOM",
    tag: "TERDAFTAR RESMI BPOM",
    headlineStart: "Ekstrak murni.",
    headlineAccent: "Teruji dan tepercaya.",
    description:
      "Diformulasikan dari Oleum Channa striata 400 mg per kapsul dengan segel hologram keaslian oleh PT Tujuh Pilar Mulia untuk membantu menjaga kadar albumin dan pemulihan jaringan tubuh.",
    visualType: "studio-kenburns",
    spotlightPosition: "68% 45%",
    topCallout: { label: "Izin Edar Resmi", value: SITE_CONFIG.legal.izinEdar },
    bottomCallout: { label: "Komposisi Murni", value: "400 mg / Kapsul" },
  },
  {
    id: "konsumsi",
    code: "03",
    navLabel: "Praktis Harian",
    tag: "70 KAPSUL @ 400 MG",
    headlineStart: "Praktis dikonsumsi.",
    headlineAccent: "Pesan langsung.",
    description:
      "Cukup 1–2 kapsul per hari setelah makan. Dapatkan produk asli Channa Seven dengan harga konsumen resmi Rp 350.000 atau konsultasi langsung melalui WhatsApp resmi.",
    visualType: "routine-showcase",
    spotlightPosition: "80% 55%",
    topCallout: { label: "Aturan Pakai", value: "1–2 Kapsul / Hari" },
    bottomCallout: {
      label: "Harga Konsumen",
      value: formatRupiah(SITE_CONFIG.product.priceNormal),
    },
  },
] as const;

const SLIDE_INTERVAL_MS = 5000;
const SLIDE_INTERVAL_S = SLIDE_INTERVAL_MS / 1000;
const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

function HeroVisualStage({
  slide,
  direction,
}: {
  slide: HeroSlide;
  direction: number;
}) {
  if (slide.visualType === "studio-kenburns") {
    return (
      <div className="relative flex w-full max-w-[205px] items-center justify-center sm:max-w-[340px] lg:max-w-[430px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: direction * 1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.65, ease: EASE_LUXURY }}
          className="relative aspect-[4/3.1] w-full overflow-hidden rounded-[10px] border border-gold/30 bg-navy-deep shadow-[0_24px_52px_-14px_rgba(0,0,0,0.58)] sm:aspect-square"
        >
          <motion.div
            initial={{ scale: 1.02 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 5.2, ease: "linear" }}
            className="relative size-full"
          >
            <Image
              src={SITE_CONFIG.product.images.hero}
              alt="Kemasan asli Channa Seven di atas batu alam dengan rosemary dan kain linen"
              fill
              sizes="(max-width: 1024px) 80vw, 38vw"
              className="object-cover object-center"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,16,32,0.08)_0%,rgba(7,16,32,0.42)_100%)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: [0, -5, 0] }}
          transition={{
            opacity: { duration: 0.45, delay: 0.2 },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="hidden sm:block absolute top-4 right-2 rounded-[10px] border border-gold/35 bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_14px_32px_-8px_rgba(0,0,0,0.4)]"
        >
          <p className="text-[11px] font-medium text-muted-foreground">
            {slide.topCallout.label}
          </p>
          <p className="text-sm font-bold text-primary">
            {slide.topCallout.value}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: [0, 5, 0] }}
          transition={{
            opacity: { duration: 0.45, delay: 0.3 },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="hidden sm:block absolute bottom-4 left-2 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_14px_32px_-8px_rgba(0,0,0,0.4)]"
        >
          <p className="text-[11px] font-medium text-muted-foreground">
            {slide.bottomCallout.label}
          </p>
          <p className="text-sm font-bold text-foreground">
            {slide.bottomCallout.value}
          </p>
        </motion.div>
      </div>
    );
  }

  if (slide.visualType === "routine-showcase") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_LUXURY }}
        className="w-full max-w-[238px] sm:max-w-[380px] lg:max-w-[440px]"
      >
        <div className="rounded-[10px] border border-gold/30 bg-surface/8 p-3 sm:p-5 backdrop-blur-xs shadow-[0_24px_52px_-16px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-3 sm:gap-5">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative size-20 shrink-0 rounded-[10px] border border-gold/25 bg-navy-deep/80 p-1.5 sm:size-34 sm:p-2"
            >
              <Image
                src={SITE_CONFIG.product.images.cutout}
                alt="Kemasan Channa Seven 70 Kapsul @ 400 mg"
                fill
                sizes="140px"
                className="object-contain p-1 drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]"
              />
            </motion.div>

            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-[10px] border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                Rutinitas Harian
              </span>
              <p className="mt-1.5 text-sm font-bold text-surface sm:text-base">
                {SITE_CONFIG.product.packaging}
              </p>
              <ul className="mt-2 hidden sm:flex flex-col gap-1.5 text-xs text-ice/85">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 shrink-0 text-gold" />
                  <span>1–2 kapsul / hari setelah makan</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 shrink-0 text-gold" />
                  <span>Segel hologram resmi {SITE_CONFIG.brand}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-3 hidden sm:grid grid-cols-2 gap-2.5 border-t border-surface/15 pt-3.5">
            <div className="rounded-[10px] border border-surface/15 bg-navy-deep/70 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                Harga Konsumen
              </p>
              <p className="mt-0.5 text-base font-bold text-surface tabular-nums">
                {formatRupiah(SITE_CONFIG.product.priceNormal)}
              </p>
            </div>
            <Link
              href="/peringkat"
              className="rounded-[10px] border border-gold/25 bg-gold/10 p-3 transition-colors hover:bg-gold/20"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                Harga Mitra
              </p>
              <p className="mt-0.5 text-base font-bold text-surface tabular-nums">
                {formatRupiah(SITE_CONFIG.product.priceMember)}
              </p>
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  // Slide 01: Cutout Spotlight with subtle rotating gold halo & floating stat cards
  return (
    <div className="relative flex w-full max-w-[195px] items-center justify-center sm:max-w-[340px] lg:max-w-[430px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: direction * -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.65, ease: EASE_LUXURY }}
        className="relative flex aspect-[4/3.1] w-full items-center justify-center rounded-[10px] border border-surface/15 bg-surface/5 p-2.5 sm:aspect-square sm:p-5"
      >
        {/* Subtle pulsing champagne-gold core glow */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-6 rounded-[10px] bg-[radial-gradient(circle,rgba(212,175,106,0.22)_0%,transparent_68%)]"
        />

        <div className="relative flex size-full items-center justify-center rounded-[10px] border border-gold/30 bg-surface/10 p-2 sm:p-4">
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="relative size-full max-h-[135px] max-w-[125px] sm:max-h-[340px] sm:max-w-[300px]"
          >
            <Image
              src={SITE_CONFIG.product.images.cutout}
              alt="Kemasan resmi Channa Seven Minyak Ikan Gabus 70 kapsul @ 400 mg"
              fill
              priority
              sizes="(max-width: 1024px) 75vw, 38vw"
              className="object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.58)]"
            />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.2 },
          x: { duration: 0.45, delay: 0.2, ease: EASE_LUXURY },
          y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden sm:block absolute top-4 right-2 rounded-[10px] border border-gold/35 bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_14px_32px_-8px_rgba(0,0,0,0.4)]"
      >
        <p className="text-[11px] font-medium text-muted-foreground">
          {slide.topCallout.label}
        </p>
        <p className="text-sm font-bold text-primary">
          {slide.topCallout.value}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0, y: [0, 5, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.3 },
          x: { duration: 0.45, delay: 0.3, ease: EASE_LUXURY },
          y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden sm:block absolute bottom-4 left-2 rounded-[10px] border border-border bg-surface/95 px-4 py-2.5 text-foreground shadow-[0_14px_32px_-8px_rgba(0,0,0,0.4)]"
      >
        <p className="text-[11px] font-medium text-muted-foreground">
          {slide.bottomCallout.label}
        </p>
        <p className="text-sm font-bold text-foreground">
          {slide.bottomCallout.value}
        </p>
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const [[activeIndex, direction], setSlideState] = React.useState<
    [number, number]
  >([0, 1]);
  const touchStartX = React.useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goTo = React.useCallback(
    (nextIndex: number) => {
      setSlideState(([prevIndex]) => {
        const normalized = ((nextIndex % slideCount) + slideCount) % slideCount;
        const dir =
          nextIndex === prevIndex
            ? 1
            : nextIndex > prevIndex
              ? 1
              : -1;
        return [normalized, dir];
      });
    },
    [slideCount]
  );

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideState(([prev]) => [(prev + 1) % slideCount, 1]);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, slideCount]);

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

  const HeadingTag = activeIndex === 0 ? "h1" : "h2";

  return (
    <MotionConfig reducedMotion="user">
      <section id="beranda" className="w-full">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Sorotan produk Channa Seven"
          data-testid="hero-slider-track"
          data-active-index={activeIndex}
          data-active-slide={activeSlide.id}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full overflow-hidden border-b border-gold/20 bg-navy-stage text-surface shadow-[0_24px_56px_-18px_rgba(7,16,32,0.55)]"
        >
          {/* Ambient Animated Parallax Spotlight Backdrop */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: activeIndex * -36,
              opacity: [0.55, 0.85, 0.55],
            }}
            transition={{
              x: { duration: 1.1, ease: EASE_LUXURY },
              opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute -top-24 right-[-10%] h-[460px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(58,108,194,0.34)_0%,rgba(212,175,106,0.08)_42%,transparent_72%)] blur-2xl"
          />

          {/* Subtle Champagne Gold top hairline */}
          <div
            aria-hidden="true"
            className="h-px w-full bg-[linear-gradient(90deg,transparent_0%,rgba(212,175,106,0.5)_50%,transparent_100%)]"
          />

          {/* Main Animated Slide Stage */}
          <div className="relative mx-auto max-w-[1280px] px-5 pt-3.5 pb-6 sm:px-10 sm:pt-10 sm:pb-14 lg:px-12 lg:pt-12 lg:pb-12">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={activeSlide.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                transition={{ duration: 0.42, ease: EASE_LUXURY }}
                className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10"
              >
                {/* Visual Stage — top on mobile fold, right on desktop */}
                <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-5">
                  <HeroVisualStage slide={activeSlide} direction={direction} />
                </div>

                {/* Staggered Editorial Copy & Conversion Controls */}
                <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.04, ease: EASE_LUXURY }}
                    className="flex flex-wrap items-center gap-2"
                  >
                    <Badge
                      variant="outline"
                      className="border-gold/40 bg-gold/10 text-gold tracking-wider"
                    >
                      {activeSlide.tag}
                    </Badge>

                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <button
                            type="button"
                            className="inline-flex h-7 items-center gap-1.5 rounded-[10px] border border-surface/25 bg-surface/10 px-3.5 text-xs font-semibold text-surface transition-colors hover:bg-surface/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                          />
                        }
                      >
                        <ShieldCheck className="size-3.5 text-gold" />
                        BPOM {SITE_CONFIG.legal.izinEdar}
                      </TooltipTrigger>
                      <TooltipContent>
                        Izin edar resmi Badan POM RI atas nama{" "}
                        {SITE_CONFIG.company}
                      </TooltipContent>
                    </Tooltip>
                  </motion.div>

                  {/* Split Line Clip-Mask Headline */}
                  <HeadingTag className="font-display mt-3 sm:mt-5 text-[clamp(2rem,4.1vw,3.625rem)] leading-[1.06] text-surface">
                    <span className="block overflow-hidden">
                      <motion.span
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.08,
                          ease: EASE_LUXURY,
                        }}
                        className="inline-block"
                      >
                        {activeSlide.headlineStart}
                      </motion.span>
                    </span>
                    <span className="block overflow-hidden">
                      <motion.span
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                          duration: 0.58,
                          delay: 0.16,
                          ease: EASE_LUXURY,
                        }}
                        className="inline-block italic text-gold"
                      >
                        {activeSlide.headlineAccent}
                      </motion.span>
                    </span>
                  </HeadingTag>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.22, ease: EASE_LUXURY }}
                    className="mt-2.5 sm:mt-4 max-w-[56ch] text-sm leading-[1.6] text-ice/85 sm:text-[17px] sm:leading-[1.65]"
                  >
                    {activeSlide.description}
                  </motion.p>

                  {/* Price & Quick Spec Anchor */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.28, ease: EASE_LUXURY }}
                    className="mt-4 sm:mt-6 inline-flex flex-wrap items-center gap-x-5 gap-y-1.5 rounded-[10px] border border-surface/20 bg-surface/8 px-4 py-2 sm:px-5 sm:py-3 text-surface backdrop-blur-xs"
                  >
                    <div>
                      <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-gold">
                        Harga Resmi
                      </span>
                      <span className="text-lg sm:text-2xl font-bold tracking-tight tabular-nums">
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
                  </motion.div>

                  {/* Primary & Secondary CTAs */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.34, ease: EASE_LUXURY }}
                    className="mt-3.5 sm:mt-7 flex w-full flex-wrap items-center gap-2.5 sm:gap-3 sm:w-auto"
                  >
                    <Button
                      size="lg"
                      variant="surface"
                      className="w-full sm:w-auto hover:-translate-y-0.5"
                      render={
                        <a
                          href={WHATSAPP_PURCHASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversionEvent("whatsapp_click", {
                              location: `hero_slide_${activeIndex + 1}`,
                              label: activeSlide.navLabel,
                            })
                          }
                        />
                      }
                    >
                      Beli via WhatsApp
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>

                    <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
                      <Button
                        variant="outline"
                        size="lg"
                        className="flex-1 border-surface/35 bg-transparent text-surface hover:-translate-y-0.5 hover:border-surface hover:bg-surface/10 hover:text-surface sm:flex-none"
                        render={<a href="#mengenal-produk" />}
                      >
                        Lihat Produk
                      </Button>

                      <ProductInfoDialog
                        triggerLabel="Info BPOM & Dosis"
                        triggerVariant="ghost"
                        triggerSize="default"
                        triggerClassName="shrink-0 text-ice hover:bg-surface/10 hover:text-surface"
                      />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Side Arrows flanking compact bottle box */}
            <button
              type="button"
              aria-label="Slide sebelumnya"
              onClick={() => goTo(activeIndex - 1)}
              className="absolute top-26 left-4 z-10 flex size-9 items-center justify-center rounded-[10px] border border-surface/25 bg-navy-deep/85 text-surface backdrop-blur-xs transition-all duration-200 hover:border-gold/70 hover:bg-surface hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:hidden"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              aria-label="Slide berikutnya"
              onClick={() => goTo(activeIndex + 1)}
              className="absolute top-26 right-4 z-10 flex size-9 items-center justify-center rounded-[10px] border border-surface/25 bg-navy-deep/85 text-surface backdrop-blur-xs transition-all duration-200 hover:border-gold/70 hover:bg-surface hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:hidden"
            >
              <ChevronRight className="size-5" />
            </button>

            {/* Konsep 1 Luxury Chapter Dock + Rolling Counter Controls */}
            <div className="mt-4 sm:mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-surface/15 pt-3.5 sm:pt-5">
              {/* Chapter Progress Pills */}
              <div
                role="tablist"
                aria-label="Pilih chapter hero"
                className="mx-auto flex flex-wrap items-center justify-center gap-2 sm:mx-0 sm:justify-start"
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
                        "relative overflow-hidden rounded-[10px] border px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                        isActive
                          ? "border-gold/50 bg-surface/12 text-surface shadow-xs"
                          : "border-surface/15 bg-surface/5 text-ice/70 hover:border-surface/35 hover:text-surface"
                      )}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <span
                          className={cn(
                            "tabular-nums",
                            isActive ? "text-gold" : "opacity-75"
                          )}
                        >
                          {slide.code}
                        </span>
                        <span className="hidden sm:inline">{slide.navLabel}</span>
                      </span>

                      {isActive ? (
                        <motion.span
                          key={`chapter-progress-${activeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_INTERVAL_S, ease: "linear" }}
                          style={{ transformOrigin: "left center" }}
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {/* Desktop / Tablet Glass Navigation Cluster + Rolling Counter */}
              <div className="hidden sm:flex items-center gap-3 rounded-[10px] border border-surface/15 bg-surface/5 px-2.5 py-1.5 backdrop-blur-xs">
                <div className="flex items-center gap-1 px-2 text-xs font-bold tabular-nums text-ice/80">
                  <div className="relative h-4 w-5 overflow-hidden text-gold">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={activeSlide.code}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_LUXURY }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        {activeSlide.code}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="opacity-45">/</span>
                  <span>0{slideCount}</span>
                </div>

                <div className="h-4 w-px bg-surface/15" />

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Slide sebelumnya"
                    onClick={() => goTo(activeIndex - 1)}
                    className="flex size-8 items-center justify-center rounded-[10px] border border-surface/20 bg-navy-deep/70 text-surface transition-all hover:border-gold/60 hover:bg-surface hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Slide berikutnya"
                    onClick={() => goTo(activeIndex + 1)}
                    className="flex size-8 items-center justify-center rounded-[10px] border border-surface/20 bg-navy-deep/70 text-surface transition-all hover:border-gold/60 hover:bg-surface hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
