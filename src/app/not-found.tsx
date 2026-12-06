import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ContactFooter } from "@/components/contact-footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrackedAnchor } from "@/components/tracked-link";
import { SITE_CONFIG, WHATSAPP_CONSULT_URL } from "@/data/natura-seven";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center py-16 sm:py-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 w-full">
          <div className="rounded-[10px] border border-gold/25 bg-navy-stage p-8 text-center text-surface sm:p-14 shadow-[0_24px_54px_-18px_rgba(7,16,32,0.52)]">
            <Badge
              variant="outline"
              className="border-gold/40 bg-gold/10 text-gold"
            >
              Error 404 · {SITE_CONFIG.brand}
            </Badge>

            <h1 className="font-display mt-5 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] text-surface">
              Halaman Tidak{" "}
              <span className="italic text-gold">Ditemukan</span>
            </h1>

            <p className="mx-auto mt-4 max-w-[50ch] text-base leading-relaxed text-ice/85">
              Maaf, tautan yang Anda buka mungkin sudah dipindahkan atau tidak
              tersedia. Anda dapat kembali ke beranda, melihat katalog{" "}
              <strong className="text-surface">Channa Seven</strong>, atau
              menghubungi admin kami langsung via WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button variant="surface" size="lg" render={<Link href="/" />}>
                <ArrowLeft data-icon="inline-start" />
                Kembali ke Beranda
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-surface/35 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface"
                render={<Link href="/produk" />}
              >
                Lihat Produk
                <ArrowUpRight data-icon="inline-end" />
              </Button>

              <Button
                variant="ghost"
                size="lg"
                className="text-gold hover:bg-surface/10 hover:text-surface"
                render={
                  <TrackedAnchor
                    eventName="whatsapp_click"
                    eventLocation="not_found_cta"
                    eventLabel="Chat Admin via WhatsApp"
                    href={WHATSAPP_CONSULT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <MessageCircle data-icon="inline-start" />
                Hubungi WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </main>
      <ContactFooter />
    </>
  );
}
