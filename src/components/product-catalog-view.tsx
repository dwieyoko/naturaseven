"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { trackConversionEvent } from "@/lib/analytics";
import {
  MAIN_BENEFITS,
  SITE_CONFIG,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";
import { cn } from "cn";

const FILTERS = ["Semua", "Herbal", "Unggulan"] as const;

export function ProductCatalogView() {
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("Semua");

  return (
    <section id="katalog" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Pilihan Kami
            </p>
            <h2 className="font-display mt-1.5 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
              Produk Kami
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Menampilkan 1 produk resmi dengan rincian kandungan, manfaat,
              harga konsumen, dan harga mitra.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori produk"
            className="inline-flex w-fit items-center gap-1 rounded-[10px] border border-border bg-surface p-1.5"
          >
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  "rounded-[10px] px-4 py-1.5 text-xs font-bold transition-colors",
                  filter === item
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <Card className="mt-8 overflow-hidden bg-surface p-0">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image Column */}
            <div className="relative bg-navy-stage p-6 text-surface sm:p-10 lg:col-span-5 flex flex-col items-center justify-center">
              <div className="mb-4 flex w-full items-center justify-between">
                <Badge
                  variant="outline"
                  className="border-gold/40 bg-gold/10 text-gold"
                >
                  Unggulan · Herbal
                </Badge>
                <span className="text-xs font-bold text-gold">
                  {SITE_CONFIG.legal.izinEdar}
                </span>
              </div>
              <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-[10px] border border-surface/20 bg-surface shadow-md">
                <Image
                  src={SITE_CONFIG.product.images.hero}
                  alt={SITE_CONFIG.product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-xs font-semibold text-ice/80">
                Kemasan: {SITE_CONFIG.product.packaging}
              </p>
            </div>

            {/* Right Product Details Column */}
            <CardContent className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <h3 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                  {SITE_CONFIG.product.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {SITE_CONFIG.product.summary}
                </p>

                <dl className="mt-6 grid gap-3 rounded-[10px] border border-border bg-background p-4 text-xs sm:grid-cols-2 sm:text-sm">
                  <div>
                    <dt className="font-semibold text-muted-foreground">
                      Komposisi
                    </dt>
                    <dd className="mt-0.5 font-bold text-foreground">
                      {SITE_CONFIG.product.composition}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-muted-foreground">
                      Aturan Pakai
                    </dt>
                    <dd className="mt-0.5 font-bold text-foreground">
                      1–2 kapsul per hari (setelah makan)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-muted-foreground">
                      Dosis Rekomendasi
                    </dt>
                    <dd className="mt-0.5 text-foreground">
                      1000 mg/hari, 400 mg diminum 3x sehari setelah makan (2–4 g
                      sesuai saran ahli)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-muted-foreground">
                      Penyimpanan
                    </dt>
                    <dd className="mt-0.5 text-foreground">
                      {SITE_CONFIG.product.storage}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {MAIN_BENEFITS.slice(0, 4).map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs font-medium text-foreground/90 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Separator className="my-6" />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex flex-wrap items-baseline gap-6">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground">
                        Harga Normal
                      </p>
                      <p className="text-2xl font-extrabold text-foreground tabular-nums">
                        {formatRupiah(SITE_CONFIG.product.priceNormal)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-primary">
                        Harga Mitra
                      </p>
                      <p className="text-2xl font-extrabold text-primary tabular-nums">
                        {formatRupiah(SITE_CONFIG.product.priceMember)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      size="lg"
                      render={
                        <a
                          href={WHATSAPP_PURCHASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversionEvent("whatsapp_click", {
                              location: "produk_catalog_buy",
                              label: "Beli via WhatsApp",
                            })
                          }
                        />
                      }
                    >
                      Beli via WhatsApp
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      render={
                        <a
                          href={WHATSAPP_CONSULT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversionEvent("whatsapp_click", {
                              location: "produk_catalog_consult",
                              label: "Konsultasi",
                            })
                          }
                        />
                      }
                    >
                      Konsultasi
                    </Button>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-primary" />
                  Terdaftar resmi BPOM {SITE_CONFIG.legal.izinEdar} ·{" "}
                  <Link
                    href="/peringkat"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    Pelajari harga mitra di halaman Peluang Usaha
                  </Link>
                </p>
              </div>
            </CardContent>
          </div>
        </Card>
      </div>
    </section>
  );
}
