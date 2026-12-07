"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Leaf, Menu, ShieldCheck } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  SITE_CONFIG,
  WHATSAPP_PURCHASE_URL,
} from "@/data/natura-seven";
import { trackConversionEvent } from "@/lib/analytics";
import { cn } from "cn";

export type AppNavPath =
  | "/"
  | "/produk"
  | "/berita"
  | "/peringkat"
  | "/tentang"
  | "/kemitraan";

const NAV_ITEMS: ReadonlyArray<{ label: string; href: AppNavPath }> = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/produk" },
  { label: "Berita", href: "/berita" },
  { label: "Peluang Usaha", href: "/peringkat" },
  { label: "Tentang", href: "/tentang" },
];

interface SiteHeaderProps {
  activePath?: AppNavPath;
}

export function SiteHeader({ activePath = "/" }: SiteHeaderProps) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "glass-floating sticky top-0 z-40 w-full transition-all duration-200 border-b text-surface",
        scrolled
          ? "bg-navy-deep/88 border-gold/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_-12px_rgba(0,0,0,0.58)]"
          : "bg-navy-deep/80 border-gold/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
      )}
    >
      <div className="mx-auto flex h-18 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0 rounded-[10px] py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface"
        >
          <span className="flex size-8 items-center justify-center rounded-[10px] border border-gold/30 bg-surface/10 text-gold">
            <Leaf className="size-4" />
          </span>
          <span className="text-lg font-bold tracking-tight text-surface">
            natura <span className="text-gold">seven.</span>
          </span>
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList className="gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === activePath ||
                (activePath === "/kemitraan" && item.href === "/peringkat");
              return (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink
                    render={<Link href={item.href} />}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "rounded-[10px] bg-transparent px-4 text-sm font-semibold text-ice/80 hover:bg-white/10 hover:text-surface focus:bg-white/15 focus:text-surface",
                      isActive &&
                        "border border-gold/35 bg-gold/15 text-surface font-bold shadow-[inset_0_1px_0_rgba(255,244,214,0.2)]"
                    )}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2.5">
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex text-ice/85 hover:bg-surface/10 hover:text-surface"
            render={
              <a
                href={SITE_CONFIG.links.partnerPortal}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent("partnership_click", {
                    location: "header_portal_mitra",
                    label: "Masuk",
                  })
                }
              />
            }
          >
            Masuk
            <ExternalLink data-icon="inline-end" />
          </Button>

          <Button
            variant="surface"
            size="default"
            className="hidden sm:inline-flex"
            render={
              <a
                href={WHATSAPP_PURCHASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent("whatsapp_click", {
                    location: "header_cta",
                    label: "Beli via WhatsApp",
                  })
                }
              />
            }
          >
            Beli via WhatsApp
            <ArrowUpRight data-icon="inline-end" />
          </Button>

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Buka menu navigasi"
                  className="lg:hidden border-surface/25 bg-surface/10 text-surface hover:border-surface/50 hover:bg-surface/20 hover:text-surface"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="glass-floating w-[86vw] max-w-sm border-gold/20 bg-navy-deep/88 p-0 text-surface"
            >
              <SheetHeader className="border-b border-surface/15 px-6 py-5 text-left">
                <SheetTitle className="text-lg font-bold tracking-tight text-surface">
                  natura <span className="text-gold">seven.</span>
                </SheetTitle>
                <SheetDescription className="flex items-center gap-1.5 text-xs text-ice/80">
                  <ShieldCheck className="size-3.5 text-powder" />
                  Resmi BPOM {SITE_CONFIG.legal.izinEdar}
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Navigasi seluler"
                className="flex flex-col gap-1 px-4 py-5"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = item.href === activePath;
                  return (
                    <SheetClose
                      key={item.href}
                      render={
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center justify-between rounded-[10px] px-4 py-2.5 text-sm font-semibold text-ice/85 transition-colors hover:bg-surface/10 hover:text-surface",
                            isActive && "bg-surface/15 text-surface font-bold"
                          )}
                        />
                      }
                    >
                      {item.label}
                    </SheetClose>
                  );
                })}
              </nav>

              <Separator className="bg-surface/15" />

              <div className="mt-auto flex flex-col gap-3 p-5">
                <Button
                  variant="surface"
                  size="lg"
                  className="w-full"
                  render={
                    <a
                      href={WHATSAPP_PURCHASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent("whatsapp_click", {
                          location: "mobile_drawer_cta",
                          label: "Beli via WhatsApp",
                        })
                      }
                    />
                  }
                >
                  Beli via WhatsApp
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  className="w-full border-surface/30 bg-transparent text-surface hover:border-surface hover:bg-surface/10 hover:text-surface"
                  render={
                    <a
                      href={SITE_CONFIG.links.partnerPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent("partnership_click", {
                          location: "mobile_drawer_portal",
                          label: "Masuk Portal Mitra",
                        })
                      }
                    />
                  }
                >
                  Masuk Portal Mitra
                  <ExternalLink data-icon="inline-end" />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
