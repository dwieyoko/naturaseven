import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Crown,
  ExternalLink,
  FileDown,
  MessageCircle,
  Package,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ContactFooter } from "@/components/contact-footer";
import { FaqSection } from "@/components/faq-section";
import { LeaderboardTabs } from "@/components/leaderboard-tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TrackedAnchor } from "@/components/tracked-link";
import {
  PARTNERSHIP_FAQS,
  PARTNERSHIP_PACKAGES,
  PARTNERSHIP_STEPS,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatRupiah,
} from "@/data/natura-seven";

export function PeluangUsahaView({
  activePath = "/peringkat",
}: {
  activePath?: "/peringkat" | "/kemitraan";
}) {
  const consultWaUrl = buildWhatsAppUrl(
    "Halo, saya tertarik dengan peluang usaha Natura Seven"
  );

  return (
    <>
      <SiteHeader activePath={activePath} />
      <main className="flex-1">
        {/* Hero Header */}
        <section className="pt-4 pb-10 sm:pt-6 sm:pb-14">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-[10px] border border-gold/28 bg-navy-stage p-6 text-surface sm:p-10 lg:p-14 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_54px_-18px_rgba(7,16,32,0.52)]">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center gap-2 text-xs font-medium text-ice/80"
              >
                <Link
                  href="/"
                  className="hover:text-surface transition-colors"
                >
                  Beranda
                </Link>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-surface">
                  Peluang Usaha
                </span>
              </nav>

              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <Badge
                    variant="outline"
                    className="mb-4 border-gold/40 bg-gold/10 text-gold"
                  >
                    <ShieldCheck className="text-gold" data-icon="inline-start" />
                    Bergabung Bersama {SITE_CONFIG.brand}
                  </Badge>

                  <h1 className="font-display text-[clamp(2.125rem,4vw,3.375rem)] leading-[1.08] text-surface">
                    Peluang Usaha &amp;{" "}
                    <span className="italic text-gold">Keuntungan Mitra</span>
                  </h1>

                  <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ice/85 sm:text-lg">
                    Pasarkan produk herbal resmi{" "}
                    <strong className="font-semibold text-surface">
                      Channa Seven ({SITE_CONFIG.legal.izinEdar})
                    </strong>{" "}
                    dengan pendaftaran gratis, tanpa target bulanan, dan
                    dukungan penuh tim marketing {SITE_CONFIG.company}.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button
                      variant="surface"
                      size="lg"
                      render={
                        <TrackedAnchor
                          eventName="partnership_click"
                          eventLocation="peluang_hero_register"
                          eventLabel="Daftar Sekarang"
                          href={SITE_CONFIG.links.partnerPortal}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      Daftar Sekarang — Gratis
                      <ExternalLink data-icon="inline-end" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-surface/35 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface"
                      render={
                        <TrackedAnchor
                          eventName="whatsapp_click"
                          eventLocation="peluang_hero_consult"
                          eventLabel="Tanya Dulu"
                          href={consultWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <MessageCircle data-icon="inline-start" />
                      Tanya Dulu
                    </Button>
                  </div>
                </div>

                {/* Product Anchor Card */}
                <div className="lg:col-span-5">
                  <Card variant="glass-dark" className="border-gold/30">
                    <CardContent className="flex items-center gap-5">
                      <div className="glass-dark relative size-24 shrink-0 rounded-[10px] border border-gold/25 p-2">
                        <Image
                          src={SITE_CONFIG.product.images.cutout}
                          alt={SITE_CONFIG.product.name}
                          fill
                          sizes="96px"
                          className="object-contain p-1.5 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-gold">
                          Produk Utama Kemitraan
                        </span>
                        <h2 className="text-xl font-bold text-surface">
                          {SITE_CONFIG.product.shortName}
                        </h2>
                        <p className="text-xs text-ice/80">
                          {SITE_CONFIG.product.packaging} ·{" "}
                          {SITE_CONFIG.legal.izinEdar}
                        </p>
                        <div className="mt-1 flex flex-wrap items-baseline gap-3 text-xs">
                          <span className="text-ice/80">
                            Normal:{" "}
                            <strong className="text-surface">
                              {formatRupiah(SITE_CONFIG.product.priceNormal)}
                            </strong>
                          </span>
                          <span className="font-bold text-gold">
                            Mitra:{" "}
                            {formatRupiah(SITE_CONFIG.product.priceMember)}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Materi & Panduan */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Materi &amp; Panduan
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
                Siapkan Diri Anda Sebelum Bergabung
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Unduh materi marketing plan dan panduan mitra resmi Natura Seven
                untuk memahami produk, sistem, dan cara memulai bisnis Anda.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <Badge variant="mint" className="mb-2">
                    Materi Resmi
                  </Badge>
                  <CardTitle className="text-xl font-bold text-foreground">
                    Marketing Plan Natura Seven
                  </CardTitle>
                  <CardDescription>
                    Seluk-beluk sistem, produk, skema komisi, dan strategi bisnis
                    Natura Seven dalam satu dokumen lengkap.
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Button
                    variant="outline"
                    className="w-full"
                    render={
                      <a
                        href={SITE_CONFIG.links.marketingPlanPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <FileDown data-icon="inline-start" />
                    Download Marketing Plan
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <Badge variant="secondary" className="mb-2">
                    Panduan
                  </Badge>
                  <CardTitle className="text-xl font-bold text-foreground">
                    Panduan Mitra Natura Seven
                  </CardTitle>
                  <CardDescription>
                    Langkah awal menjadi mitra: registrasi, cara jualan, hingga
                    tips membangun jaringan yang sehat.
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Button
                    variant="outline"
                    className="w-full"
                    render={
                      <a
                        href={SITE_CONFIG.links.partnerGuidePdf}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <BookOpen data-icon="inline-start" />
                    Download Panduan Mitra
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <Badge variant="mint" className="mb-2">
                    Edukasi Online
                  </Badge>
                  <CardTitle className="text-xl font-bold text-foreground">
                    Agenda Meeting Online
                  </CardTitle>
                  <CardDescription>
                    Ikuti sesi training dan diskusi produk maupun kemitraan
                    secara berkala bersama tim Natura Seven.
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Button
                    variant="outline"
                    className="w-full"
                    render={
                      <a
                        href={SITE_CONFIG.links.zoomAgenda}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <Calendar data-icon="inline-start" />
                    Lihat Agenda Meeting Online
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* Paket Bergabung */}
        <section
          id="paket-kemitraan"
          className="scroll-mt-24 border-y border-white/60 bg-ice/35 backdrop-blur-xs py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Paket Bergabung
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
                Pilih Sesuai Kemampuan
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Mau memulai kecil atau langsung maksimal — kedua paket memiliki
                skema bagi hasil yang transparan sesuai Marketing Plan resmi.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {PARTNERSHIP_PACKAGES.map((pkg) => (
                <Card
                  key={pkg.id}
                  variant={pkg.featured ? "solid" : "glass"}
                  className={
                    pkg.featured
                      ? "border-gold/35 bg-navy-stage text-surface shadow-[inset_0_1px_0_rgba(255,244,214,0.2),0_22px_50px_-16px_rgba(7,16,32,0.55)]"
                      : undefined
                  }
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={pkg.featured ? "outline" : "secondary"}
                        className={
                          pkg.featured
                            ? "border-gold/40 bg-gold/10 text-gold"
                            : ""
                        }
                      >
                        {pkg.featured ? (
                          <Crown data-icon="inline-start" />
                        ) : (
                          <Package data-icon="inline-start" />
                        )}
                        {pkg.tierLabel} · {pkg.unitLabel}
                      </Badge>
                      {pkg.featured && (
                        <span className="text-xs font-bold text-gold">
                          Terpopuler
                        </span>
                      )}
                    </div>
                    <CardTitle
                      className={
                        pkg.featured
                          ? "pt-2 text-3xl font-extrabold text-primary-foreground"
                          : "pt-2 text-3xl font-extrabold text-foreground"
                      }
                    >
                      {pkg.name}
                    </CardTitle>
                    <CardDescription
                      className={
                        pkg.featured ? "text-primary-foreground/85" : ""
                      }
                    >
                      {pkg.subtitle}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-5">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={
                          pkg.featured
                            ? "text-xs text-primary-foreground/75"
                            : "text-xs text-muted-foreground"
                        }
                      >
                        {pkg.priceLabel}
                      </span>
                      <span className="text-3xl font-extrabold tabular-nums">
                        {formatRupiah(pkg.price)}
                      </span>
                    </div>

                    <Separator
                      className={
                        pkg.featured ? "bg-primary-foreground/20" : "bg-border"
                      }
                    />

                    <ul className="flex flex-col gap-3">
                      {pkg.highlights.map((item) => (
                        <li
                          key={item}
                          className={
                            pkg.featured
                              ? "flex items-start gap-2.5 text-sm text-primary-foreground/95"
                              : "flex items-start gap-2.5 text-sm text-foreground/90"
                          }
                        >
                          <Check
                            className={
                              pkg.featured
                                ? "mt-0.5 size-4 shrink-0 text-primary-foreground"
                                : "mt-0.5 size-4 shrink-0 text-primary"
                            }
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter
                    className={
                      pkg.featured
                        ? "border-white/15 bg-white/6 backdrop-blur-xs flex flex-col sm:flex-row gap-3"
                        : "flex flex-col sm:flex-row gap-3"
                    }
                  >
                    <Button
                      variant={pkg.featured ? "surface" : "default"}
                      size="lg"
                      className="w-full sm:flex-1"
                      render={
                        <TrackedAnchor
                          eventName="whatsapp_click"
                          eventLocation={`peluang_pkg_${pkg.id}`}
                          eventLabel={pkg.ctaLabel}
                          href={buildWhatsAppUrl(pkg.waMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      {pkg.ctaLabel} via WhatsApp
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className={
                        pkg.featured
                          ? "w-full sm:w-auto border-primary-foreground/35 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                          : "w-full sm:w-auto"
                      }
                      render={
                        <TrackedAnchor
                          eventName="partnership_click"
                          eventLocation={`peluang_pkg_${pkg.id}_portal`}
                          eventLabel="Portal Mitra"
                          href={SITE_CONFIG.links.partnerPortal}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      Portal Mitra
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Catatan transparansi: Rincian persentase bagi hasil dan syarat
              reward mengikuti ketentuan pada dokumen resmi Marketing Plan{" "}
              {SITE_CONFIG.company}. Hasil usaha bergantung pada aktivitas
              penjualan dan pengelolaan masing-masing mitra; tidak ada jaminan
              penghasilan tetap.
            </p>
          </div>
        </section>

        {/* Papan Peringkat Mitra Terbaik */}
        <section id="papan-peringkat" className="scroll-mt-24 py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Papan Peringkat
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
                Mitra Terbaik
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Lihat mitra paling aktif, penutupan titik, dan anggota baru yang
                bergabung bersama Natura Seven.
              </p>
            </div>

            <LeaderboardTabs />
          </div>
        </section>

        {/* 3 Steps */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Cara Bergabung
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
                3 Langkah Mudah Jadi Mitra
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {PARTNERSHIP_STEPS.map((item) => (
                <Card key={item.step} className="hover:-translate-y-0.5">
                  <CardHeader className="pb-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-primary text-sm font-extrabold text-primary-foreground shadow-xs">
                      0{item.step}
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
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          id="faq-kemitraan"
          heading="Pertanyaan Umum"
          subheading="Hal yang paling sering ditanyakan sebelum bergabung menjadi mitra."
          items={PARTNERSHIP_FAQS}
          waPrompt="Halo Tim Natura Seven, saya ingin bertanya seputar peluang usaha dan pendaftaran mitra."
        />
      </main>
      <ContactFooter />
    </>
  );
}
