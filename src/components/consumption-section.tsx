import { Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONSUMPTION_STEPS, SITE_CONFIG } from "@/data/natura-seven";

export function ConsumptionSection() {
  return (
    <section
      id="cara-konsumsi"
      className="bg-navy-stage-alt py-20 text-surface sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-powder">Cara Konsumsi</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-surface sm:text-4xl">
            Aturan Pakai Praktis untuk Rutinitas Harian
          </h2>
          <p className="mt-3 text-base text-ice/85">
            Setiap kotak berisi {SITE_CONFIG.product.packaging} yang mudah
            dikonsumsi setiap hari setelah makan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CONSUMPTION_STEPS.map((item) => (
            <Card
              key={item.step}
              className="border-surface/15 bg-surface/10 text-surface shadow-none ring-0"
            >
              <CardHeader className="pb-2">
                <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-surface text-sm font-extrabold text-navy-deep">
                  {item.step}
                </span>
                <CardTitle className="pt-2 text-xl font-bold text-surface">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-ice/85">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3.5 rounded-[10px] border border-surface/20 bg-navy-deep/75 p-5 sm:p-6">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-surface/10 text-ice">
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
