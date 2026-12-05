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
import {
  NUTRIENT_HIGHLIGHTS,
  SITE_CONFIG,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";

const NUTRIENT_ICONS = [Droplets, Fish, FlaskConical, Atom] as const;

export function NutritionBentoSection() {
  return (
    <section id="nutrisi" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-foreground sm:text-4xl">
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

        {/* 4-column Nutritional Bento Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NUTRIENT_HIGHLIGHTS.map((item, idx) => {
            const Icon = NUTRIENT_ICONS[idx] ?? Droplets;
            return (
              <Card
                key={item.id}
                className="justify-between transition-shadow duration-200 hover:shadow-[0_12px_28px_-12px_rgba(22,118,101,0.16)]"
              >
                <CardHeader className="pb-2">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="flex size-11 items-center justify-center rounded-[10px] bg-secondary text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-[10px] bg-background px-3 py-1 text-xs font-semibold text-primary border border-border">
                      {item.measure}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">
                    {item.name}
                  </CardTitle>
                  <p className="text-xs font-medium text-muted-teal">
                    {item.role}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom 2-column Asymmetric Bento Pair */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[10px] border border-border bg-secondary/85 p-7 sm:p-9 lg:col-span-6">
            <div>
              <span className="flex size-11 items-center justify-center rounded-[10px] bg-surface text-primary shadow-2xs">
                <Leaf className="size-5" />
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Mengenal Channa Seven
              </h3>
              <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                Diproses dari ekstrak minyak ikan gabus pilihan dengan kadar
                albumin 3,4 gr% serta terdaftar resmi BPOM{" "}
                {SITE_CONFIG.legal.izinEdar}.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="#mengenal-produk"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
              >
                Pelajari lebih lanjut
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[10px] bg-primary p-7 text-primary-foreground sm:p-9 lg:col-span-6 shadow-[0_14px_34px_-14px_rgba(22,118,101,0.55)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary-foreground/90">
                {SITE_CONFIG.product.shortName} · {SITE_CONFIG.product.packaging}
              </p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight tabular-nums sm:text-[42px]">
                {formatRupiah(SITE_CONFIG.product.priceNormal)}
              </p>
              <p className="mt-2 text-sm text-primary-foreground/85">
                Pesan langsung melalui WhatsApp resmi admin{" "}
                {SITE_CONFIG.company} ({SITE_CONFIG.contact.whatsappDisplay}).
              </p>
            </div>

            <div className="mt-7">
              <Button
                variant="surface"
                size="lg"
                className="w-full"
                render={
                  <a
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
        </div>
      </div>
    </section>
  );
}
