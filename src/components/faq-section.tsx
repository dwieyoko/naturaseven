"use client";

import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { TrackedAnchor } from "@/components/tracked-link";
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
    <section
      id={id}
      className="scroll-mt-24 bg-navy-stage-alt py-18 text-surface sm:py-24"
    >
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold">
                Tanya Jawab
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-surface">
                {heading}
              </h2>
              <p className="mt-2.5 max-w-[54ch] text-base text-ice/85">
                {subheading}
              </p>
            </div>
            <Button
              variant="surface"
              size="default"
              className="shrink-0"
              render={
                <TrackedAnchor
                  eventName="whatsapp_click"
                  eventLocation={`${id}_button`}
                  eventLabel="Tanya via WhatsApp"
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
        </Reveal>

        <div className="mt-10 rounded-[10px] border border-surface/15 bg-surface px-6 text-foreground sm:px-8 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)]">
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

        <p className="mt-6 text-center text-xs text-ice/80">
          Butuh konsultasi langsung? Hubungi layanan resmi {SITE_CONFIG.company}{" "}
          di WhatsApp{" "}
          <a
            href={buildWhatsAppUrl(waPrompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-surface underline underline-offset-4 hover:text-powder"
          >
            {SITE_CONFIG.contact.whatsappDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
