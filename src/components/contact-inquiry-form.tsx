"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/natura-seven";
import { trackConversionEvent } from "@/lib/analytics";

export function ContactInquiryForm() {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackConversionEvent("whatsapp_click", {
      location: "tentang_inquiry_form",
      label: "Kirim Pesan via WhatsApp",
    });
    const lines = [
      "Halo Tim Natura Seven,",
      name.trim() ? `Nama: ${name.trim()}` : null,
      phone.trim() ? `No. WhatsApp: ${phone.trim()}` : null,
      message.trim()
        ? `Pesan: ${message.trim()}`
        : "Saya ingin mengetahui lebih lanjut tentang Natura Seven dan Channa Seven.",
    ].filter(Boolean);
    window.open(
      buildWhatsAppUrl(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="tentang-name">Nama Lengkap</FieldLabel>
            <Input
              id="tentang-name"
              placeholder="Contoh: Budi Santoso"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="tentang-phone">Nomor WhatsApp</FieldLabel>
            <Input
              id="tentang-phone"
              type="tel"
              placeholder="08xx xxxx xxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="tentang-message">Pesan Anda</FieldLabel>
          <Textarea
            id="tentang-message"
            placeholder="Tulis pertanyaan seputar Channa Seven atau kemitraan Natura Seven"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </Field>
      </FieldGroup>

      <div className="pt-2 flex flex-wrap gap-3">
        <Button type="submit" size="lg">
          <MessageCircle data-icon="inline-start" />
          Kirim Pesan via WhatsApp
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          render={<a href={`mailto:${SITE_CONFIG.contact.email}`} />}
        >
          Kirim Email
        </Button>
      </div>
    </form>
  );
}
