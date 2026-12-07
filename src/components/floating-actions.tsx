"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { WHATSAPP_CONSULT_URL } from "@/data/natura-seven";
import { trackConversionEvent } from "@/lib/analytics";
import { cn } from "cn";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.97.57 3.89 1.65 5.53L2.5 21.8l4.4-1.15A9.97 9.97 0 0 0 12.03 22c5.52 0 10.01-4.48 10.01-10S17.55 2 12.03 2Zm5.84 14.12c-.25.7-1.45 1.34-2.01 1.41-.51.07-1.16.1-1.87-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.08 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.06.91 2.21.08.15.13.33.03.53-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

export function FloatingActions() {
  const pathname = usePathname();
  const [showBackToTop, setShowBackToTop] = React.useState(false);
  const [pastStickyThreshold, setPastStickyThreshold] = React.useState(false);

  React.useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 280);
      setPastStickyThreshold(y > 420);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const hasMobileStickyBar =
    pastStickyThreshold && (pathname === "/" || pathname === "/produk");

  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const bottomOffsetClass = hasMobileStickyBar
    ? "bottom-21 md:bottom-6"
    : "bottom-5 md:bottom-6";

  return (
    <>
      {/* Floating WhatsApp - Bottom Left */}
      <a
        href={WHATSAPP_CONSULT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat via WhatsApp"
        title="Chat via WhatsApp"
        data-testid="floating-whatsapp"
        onClick={() =>
          trackConversionEvent("whatsapp_click", {
            location: "floating_wa",
            label: "Floating WhatsApp Button",
          })
        }
        className={cn(
          "fixed left-4 z-40 flex size-12 items-center justify-center rounded-[10px] border border-white/35 bg-[#1FA855] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_-6px_rgba(11,21,40,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#199148] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:left-6",
          bottomOffsetClass
        )}
      >
        <WhatsAppIcon className="size-6" />
      </a>

      {/* Back to Top Button - Bottom Right */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Kembali ke atas"
        title="Kembali ke atas"
        data-testid="back-to-top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={cn(
          "glass-floating fixed right-4 z-40 flex size-12 items-center justify-center rounded-[10px] border border-gold/30 text-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/65 hover:bg-navy-deep/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:right-6",
          bottomOffsetClass,
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
      >
        <ArrowUp className="size-5" />
      </button>
    </>
  );
}
