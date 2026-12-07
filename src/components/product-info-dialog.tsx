"use client";

import * as React from "react";
import Image from "next/image";
import {
  FileCheck2,
  Info,
  MessageCircle,
  Package,
  ShieldCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button, type buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  SITE_CONFIG,
  WHATSAPP_PURCHASE_URL,
  formatRupiah,
} from "@/data/natura-seven";
import { trackConversionEvent } from "@/lib/analytics";
import type { VariantProps } from "class-variance-authority";

interface ProductInfoDialogProps {
  triggerLabel?: string;
  triggerVariant?: VariantProps<typeof buttonVariants>["variant"];
  triggerSize?: VariantProps<typeof buttonVariants>["size"];
  triggerClassName?: string;
}

export function ProductInfoDialog({
  triggerLabel = "Info BPOM & Dosis",
  triggerVariant = "ghost",
  triggerSize = "sm",
  triggerClassName,
}: ProductInfoDialogProps) {
  const [open, setOpen] = React.useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      trackConversionEvent("product_info_open", {
        location: "product_info_dialog",
        label: triggerLabel,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant={triggerVariant}
            size={triggerSize}
            className={triggerClassName}
          />
        }
      >
        <Info data-icon="inline-start" />
        {triggerLabel}
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <Badge variant="mint" className="w-fit">
            <ShieldCheck data-icon="inline-start" />
            BPOM {SITE_CONFIG.legal.izinEdar}
          </Badge>
          <DialogTitle className="text-2xl font-bold tracking-tight pt-1">
            {SITE_CONFIG.product.name}
          </DialogTitle>
          <DialogDescription>
            Informasi produk terverifikasi dari {SITE_CONFIG.company}.
          </DialogDescription>
        </DialogHeader>

        <div className="glass-light flex items-center gap-4 rounded-[10px] border p-4">
          <div className="relative size-18 shrink-0 rounded-[10px] border border-white/80 bg-white/80 p-1.5 backdrop-blur-xs">
            <Image
              src={SITE_CONFIG.product.images.cutout}
              alt={SITE_CONFIG.product.name}
              fill
              sizes="72px"
              className="object-contain p-1"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="font-bold text-foreground">
              {SITE_CONFIG.product.packaging}
            </p>
            <p className="text-xs text-muted-foreground">
              {SITE_CONFIG.product.composition}
            </p>
            <p className="text-sm font-bold text-primary mt-1">
              {formatRupiah(SITE_CONFIG.product.priceNormal)}{" "}
              <span className="font-normal text-xs text-muted-foreground">
                (Harga Normal Konsumen)
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-sm">
          <div className="flex items-start gap-3">
            <FileCheck2 className="mt-0.5 size-4 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-foreground">Legalitas Resmi</p>
              <p className="text-muted-foreground leading-relaxed">
                Terdaftar di Badan POM RI dengan nomor{" "}
                <strong className="text-foreground">
                  {SITE_CONFIG.legal.izinEdar}
                </strong>{" "}
                ({SITE_CONFIG.legal.category}).
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <Package className="mt-0.5 size-4 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-foreground">
                Aturan Pakai &amp; Penyimpanan
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {SITE_CONFIG.product.dosageNote}
              </p>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {SITE_CONFIG.product.storage}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-col gap-2 sm:flex-row">
          <Button
            size="lg"
            className="w-full"
            render={
              <a
                href={WHATSAPP_PURCHASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent("whatsapp_click", {
                    location: "product_info_dialog",
                    label: "Beli via WhatsApp",
                  })
                }
              />
            }
          >
            <MessageCircle data-icon="inline-start" />
            Beli via WhatsApp
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
