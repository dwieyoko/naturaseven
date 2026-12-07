import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/natura-seven";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brand} — ${SITE_CONFIG.product.shortName}`,
    short_name: SITE_CONFIG.brand,
    description: SITE_CONFIG.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#061812",
    theme_color: "#061812",
    icons: [
      {
        src: "/images/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
