"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NEWS_ARTICLES } from "@/data/natura-seven";
import { cn } from "cn";

const CATEGORIES = [
  "Semua",
  "Lansia",
  "Pasca Operasi",
  "Jantung",
  "Kolesterol",
  "Stroke",
  "Asam Urat",
  "Hipertensi",
  "Diabetes",
] as const;

export function BeritaCatalog() {
  const [activeCategory, setActiveCategory] = React.useState<string>("Semua");
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_ARTICLES.filter((art) => {
      const matchesCat =
        activeCategory === "Semua" || art.category === activeCategory;
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.author.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section id="artikel" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Artikel &amp; Studi
            </p>
            <h2 className="font-display mt-1.5 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
              Berita Terbaru
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Telusuri referensi dan studi kasus yang relevan dengan kesehatan
              Anda.
            </p>
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Cari artikel..."
              aria-label="Cari artikel"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-[10px] bg-surface pl-10"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-[10px] border px-4 py-1.5 text-xs font-bold transition-colors",
                activeCategory === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-[10px] border border-border bg-surface p-10 text-center">
            <p className="text-base font-bold text-foreground">
              Artikel tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <Card
                key={article.id}
                className="overflow-hidden bg-surface pt-0 transition-shadow duration-200 hover:shadow-[0_12px_28px_-12px_rgba(22,44,82,0.16)]"
              >
                <div className="relative aspect-[16/10] w-full bg-secondary">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <Badge variant="mint">{article.category}</Badge>
                    <span>{article.date}</span>
                  </div>
                  <CardTitle className="pt-2 text-lg font-bold leading-snug text-foreground">
                    <Link
                      href={`/berita/${article.id}`}
                      className="hover:text-primary transition-colors"
                    >
                      {article.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {article.excerpt}
                  </p>
                </CardContent>
                <CardFooter className="mt-auto justify-between bg-background/60 text-xs">
                  <span className="font-semibold text-foreground truncate pr-2">
                    {article.author}
                  </span>
                  <Link
                    href={`/berita/${article.id}`}
                    className="inline-flex shrink-0 items-center gap-1 font-bold text-primary hover:text-primary-hover"
                  >
                    Baca
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
