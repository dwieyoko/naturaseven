import { Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { CONSUMPTION_STEPS, SITE_CONFIG } from "@/data/natura-seven";

export function ConsumptionSection() {
  return (
    <section
      id="cara-konsumsi"
      className="scroll-mt-24 bg-navy-stage-alt py-18 text-surface sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-gold">
              Cara Konsumsi
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-surface">
              Aturan Pakai Praktis untuk Rutinitas Harian
            </h2>
            <p className="mt-3 text-base text-ice/85">
              Setiap kotak berisi {SITE_CONFIG.product.packaging} yang mudah
              dikonsumsi setiap hari setelah makan.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CONSUMPTION_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 80} className="h-full">
              <Card
                variant="glass-dark"
                className="h-full transition-transform duration-200 hover:-translate-y-0.5 hover:border-gold/35"
              >
                <CardHeader className="pb-2">
                  <span className="glass-gold inline-flex size-10 items-center justify-center rounded-[10px] border text-sm font-bold text-gold">
                    {item.step}
                  </span>
                  <CardTitle className="font-sans pt-2 text-xl font-bold text-surface">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-ice/85">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="glass-dark mt-6 flex items-start gap-3.5 rounded-[10px] border border-gold/25 p-5 sm:p-6">
          <span className="glass-gold flex size-9 shrink-0 items-center justify-center rounded-[10px] border text-gold">
            <Info className="size-4.5" />
          </span>
          <div className="text-sm leading-relaxed">
            <p className="font-bold text-surface">
              Catatan Dosis &amp; Konsultasi Produk
            </p>
            <p className="mt-1 text-ice/85">{SITE_CONFIG.product.dosageNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
