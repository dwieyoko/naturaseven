"use client";

import { CheckCircle2, FileCheck2, FlaskConical, Package } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/reveal";
import { MAIN_BENEFITS, SITE_CONFIG } from "@/data/natura-seven";

export function ProductCompositionSection() {
  return (
    <section
      id="komposisi"
      className="scroll-mt-24 border-y border-white/60 bg-ice/35 backdrop-blur-xs py-18 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Komposisi &amp; Rincian Produk
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
              Detail Manfaat, Zat Aktif, dan Legalitas
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Semua informasi produk disajikan sesuai keterangan resmi Channa
              Seven dari {SITE_CONFIG.company}.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Structured Spec Ledger */}
          <Card
            variant="solid"
            className="lg:col-span-4 border-gold/25 bg-navy-stage text-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_38px_-14px_rgba(11,21,40,0.48)]"
          >
            <CardContent className="flex flex-col gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ice/80">
                  Spesifikasi Kemasan
                </p>
                <p className="mt-1 text-xl font-bold text-surface">
                  {SITE_CONFIG.product.shortName}
                </p>
              </div>

              <Separator className="bg-surface/15" />

              <dl className="flex flex-col gap-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-ice/75">Zat Aktif</dt>
                  <dd className="text-right font-semibold text-surface">
                    {SITE_CONFIG.product.latinName} 400 mg
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-ice/75">Isi Kemasan</dt>
                  <dd className="text-right font-semibold text-surface">
                    {SITE_CONFIG.product.packaging}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-ice/75">Albumin</dt>
                  <dd className="text-right font-semibold text-powder">
                    3,4 gr%
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-ice/75">Izin Edar</dt>
                  <dd className="text-right font-semibold text-surface tabular-nums">
                    {SITE_CONFIG.legal.izinEdar}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-ice/75">Aturan Pakai</dt>
                  <dd className="text-right font-semibold text-surface">
                    1–2 kapsul / hari
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Interactive Tabs Panel */}
          <div className="lg:col-span-8">
            <Tabs defaultValue="manfaat" className="w-full">
              <TabsList className="h-auto w-full flex-wrap justify-start gap-1 sm:w-fit">
                <TabsTrigger value="manfaat">9 Manfaat Utama</TabsTrigger>
                <TabsTrigger value="mekanisme">Mekanisme Kerja</TabsTrigger>
                <TabsTrigger value="legalitas">
                  Legalitas &amp; Penyimpanan
                </TabsTrigger>
              </TabsList>

              <TabsContent value="manfaat" className="mt-4">
                <Card>
                  <CardContent>
                    <p className="text-sm font-bold text-foreground">
                      Sembilan dukungan manfaat Channa Seven:
                    </p>
                    <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                      {MAIN_BENEFITS.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="mekanisme" className="mt-4">
                <Card>
                  <CardContent className="flex flex-col gap-5">
                    <div className="flex items-start gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                        <FlaskConical className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-bold text-foreground">
                          Sinergi Albumin, Asam Amino, dan Omega 3 · 6 · 9
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {SITE_CONFIG.product.mechanism}
                        </p>
                      </div>
                    </div>
                    <Separator />
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Komposisi:</strong>{" "}
                      {SITE_CONFIG.product.composition} (Albumin 3,4 gr%,
                      Omega-3 EPA &amp; DHA, Asam Arakidonat Omega-6, Asam Oleat
                      Omega-9, Asam Amino Esensial, Zinc, dan Tembaga).
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="legalitas" className="mt-4">
                <Card>
                  <CardContent className="flex flex-col gap-5">
                    <div className="flex items-start gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                        <FileCheck2 className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-bold text-foreground">
                          BPOM RI {SITE_CONFIG.legal.izinEdar}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {SITE_CONFIG.legal.category}. Dikelola oleh{" "}
                          {SITE_CONFIG.company}, {SITE_CONFIG.contact.office}.
                        </p>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-start gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                        <Package className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-bold text-foreground">
                          Petunjuk Penyimpanan
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {SITE_CONFIG.product.storage}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
