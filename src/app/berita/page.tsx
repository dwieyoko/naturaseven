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
            <div className="rounded-[10px] border border-border bg-[linear-gradient(135deg,#FFFFFF_0%,#EAF4F2_50%,#C5E4DE_100%)] p-6 sm:p-10 lg:p-14 shadow-[0_8px_30px_-14px_rgba(22,118,101,0.12)]">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center gap-2 text-xs font-medium text-muted-foreground"
              >
                <Link href="/" className="hover:text-primary transition-colors">
                  Beranda
                </Link>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-foreground">Berita</span>
              </nav>

              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <Badge variant="surface" className="mb-4">
                    <BookOpen className="text-primary" data-icon="inline-start" />
                    Berita &amp; Referensi
                  </Badge>
                  <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[54px]">
                    Cerita Pemulihan &amp; Riset Herbal
                  </h1>
                  <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                    Artikel, studi kasus, dan referensi terbaru seputar peran
                    albumin serta nutrisi alami{" "}
                    <span className="italic">Channa striata</span> dalam
                    mendukung kesehatan tubuh.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button size="lg" render={<a href="#artikel" />}>
                      Jelajahi Artikel
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-surface/80"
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
                  <Card className="bg-surface/95">
                    <CardContent className="flex flex-col gap-3">
                      <Badge variant="mint">Artikel Terbaru</Badge>
                      <h2 className="text-xl font-extrabold leading-snug text-foreground">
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
