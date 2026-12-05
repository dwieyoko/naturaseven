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
        "sticky top-0 z-40 w-full transition-all duration-200 border-b",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-border shadow-[0_2px_16px_-6px_rgba(5,7,7,0.06)]"
          : "bg-background/90 backdrop-blur-sm border-transparent"
      )}
    >
      <div className="mx-auto flex h-18 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0 rounded-[10px] py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-8 items-center justify-center rounded-[10px] bg-primary/10 text-primary">
            <Leaf className="size-4" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-foreground">
            natura <span className="text-primary">seven.</span>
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
                      "rounded-[10px] bg-transparent px-4 text-sm font-semibold text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
                      isActive && "bg-secondary text-foreground font-bold"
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
            className="hidden sm:inline-flex text-muted-foreground hover:text-foreground"
            render={
              <a
                href={SITE_CONFIG.links.partnerPortal}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Masuk
            <ExternalLink data-icon="inline-end" />
          </Button>

          <Button
            size="default"
            className="hidden sm:inline-flex"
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

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Buka menu navigasi"
                  className="lg:hidden border-border bg-surface text-foreground"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[86vw] max-w-sm bg-background p-0"
            >
              <SheetHeader className="border-b border-border px-6 py-5 text-left">
                <SheetTitle className="text-lg font-extrabold tracking-tight text-foreground">
                  natura <span className="text-primary">seven.</span>
                </SheetTitle>
                <SheetDescription className="flex items-center gap-1.5 text-xs">
                  <ShieldCheck className="size-3.5 text-primary" />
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
                            "flex items-center justify-between rounded-[10px] px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary",
                            isActive && "bg-secondary text-primary"
                          )}
                        />
                      }
                    >
                      {item.label}
                    </SheetClose>
                  );
                })}
              </nav>

              <Separator />

              <div className="mt-auto flex flex-col gap-3 p-5">
                <Button
                  size="lg"
                  className="w-full"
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
                  size="default"
                  className="w-full bg-surface"
                  render={
                    <a
                      href={SITE_CONFIG.links.partnerPortal}
                      target="_blank"
                      rel="noopener noreferrer"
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
