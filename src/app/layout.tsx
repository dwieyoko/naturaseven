import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FloatingActions } from "@/components/floating-actions";
import { SITE_CONFIG, SITE_ORIGIN } from "@/data/natura-seven";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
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
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${dmSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ambient-porcelain text-foreground">
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', ${JSON.stringify(gaId)});`}
            </Script>
          </>
        ) : null}
        <TooltipProvider delay={150}>
          {children}
          <FloatingActions />
        </TooltipProvider>
      </body>
    </html>
  );
}
