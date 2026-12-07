"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SITE_CONFIG,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";
import { trackConversionEvent } from "@/lib/analytics";

export function MobileStickyCta() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      data-slot="mobile-sticky-cta"
      className="glass-floating fixed inset-x-0 bottom-0 z-30 border-t border-gold/25 bg-navy-deep/85 px-4 py-3 text-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_-8px_26px_rgba(0,0,0,0.34)] md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-medium text-ice/80">
            {SITE_CONFIG.product.shortName} · 70 Kapsul
          </span>
          <span className="text-base font-bold text-surface tabular-nums">
            {formatRupiah(SITE_CONFIG.product.priceNormal)}
          </span>
        </div>
        <Button
          variant="surface"
          size="default"
          className="shrink-0"
          render={
            <a
              href={WHATSAPP_PURCHASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", {
                  location: "mobile_sticky",
                  label: "Beli via WhatsApp",
                })
              }
            />
          }
        >
          Beli via WhatsApp
          <ArrowUpRight data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
}
