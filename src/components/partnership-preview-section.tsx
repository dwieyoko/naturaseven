import { ArrowUpRight, Check, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { PARTNERSHIP_PACKAGES, formatRupiah } from "@/data/natura-seven";
import { TrackedNextLink } from "@/components/tracked-link";

export function PartnershipPreviewSection() {
  return (
    <section id="kemitraan-preview" className="scroll-mt-24 py-18 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Badge variant="mint" className="mb-4">
              <Handshake data-icon="inline-start" />
              Program Kemitraan Resmi
            </Badge>
            <h2 className="font-display text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
              Tertarik Memasarkan Channa Seven?
            </h2>
            <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-muted-foreground">
              Selain pembelian konsumen, Natura Seven membuka program kemitraan
              tanpa biaya pendaftaran dan tanpa target bulanan, lengkap dengan
              akses harga mitra dan sesi training online.
            </p>

            <div className="mt-7">
              <Button
                variant="outline"
                size="lg"
                className="glass-light glass-light-interactive"
                render={
                  <TrackedNextLink
                    eventName="partnership_click"
                    eventLocation="home_partnership_preview"
                    eventLabel="Lihat Peluang Usaha"
                    href="/peringkat"
                  />
                }
              >
                Lihat Peluang Usaha
                <ArrowUpRight data-icon="inline-end" />
              </Button>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PARTNERSHIP_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={
                  pkg.featured
                    ? "flex flex-col justify-between rounded-[10px] border border-gold/35 bg-navy-stage p-6 text-surface shadow-[inset_0_1px_0_rgba(255,244,214,0.2),0_18px_40px_-14px_rgba(6,24,18,0.5)]"
                    : "glass-light glass-light-interactive flex flex-col justify-between rounded-[10px] border p-6"
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={
                        pkg.featured
                          ? "text-lg font-bold text-surface"
                          : "text-lg font-bold text-foreground"
                      }
                    >
                      {pkg.name}
                    </span>
                    <Badge
                      variant={pkg.featured ? "outline" : "secondary"}
                      className={
                        pkg.featured
                          ? "border-gold/40 bg-gold/10 text-gold"
                          : ""
                      }
                    >
                      {pkg.tierLabel}
                    </Badge>
                  </div>
                  <p
                    className={
                      pkg.featured
                        ? "mt-3 text-3xl font-extrabold text-surface tabular-nums"
                        : "mt-3 text-3xl font-extrabold text-primary tabular-nums"
                    }
                  >
                    {formatRupiah(pkg.price)}
                  </p>
                  <p
                    className={
                      pkg.featured
                        ? "mt-1 text-xs text-ice/80"
                        : "mt-1 text-xs text-muted-foreground"
                    }
                  >
                    {pkg.unitLabel} · {pkg.subtitle}
                  </p>
                </div>

                <ul
                  className={
                    pkg.featured
                      ? "mt-5 flex flex-col gap-2 border-t border-surface/15 pt-4"
                      : "mt-5 flex flex-col gap-2 border-t border-border pt-4"
                  }
                >
                  {pkg.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className={
                        pkg.featured
                          ? "flex items-start gap-2 text-xs leading-relaxed text-ice/85"
                          : "flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                      }
                    >
                      <Check
                        className={
                          pkg.featured
                            ? "mt-0.5 size-3.5 shrink-0 text-powder"
                            : "mt-0.5 size-3.5 shrink-0 text-primary"
                        }
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
