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
      className="pt-8 pb-4 sm:pt-10 sm:pb-6"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-[10px] border border-white/18 bg-navy-mid/92 px-5 py-4 text-surface backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_12px_28px_-14px_rgba(6,24,18,0.52)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="glass-gold flex size-10 shrink-0 items-center justify-center rounded-[10px] border text-gold">
                  <Icon className="size-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-ice/80">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold leading-snug text-surface">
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
