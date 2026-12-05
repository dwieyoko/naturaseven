import { Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONSUMPTION_STEPS, SITE_CONFIG } from "@/data/natura-seven";

export function ConsumptionSection() {
  return (
    <section id="cara-konsumsi" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-primary">Cara Konsumsi</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-foreground sm:text-4xl">
            Aturan Pakai Praktis untuk Rutinitas Harian
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Setiap kotak berisi {SITE_CONFIG.product.packaging} yang mudah
            dikonsumsi setiap hari setelah makan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CONSUMPTION_STEPS.map((item) => (
            <Card key={item.step} className="bg-surface">
              <CardHeader className="pb-2">
                <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-secondary text-sm font-extrabold text-primary">
                  {item.step}
                </span>
                <CardTitle className="pt-2 text-xl font-bold text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3.5 rounded-[10px] border border-border bg-secondary/70 p-5 sm:p-6">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-surface text-primary">
            <Info className="size-4.5" />
          </span>
          <div className="text-sm leading-relaxed">
            <p className="font-bold text-foreground">
              Catatan Dosis &amp; Konsultasi Produk
            </p>
            <p className="mt-1 text-muted-foreground">
              {SITE_CONFIG.product.dosageNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
