"use client";

import * as React from "react";
import { Play } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";

interface YouTubeFacadeProps {
  youtubeId: string;
  title: string;
}

export function YouTubeFacade({ youtubeId, title }: YouTubeFacadeProps) {
  const [loaded, setLoaded] = React.useState(false);

  const handlePlay = () => {
    trackConversionEvent("product_info_open", {
      location: "testimonial_video_play",
      label: title,
    });
    setLoaded(true);
  };

  if (loaded) {
    return (
      <div className="aspect-video w-full bg-navy-deep">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handlePlay}
      aria-label={`Putar video: ${title}`}
      data-testid="youtube-facade-play"
      className="group relative aspect-video w-full overflow-hidden bg-navy-deep text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      {/* Thumbnail loaded lazily without spawning heavy third-party YouTube scripts */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        className="size-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-103 group-hover:opacity-90"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,24,18,0.22)_0%,rgba(6,24,18,0.72)_100%)]"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
        <span className="flex size-16 items-center justify-center rounded-[10px] border border-gold/60 bg-navy-deep/90 text-gold shadow-[0_14px_34px_rgba(0,0,0,0.5)] transition-all duration-200 group-hover:scale-105 group-hover:bg-gold group-hover:text-navy-deep">
          <Play className="size-7 fill-current translate-x-0.5" />
        </span>
        <span className="rounded-[10px] border border-surface/20 bg-navy-deep/85 px-3.5 py-1.5 text-xs font-semibold text-surface backdrop-blur-xs">
          Klik untuk memutar video testimoni
        </span>
      </div>
    </button>
  );
}
