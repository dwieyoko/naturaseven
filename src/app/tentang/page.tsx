import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ContactFooter } from "@/components/contact-footer";
import { ContactInquiryForm } from "@/components/contact-inquiry-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  SITE_CONFIG,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PURCHASE_URL,
} from "@/data/natura-seven";

export const metadata: Metadata = {
  title: "Tentang Natura Seven & PT Tujuh Pilar Mulia",
  description:
    "Tentang Natura Seven (PT Tujuh Pilar Mulia) dari Jogjakarta — produsen resmi suplemen herbal Channa Seven (POM TR263016481), informasi kontak, jam operasional, dan layanan konsultasi.",
  alternates: {
    canonical: "/tentang",
  },
};

export default function TentangPage() {
  return (
    <>
      <SiteHeader activePath="/tentang" />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-4 pb-10 sm:pt-6 sm:pb-14">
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
                <span className="font-semibold text-surface">
                  Tentang Kami
                </span>
              </nav>

              <Badge
                variant="outline"
                className="mb-4 border-gold/40 bg-gold/10 text-gold"
              >
                <Building2 className="text-gold" data-icon="inline-start" />
                Tentang {SITE_CONFIG.brand}
              </Badge>

              <h1 className="font-display max-w-3xl text-[clamp(2.125rem,4vw,3.375rem)] leading-[1.08] text-surface">
                Membangun Hidup Sehat Bersama{" "}
                <span className="italic text-gold">Natura Seven</span>
              </h1>

              <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-ice/85 sm:text-lg">
                Natura Seven adalah brand produk herbal premium dari{" "}
                <strong className="font-semibold text-surface">
                  {SITE_CONFIG.company}
                </strong>
                , menghadirkan{" "}
                <strong className="font-semibold text-surface">
                  Channa Seven
                </strong>{" "}
                — minyak ikan gabus (
                <span className="italic">Channa striata</span>) kaya albumin
                3,4 gr% dan Omega-3 yang terdaftar resmi BPOM{" "}
                <strong className="font-semibold text-surface">
                  {SITE_CONFIG.legal.izinEdar}
                </strong>
                , membantu pemulihan tubuh secara alami sekaligus membuka peluang
                kemitraan bagi masyarakat.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button variant="surface" size="lg" render={<Link href="/produk" />}>
                  Lihat Produk Channa Seven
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
                  <MessageCircle data-icon="inline-start" />
                  Konsultasi Gratis
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Form */}
        <section className="py-12 sm:py-18">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Contact Info */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                <div>
                  <p className="text-sm font-bold text-primary">Hubungi Kami</p>
                  <h2 className="font-display mt-1.5 text-[clamp(1.75rem,2.7vw,2.375rem)] leading-[1.15] text-foreground">
                    Siap Membantu Anda
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Punya pertanyaan seputar produk, keanggotaan, atau
                    kemitraan? Tim kami siap merespons secepat mungkin.
                  </p>
                </div>

                <Card className="bg-surface">
                  <CardContent className="flex flex-col gap-5">
                    <a
                      href={WHATSAPP_PURCHASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3.5 group"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                        <Phone className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          WhatsApp
                        </p>
                        <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                          {SITE_CONFIG.contact.whatsappDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="flex items-start gap-3.5 group"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                        <Mail className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                          {SITE_CONFIG.contact.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                        <MapPin className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground">Kantor</p>
                        <p className="text-sm font-bold text-foreground">
                          {SITE_CONFIG.contact.office}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                        <Clock className="size-4.5" />
                      </span>
                      <div className="w-full">
                        <p className="text-xs text-muted-foreground">
                          Jam Operasional
                        </p>
                        <div className="mt-1 flex flex-col gap-1 text-xs">
                          {SITE_CONFIG.contact.hours.map((h) => (
                            <div
                              key={h.day}
                              className="flex items-center justify-between gap-4"
                            >
                              <span className="text-muted-foreground">
                                {h.day}
                              </span>
                              <span className="font-bold text-foreground">
                                {h.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[10px] border border-border bg-background p-4">
                      <p className="flex items-center gap-2 text-xs font-bold text-primary">
                        <ShieldCheck className="size-4" />
                        No. Izin Edar: {SITE_CONFIG.legal.izinEdar}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Produk Natura Seven telah terdaftar resmi di BPOM RI.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Form + Map */}
              <div className="flex flex-col gap-6 lg:col-span-7">
                <Card className="bg-surface">
                  <CardContent>
                    <h3 className="text-2xl font-extrabold text-foreground">
                      Kirim Pesan
                    </h3>
                    <p className="mt-1 mb-5 text-sm text-muted-foreground">
                      Isi formulir di bawah ini dan terhubung langsung dengan
                      tim kami via WhatsApp.
                    </p>
                    <ContactInquiryForm />
                  </CardContent>
                </Card>

                <div className="overflow-hidden rounded-[10px] border border-border bg-surface shadow-xs">
                  <iframe
                    src="https://www.google.com/maps?q=Yogyakarta&output=embed"
                    title="Lokasi Kantor Natura Seven Yogyakarta"
                    loading="lazy"
                    className="h-64 w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
