import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductInfoDialog } from "@/components/product-info-dialog";
import { SITE_CONFIG, WHATSAPP_PURCHASE_URL } from "@/data/natura-seven";

export function EditorialProductSection() {
  return (
    <section id="mengenal-produk" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Studio Photography */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[10px] border border-border bg-surface shadow-[0_8px_28px_-10px_rgba(5,7,7,0.08)]">
              <div className="relative aspect-[4/4.2] w-full">
                <Image
                  src={SITE_CONFIG.product.images.hero}
                  alt="Kemasan asli Channa Seven 70 Kapsul @ 400 mg di atas batu alam dengan rosemary dan kain linen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-6 py-4">
                <span className="text-sm font-bold text-foreground">
                  {SITE_CONFIG.product.name}
                </span>
                <span className="rounded-[10px] bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                  {SITE_CONFIG.legal.izinEdar}
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Product Narrative */}
          <div className="flex flex-col items-start lg:col-span-6">
            <Badge variant="mint">Tentang Channa Seven</Badge>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Formulasi Ekstrak Ikan Gabus untuk Regenerasi Sel dan Daya Tahan Tubuh
            </h2>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted-foreground">
              {SITE_CONFIG.product.summary}
            </p>

            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-muted-foreground">
              {SITE_CONFIG.product.mechanism}
            </p>

            <div className="mt-6 grid w-full gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-[10px] border border-border bg-surface p-4">
                <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">
                    100% Herbal Alami
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {SITE_CONFIG.product.composition}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-[10px] border border-border bg-surface p-4">
                <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">
                    Segel Hologram Resmi
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Didistribusikan oleh {SITE_CONFIG.company}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                render={
                  <a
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
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
