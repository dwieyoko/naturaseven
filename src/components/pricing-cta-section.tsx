import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  SITE_CONFIG,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";

export function PricingCtaSection() {
  return (
    <section id="harga" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[10px] border border-border bg-[linear-gradient(135deg,#F6E6EA_0%,#FAF5F6_52%,#FFFFFF_100%)] p-6 sm:p-10 lg:p-14 shadow-[0_8px_30px_-14px_rgba(26,10,15,0.08)]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Product Cutout Stage */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm rounded-[10px] border border-border bg-surface p-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="mint">{SITE_CONFIG.product.packaging}</Badge>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {SITE_CONFIG.legal.izinEdar}
                  </span>
                </div>

                <div className="relative mx-auto my-5 aspect-square w-full max-w-[260px]">
                  <Image
                    src={SITE_CONFIG.product.images.cutout}
                    alt="Kemasan resmi Channa Seven 70 kapsul"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-contain"
                  />
                </div>

                <p className="text-center text-xs text-muted-foreground">
                  Produk resmi <strong className="text-foreground">{SITE_CONFIG.company}</strong>{" "}
                  dengan segel hologram keaslian.
                </p>
              </div>
            </div>

            {/* Right Pricing & WhatsApp Conversion Block */}
            <div className="lg:col-span-7">
              <Badge variant="surface">Harga Resmi &amp; Pemesanan</Badge>

              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Pesan Channa Seven Langsung Melalui WhatsApp Resmi
              </h2>

              <p className="mt-3 max-w-[54ch] text-base text-muted-foreground">
                Tanpa proses checkout yang rumit. Klik tombol di bawah untuk
                terhubung langsung dengan tim layanan resmi Natura Seven dari{" "}
                {SITE_CONFIG.contact.office}.
              </p>

              {/* Transparent Dual Price Cards */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[10px] border-2 border-primary bg-surface p-6 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Harga Konsumen (Normal)
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-foreground tabular-nums">
                    {formatRupiah(SITE_CONFIG.product.priceNormal)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Per box ({SITE_CONFIG.product.packaging})
                  </p>
                </div>

                <div className="rounded-[10px] border border-border bg-surface/80 p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Harga Khusus Mitra
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-primary tabular-nums">
                    {formatRupiah(SITE_CONFIG.product.priceMember)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Untuk mitra terdaftar{" "}
                    <Link
                      href="/peringkat"
                      className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
                    >
                      (Lihat program mitra)
                    </Link>
                  </p>
                </div>
              </div>

              <Separator className="my-7" />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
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

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full bg-surface sm:w-auto"
                  render={
                    <a
                      href={WHATSAPP_CONSULT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <MessageCircle data-icon="inline-start" />
                  Konsultasi Produk
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-primary" />
                  BPOM {SITE_CONFIG.legal.izinEdar}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-primary" />
                  WhatsApp Resmi {SITE_CONFIG.contact.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
