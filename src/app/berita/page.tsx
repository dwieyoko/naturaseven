import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ChevronRight, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ContactFooter } from "@/components/contact-footer";
import { BeritaCatalog } from "@/components/berita-catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NEWS_ARTICLES, buildWhatsAppUrl } from "@/data/natura-seven";

export const metadata: Metadata = {
  title: "Berita & Referensi",
  description:
    "Artikel, studi kasus, dan referensi terbaru seputar nutrisi albumin ikan gabus (Channa striata), pemulihan alami, dan kesehatan dari Natura Seven.",
  alternates: {
    canonical: "/berita",
  },
};

export default function BeritaPage() {
  const featured = NEWS_ARTICLES[0];
  const consultArticleWa = buildWhatsAppUrl(
    "Halo, saya ingin bertanya tentang artikel kesehatan di Natura Seven."
  );

  return (
    <>
      <SiteHeader activePath="/berita" />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-4 pb-6 sm:pt-6 sm:pb-10">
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
                <span className="font-semibold text-surface">Berita</span>
              </nav>

              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <Badge
                    variant="outline"
                    className="mb-4 border-gold/40 bg-gold/10 text-gold"
                  >
                    <BookOpen className="text-gold" data-icon="inline-start" />
                    Berita &amp; Referensi
                  </Badge>
                  <h1 className="font-display text-[clamp(2.125rem,4vw,3.375rem)] leading-[1.08] text-surface">
                    Cerita Pemulihan &amp;{" "}
                    <span className="italic text-gold">Riset Herbal</span>
                  </h1>
                  <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ice/85 sm:text-lg">
                    Artikel, studi kasus, dan referensi terbaru seputar peran
                    albumin serta nutrisi alami{" "}
                    <span className="italic text-surface">Channa striata</span> dalam
                    mendukung kesehatan tubuh.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button variant="surface" size="lg" render={<a href="#artikel" />}>
                      Jelajahi Artikel
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-surface/35 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface"
                      render={
                        <a
                          href={consultArticleWa}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <MessageCircle data-icon="inline-start" />
                      Tanya Kami
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <Card className="bg-surface text-foreground shadow-lg">
                    <CardContent className="flex flex-col gap-3">
                      <Badge variant="mint">Artikel Terbaru</Badge>
                      <h2 className="font-sans text-xl font-bold leading-snug text-foreground">
                        {featured.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {featured.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
                        <span>{featured.author}</span>
                        <Link
                          href={`/berita/${featured.id}`}
                          className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                        >
                          Baca sekarang
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <BeritaCatalog />
      </main>
      <ContactFooter />
    </>
  );
}
