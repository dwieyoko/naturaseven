import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/reveal";
import { TrackedAnchor } from "@/components/tracked-link";
import {
  SITE_CONFIG,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";

export function PricingCtaSection() {
  return (
    <section id="harga" className="scroll-mt-24 py-18 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[10px] border border-gold/28 bg-navy-stage p-6 text-surface sm:p-10 lg:p-14 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_54px_-18px_rgba(7,16,32,0.52)]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Product Cutout Stage */}
            <div className="lg:col-span-5">
              <div className="glass-dark relative mx-auto max-w-sm rounded-[10px] border border-gold/30 p-6 text-surface">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="glass-gold">{SITE_CONFIG.product.packaging}</Badge>
                  <span className="text-xs font-semibold text-ice/85">
                    {SITE_CONFIG.legal.izinEdar}
                  </span>
                </div>

                <div className="relative mx-auto my-5 aspect-square w-full max-w-[260px]">
                  <Image
                    src={SITE_CONFIG.product.images.cutout}
                    alt="Kemasan resmi Channa Seven 70 kapsul"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-contain drop-shadow-[0_22px_34px_rgba(0,0,0,0.55)]"
                  />
                </div>

                <p className="text-center text-xs text-ice/80">
                  Produk resmi <strong className="text-surface">{SITE_CONFIG.company}</strong>{" "}
                  dengan segel hologram keaslian.
                </p>
              </div>
            </div>

            {/* Right Pricing & WhatsApp Conversion Block */}
            <div className="lg:col-span-7">
              <Badge
                variant="outline"
                className="border-gold/35 bg-gold/10 text-gold"
              >
                Harga Resmi &amp; Pemesanan
              </Badge>

              <h2 className="font-display mt-4 text-[clamp(1.75rem,2.8vw,2.625rem)] leading-[1.12] text-surface">
                Pesan Channa Seven Langsung Melalui{" "}
                <span className="italic text-gold">WhatsApp Resmi</span>
              </h2>

              <p className="mt-3 max-w-[54ch] text-base text-ice/85">
                Tanpa proses checkout yang rumit. Klik tombol di bawah untuk
                terhubung langsung dengan tim layanan resmi Natura Seven dari{" "}
                {SITE_CONFIG.contact.office}.
              </p>

              {/* Transparent Dual Price Cards */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="glass-modal rounded-[10px] border p-6 text-foreground">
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

                <div className="glass-dark rounded-[10px] border border-gold/30 p-6 text-surface">
                  <p className="text-xs font-bold uppercase tracking-wider text-ice/80">
                    Harga Khusus Mitra
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-surface tabular-nums">
                    {formatRupiah(SITE_CONFIG.product.priceMember)}
                  </p>
                  <p className="mt-1 text-xs text-ice/80">
                    Untuk mitra terdaftar{" "}
                    <Link
                      href="/peringkat"
                      className="font-semibold text-surface underline underline-offset-2 hover:text-powder"
                    >
                      (Lihat program mitra)
                    </Link>
                  </p>
                </div>
              </div>

              <Separator className="my-7 bg-surface/15" />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  variant="surface"
                  size="lg"
                  className="w-full sm:w-auto"
                  render={
                    <TrackedAnchor
                      eventName="whatsapp_click"
                      eventLocation="pricing_buy"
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

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-surface/35 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface sm:w-auto"
                  render={
                    <TrackedAnchor
                      eventName="whatsapp_click"
                      eventLocation="pricing_consult"
                      eventLabel="Konsultasi Produk"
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

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-ice/85">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-gold" />
                  BPOM {SITE_CONFIG.legal.izinEdar}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-gold" />
                  WhatsApp Resmi {SITE_CONFIG.contact.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
