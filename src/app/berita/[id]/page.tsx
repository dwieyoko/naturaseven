import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ContactFooter } from "@/components/contact-footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  NEWS_ARTICLES,
  WHATSAPP_PURCHASE_URL,
  buildWhatsAppUrl,
} from "@/data/natura-seven";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((a) => ({ id: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = NEWS_ARTICLES.find((a) => a.id === id);
  if (!article) return { title: "Artikel" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/berita/${article.id}`,
    },
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = NEWS_ARTICLES.find((a) => a.id === id);
  if (!article) notFound();

  const related = NEWS_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);
  const discussWa = buildWhatsAppUrl(
    `Halo Tim Natura Seven, saya ingin berdiskusi mengenai artikel "${article.title}".`
  );

  return (
    <>
      <SiteHeader activePath="/berita" />
      <main className="flex-1 py-10 sm:py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href="/berita" className="hover:text-primary transition-colors">
              Berita
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="font-semibold text-foreground truncate max-w-xs sm:max-w-md">
              {article.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Article */}
            <article className="lg:col-span-8">
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <Badge key={tag} variant="mint">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="font-display mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-foreground">
                {article.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                <span>{article.date}</span>
                <span>·</span>
                <span className="font-semibold text-foreground">
                  {article.author}
                </span>
                <span>·</span>
                <span>{article.source}</span>
              </div>

              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-border bg-secondary">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              <div className="glass-light mt-8 rounded-[10px] border p-6 sm:p-8">
                <p className="text-base leading-relaxed text-foreground sm:text-lg">
                  {article.excerpt}
                </p>
                <Separator className="my-6" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Catatan: Ringkasan referensi ini berasal dari arsip informasi
                  kesehatan resmi Natura Seven ({article.source}). Informasi
                  bersifat edukatif dan tidak menggantikan diagnosis atau saran
                  medis profesional.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  variant="outline"
                  render={<Link href="/berita" />}
                >
                  <ArrowLeft data-icon="inline-start" />
                  Kembali ke Berita
                </Button>
                <Button
                  render={
                    <a
                      href={WHATSAPP_PURCHASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  Beli Channa Seven via WhatsApp
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5 lg:col-span-4">
              <Card>
                <CardContent className="flex flex-col gap-4">
                  <p className="text-sm font-extrabold text-foreground">
                    Informasi Artikel
                  </p>
                  <Separator />
                  <dl className="flex flex-col gap-3 text-xs">
                    <div>
                      <dt className="text-muted-foreground">Tanggal</dt>
                      <dd className="mt-0.5 font-bold text-foreground">
                        {article.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Penulis</dt>
                      <dd className="mt-0.5 font-bold text-foreground">
                        {article.author}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Sumber</dt>
                      <dd className="mt-0.5 font-bold text-foreground">
                        {article.source}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card
                variant="solid"
                className="border-gold/25 bg-navy-stage text-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_40px_-16px_rgba(7,16,32,0.5)]"
              >
                <CardContent className="flex flex-col gap-3">
                  <p className="text-base font-extrabold text-surface">
                    Punya pertanyaan tentang artikel ini?
                  </p>
                  <p className="text-xs leading-relaxed text-ice/85">
                    Tim Natura Seven siap membantu menjawab seputar kandungan
                    Channa Seven dan aturan konsumsi.
                  </p>
                  <Button
                    variant="surface"
                    className="mt-1 w-full"
                    render={
                      <a
                        href={discussWa}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <MessageCircle data-icon="inline-start" />
                    Konsultasi via WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </aside>
          </div>

          {/* Related Articles */}
          <div className="mt-16">
            <h2 className="font-display text-2xl sm:text-3xl text-foreground">
              Artikel Terkait
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Card key={item.id} className="hover:-translate-y-0.5">
                  <CardContent className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <Badge variant="mint">{item.category}</Badge>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="pt-1 text-base font-bold text-foreground">
                      <Link
                        href={`/berita/${item.id}`}
                        className="hover:text-primary transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <ContactFooter />
    </>
  );
}
