import { Building2, FlaskConical, PackageCheck, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/natura-seven";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    label: "Terdaftar Resmi BPOM",
    value: SITE_CONFIG.legal.izinEdar,
  },
  {
    icon: PackageCheck,
    label: "Kemasan Berhologram",
    value: SITE_CONFIG.product.packaging,
  },
  {
    icon: FlaskConical,
    label: "Komposisi Murni",
    value: `${SITE_CONFIG.product.latinName} 400 mg`,
  },
  {
    icon: Building2,
    label: "Dikelola Resmi",
    value: SITE_CONFIG.company,
  },
] as const;

export function TrustIndicatorsStrip() {
  return (
    <section
      aria-label="Indikator kepercayaan produk"
      className="py-4 sm:py-6"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-[10px] border border-border bg-surface px-5 py-4 shadow-[0_2px_10px_-6px_rgba(5,7,7,0.05)]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                  <Icon className="size-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold leading-snug text-foreground">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
