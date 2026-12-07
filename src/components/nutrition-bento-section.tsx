import {
  ArrowUpRight,
  Atom,
  Droplets,
  Fish,
  FlaskConical,
  Leaf,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { TrackedAnchor } from "@/components/tracked-link";
import {
  NUTRIENT_HIGHLIGHTS,
  SITE_CONFIG,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";

const NUTRIENT_ICONS = [Droplets, Fish, FlaskConical, Atom] as const;

export function NutritionBentoSection() {
  return (
    <section id="nutrisi" className="scroll-mt-24 py-18 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
                Kenali kandungan produk.
              </h2>
              <p className="mt-2 max-w-[54ch] text-base text-muted-foreground">
                Empat kelompok nutrisi utama dalam setiap kapsul{" "}
                <span className="italic text-foreground">
                  Oleum Channa striata
                </span>{" "}
                400 mg.
              </p>
            </div>
            <a
              href="#komposisi"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
            >
              Selengkapnya
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>

        {/* 4-column Nutritional Bento Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NUTRIENT_HIGHLIGHTS.map((item, idx) => {
            const Icon = NUTRIENT_ICONS[idx] ?? Droplets;
            return (
              <Reveal key={item.id} delayMs={idx * 70} className="h-full">
                <Card className="h-full justify-between hover:-translate-y-0.5">
                  <CardHeader className="pb-2">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="flex size-11 items-center justify-center rounded-[10px] bg-primary text-primary-foreground shadow-xs">
                        <Icon className="size-5" />
                      </span>
                      <span className="rounded-[10px] border border-white/85 bg-white/75 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-xs shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                        {item.measure}
                      </span>
                    </div>
                    <CardTitle className="font-sans text-xl font-bold text-foreground">
                      {item.name}
                    </CardTitle>
                    <p className="text-xs font-semibold text-muted-navy">
                      {item.role}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom 2-column Asymmetric Navy Bento Pair */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal delayMs={60} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-[10px] border border-white/15 bg-navy-stage-alt p-7 text-surface sm:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_38px_-14px_rgba(7,16,32,0.48)]">
              <div>
                <span className="glass-gold flex size-11 items-center justify-center rounded-[10px] border text-gold">
                  <Leaf className="size-5" />
                </span>
                <h3 className="font-display mt-5 text-2xl text-surface sm:text-3xl">
                  Mengenal Channa Seven
                </h3>
                <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-ice/85 sm:text-base">
                  Diproses dari ekstrak minyak ikan gabus pilihan dengan kadar
                  albumin 3,4 gr% serta terdaftar resmi BPOM{" "}
                  {SITE_CONFIG.legal.izinEdar}.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="#mengenal-produk"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-surface transition-colors"
                >
                  Pelajari lebih lanjut
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={140} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-[10px] border border-gold/28 bg-navy-stage p-7 text-surface sm:p-9 shadow-[inset_0_1px_0_rgba(255,244,214,0.18),0_16px_38px_-14px_rgba(7,16,32,0.5)]">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold">
                  {SITE_CONFIG.product.shortName} · {SITE_CONFIG.product.packaging}
                </p>
                <p className="mt-2 text-4xl font-bold tracking-tight tabular-nums sm:text-[42px]">
                  {formatRupiah(SITE_CONFIG.product.priceNormal)}
                </p>
                <p className="mt-2 text-sm text-surface/85">
                  Pesan langsung melalui WhatsApp resmi admin{" "}
                  {SITE_CONFIG.company} ({SITE_CONFIG.contact.whatsappDisplay}).
                </p>
              </div>

              <div className="mt-7">
                <Button
                  variant="surface"
                  size="lg"
                  className="w-full hover:-translate-y-0.5"
                  render={
                    <TrackedAnchor
                      eventName="whatsapp_click"
                      eventLocation="nutrition_bento_cta"
                      eventLabel="Beli via WhatsApp"
                      href={WHATSAPP_PURCHASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  Beli via WhatsApp
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
