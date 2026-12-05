import Link from "next/link";
import { ArrowUpRight, Check, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PARTNERSHIP_PACKAGES, formatRupiah } from "@/data/natura-seven";

export function PartnershipPreviewSection() {
  return (
    <section id="kemitraan-preview" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Badge variant="mint" className="mb-4">
              <Handshake data-icon="inline-start" />
              Program Kemitraan Resmi
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-foreground sm:text-4xl">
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
                className="bg-surface"
                render={<Link href="/peringkat" />}
              >
                Lihat Peluang Usaha
                <ArrowUpRight data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PARTNERSHIP_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between rounded-[10px] border border-border bg-surface p-6 shadow-[0_2px_14px_-6px_rgba(5,7,7,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-lg font-bold text-foreground">
                      {pkg.name}
                    </span>
                    <Badge variant={pkg.featured ? "mint" : "secondary"}>
                      {pkg.tierLabel}
                    </Badge>
                  </div>
                  <p className="mt-3 text-3xl font-extrabold text-primary tabular-nums">
                    {formatRupiah(pkg.price)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {pkg.unitLabel} · {pkg.subtitle}
                  </p>
                </div>

                <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-4">
                  {pkg.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
