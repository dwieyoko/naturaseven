"use client";

import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  PRODUCT_FAQS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/natura-seven";

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

interface FaqSectionProps {
  id?: string;
  heading?: string;
  subheading?: string;
  items?: readonly FaqItem[];
  waPrompt?: string;
}

export function FaqSection({
  id = "faq",
  heading = "Pertanyaan yang Sering Diajukan",
  subheading = "Informasi ringkas seputar izin edar BPOM, aturan konsumsi, harga resmi, dan pemesanan Channa Seven.",
  items = PRODUCT_FAQS,
  waPrompt = "Halo Tim Natura Seven, saya ingin bertanya tentang Channa Seven.",
}: FaqSectionProps) {
  return (
    <section id={id} className="bg-secondary/45 py-20 sm:py-24">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold text-primary">Tanya Jawab</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-foreground sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-base text-muted-foreground">
              {subheading}
            </p>
          </div>
          <Button
            variant="outline"
            size="default"
            className="shrink-0 bg-surface"
            render={
              <a
                href={buildWhatsAppUrl(waPrompt)}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <MessageCircle data-icon="inline-start" />
            Tanya via WhatsApp
          </Button>
        </div>

        <div className="mt-10 rounded-[10px] border border-border bg-surface px-6 sm:px-8 shadow-[0_2px_14px_-6px_rgba(5,7,7,0.05)]">
          <Accordion>
            {items.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger className="hover:no-underline hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Butuh konsultasi langsung? Hubungi layanan resmi {SITE_CONFIG.company}{" "}
          di WhatsApp{" "}
          <a
            href={buildWhatsAppUrl(waPrompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            {SITE_CONFIG.contact.whatsappDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
