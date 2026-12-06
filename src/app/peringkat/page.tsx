import type { Metadata } from "next";
import { PeluangUsahaView } from "@/components/peluang-usaha-view";

export const metadata: Metadata = {
  title: "Peluang Usaha & Peringkat Mitra",
  description:
    "Peluang usaha resmi Natura Seven (PT Tujuh Pilar Mulia): paket Mitra Reguler (Rp 300.000 / 1 HU), Mitra VIP (Rp 1.800.000 / 6 HU), papan peringkat mitra terbaik, dan panduan pendaftaran.",
  alternates: {
    canonical: "/peringkat",
  },
};

export default function PeringkatPage() {
  return <PeluangUsahaView activePath="/peringkat" />;
}
