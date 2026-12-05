import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductInfoDialog } from "@/components/product-info-dialog";
import { Reveal } from "@/components/reveal";
import { TrackedAnchor } from "@/components/tracked-link";
import { SITE_CONFIG, WHATSAPP_PURCHASE_URL } from "@/data/natura-seven";

export function EditorialProductSection() {
  return (
    <section
      id="mengenal-produk"
      className="scroll-mt-24 bg-navy-stage py-20 text-surface sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Studio Photography */}
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-[10px] border border-surface/20 bg-navy-deep shadow-[0_20px_48px_-14px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[4/4.2] w-full">
                <Image
                  src={SITE_CONFIG.product.images.hero}
                  alt="Kemasan asli Channa Seven 70 Kapsul @ 400 mg di atas batu alam dengan rosemary dan kain linen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface/15 bg-navy-deep px-6 py-4">
                <span className="text-sm font-bold text-surface">
                  {SITE_CONFIG.product.name}
                </span>
                <span className="rounded-[10px] border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                  {SITE_CONFIG.legal.izinEdar}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Product Narrative */}
          <Reveal delayMs={100} className="flex flex-col items-start lg:col-span-6">
            <Badge
              variant="outline"
              className="border-gold/35 bg-gold/10 text-gold"
            >
              Tentang Channa Seven
            </Badge>

            <h2 className="font-display mt-4 text-[clamp(1.75rem,2.8vw,2.625rem)] leading-[1.12] text-surface">
              Formulasi Ekstrak Ikan Gabus untuk{" "}
              <span className="italic text-gold">Regenerasi Sel</span> dan Daya
              Tahan Tubuh
            </h2>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ice/85">
              {SITE_CONFIG.product.summary}
            </p>

            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ice/85">
              {SITE_CONFIG.product.mechanism}
            </p>

            <div className="mt-6 grid w-full gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-[10px] border border-surface/20 bg-surface/10 p-4">
                <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-powder" />
                <div>
                  <p className="text-sm font-bold text-surface">
                    100% Herbal Alami
                  </p>
                  <p className="text-xs text-ice/80">
                    {SITE_CONFIG.product.composition}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-[10px] border border-surface/20 bg-surface/10 p-4">
                <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-powder" />
                <div>
                  <p className="text-sm font-bold text-surface">
                    Segel Hologram Resmi
                  </p>
                  <p className="text-xs text-ice/80">
                    Didistribusikan oleh {SITE_CONFIG.company}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                variant="surface"
                size="lg"
                render={
                  <TrackedAnchor
                    eventName="whatsapp_click"
                    eventLocation="editorial_product_cta"
                    eventLabel="Beli via WhatsApp"
                    href={WHATSAPP_PURCHASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                Beli via WhatsApp
                <ArrowUpRight data-icon="inline-end" />
              </Button>
              <ProductInfoDialog
                triggerLabel="Cek Legalitas & Dosis"
                triggerVariant="outline"
                triggerSize="lg"
                triggerClassName="border-surface/35 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
