import type { Metadata } from "next";
import { PeluangUsahaView } from "@/components/peluang-usaha-view";

export const metadata: Metadata = {
  title: "Program Kemitraan",
  description:
    "Program kemitraan resmi Natura Seven (PT Tujuh Pilar Mulia): paket Mitra Reguler (Rp 300.000 / 1 HU) dan Mitra VIP (Rp 1.800.000 / 6 HU).",
  alternates: {
    canonical: "/kemitraan",
  },
};

export default function KemitraanPage() {
  return <PeluangUsahaView activePath="/kemitraan" />;
}
