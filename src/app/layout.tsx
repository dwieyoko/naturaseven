import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FloatingActions } from "@/components/floating-actions";
import { SITE_CONFIG } from "@/data/natura-seven";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://naturaseven.com"),
  title: {
    default: `${SITE_CONFIG.product.shortName} — Minyak Ikan Gabus Kaya Albumin & Omega-3 | ${SITE_CONFIG.brand}`,
    template: `%s | ${SITE_CONFIG.brand}`,
  },
  description:
    "Channa Seven adalah minyak ikan gabus (Channa striata) premium dari PT Tujuh Pilar Mulia mengandung albumin 3,4 gr%, Omega-3 (EPA & DHA), Omega-6, Omega-9, asam amino esensial, zinc, dan tembaga. Terdaftar resmi BPOM POM TR263016481.",
  keywords: [
    "Channa Seven",
    "Natura Seven",
    "minyak ikan gabus",
    "Channa striata",
    "albumin",
    "POM TR263016481",
    "PT Tujuh Pilar Mulia",
    "peluang usaha Natura Seven",
  ],
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    title: "Channa Seven — Minyak Ikan Gabus Kaya Albumin & Omega-3 | Natura Seven",
    description:
      "Suplemen minyak ikan gabus (Oleum Channa striata 400 mg, 70 kapsul) dengan albumin 3,4 gr% & Omega-3. Terdaftar resmi BPOM POM TR263016481.",
    images: ["/images/channa-hero-studio.jpg"],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <TooltipProvider delay={150}>
          {children}
          <FloatingActions />
        </TooltipProvider>
      </body>
    </html>
  );
}
