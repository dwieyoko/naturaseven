import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TrackedAnchor } from "@/components/tracked-link";
import {
  SITE_CONFIG,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PURCHASE_URL,
} from "@/data/natura-seven";

export function ContactFooter() {
  return (
    <footer
      id="kontak"
      className="border-t border-navy-royal/40 bg-navy-deep text-surface"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-[10px] border border-surface/20 bg-surface/10 text-ice">
                <Leaf className="size-4.5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-surface">
                natura <span className="text-powder">seven.</span>
              </span>
            </div>

            <p className="max-w-[44ch] text-sm leading-relaxed text-ice/80">
              Membantu masyarakat Indonesia menjalani hidup lebih sehat melalui
              produk herbal alami{" "}
              <strong className="font-semibold text-surface">
                Channa Seven
              </strong>{" "}
              dari {SITE_CONFIG.company}.
            </p>

            <Badge
              variant="outline"
              className="w-fit border-surface/25 bg-surface/10 text-ice"
            >
              <ShieldCheck data-icon="inline-start" />
              No. Izin Edar: {SITE_CONFIG.legal.izinEdar}
            </Badge>

            <div className="pt-2 flex flex-wrap gap-3">
              <Button
                variant="surface"
                size="default"
                render={
                  <TrackedAnchor
                    eventName="whatsapp_click"
                    eventLocation="footer_buy"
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
                size="default"
                className="border-surface/30 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface"
                render={
                  <TrackedAnchor
                    eventName="whatsapp_click"
                    eventLocation="footer_consult"
                    eventLabel="Konsultasi"
                    href={WHATSAPP_CONSULT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                Konsultasi
              </Button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-surface">Navigasi</h3>
            <nav
              aria-label="Navigasi footer"
              className="mt-4 flex flex-col gap-2.5 text-sm text-ice/80"
            >
              <Link href="/" className="w-fit hover:text-surface transition-colors">
                Beranda
              </Link>
              <Link
                href="/produk"
                className="w-fit hover:text-surface transition-colors"
              >
                Produk
              </Link>
              <Link
                href="/berita"
                className="w-fit hover:text-surface transition-colors"
              >
                Berita
              </Link>
              <Link
                href="/peringkat"
                className="w-fit hover:text-surface transition-colors"
              >
                Peluang Usaha
              </Link>
              <Link
                href="/tentang"
                className="w-fit hover:text-surface transition-colors"
              >
                Tentang
              </Link>
              <TrackedAnchor
                eventName="partnership_click"
                eventLocation="footer_portal_mitra"
                eventLabel="Masuk Portal Mitra"
                href={SITE_CONFIG.links.partnerPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit hover:text-surface transition-colors"
              >
                Masuk Portal Mitra
              </TrackedAnchor>
            </nav>
          </div>

          {/* Contact & Operating Hours */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold text-surface">Kontak Resmi</h3>
            <div className="mt-4 flex flex-col gap-3.5 text-sm text-ice/80">
              <a
                href={WHATSAPP_CONSULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-surface transition-colors"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-surface/15 bg-surface/10 text-ice">
                  <Phone className="size-4" />
                </span>
                <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-3 hover:text-surface transition-colors"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-surface/15 bg-surface/10 text-ice">
                  <Mail className="size-4" />
                </span>
                <span>{SITE_CONFIG.contact.email}</span>
              </a>

              <div className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-surface/15 bg-surface/10 text-ice">
                  <MapPin className="size-4" />
                </span>
                <span>{SITE_CONFIG.contact.office}</span>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-surface/15 bg-surface/10 text-ice">
                  <Clock className="size-4" />
                </span>
                <div className="flex w-full flex-col gap-1 text-xs">
                  {SITE_CONFIG.contact.hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-center justify-between gap-4"
                    >
                      <span>{h.day}</span>
                      <span className="font-semibold text-surface">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-surface/15" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-ice/75">
          <p>© 2026 {SITE_CONFIG.company}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href={SITE_CONFIG.links.privacy}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-surface transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href={SITE_CONFIG.links.terms}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-surface transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
