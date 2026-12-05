import {
  Building2,
  ExternalLink,
  PlayCircle,
  ShieldCheck,
  Stamp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { SITE_CONFIG, TRUST_PILLARS } from "@/data/natura-seven";

const PILLAR_ICONS = [ShieldCheck, Building2, Stamp] as const;

export function TrustTestimonialsSection() {
  return (
    <section id="testimoni" className="scroll-mt-24 py-18 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Verified Trust Pillars */}
          <Reveal className="flex flex-col gap-5 lg:col-span-5">
            <div>
              <Badge variant="mint" className="mb-3">
                <PlayCircle data-icon="inline-start" />
                Testimoni Video Resmi
              </Badge>
              <h2 className="font-display text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[1.14] text-foreground">
                Pengalaman Nyata &amp; Legalitas Terverifikasi
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {SITE_CONFIG.testimonialVideo.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {TRUST_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
                return (
                  <Card key={pillar.label} size="sm" className="bg-surface">
                    <CardContent className="flex items-start gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-primary text-primary-foreground shadow-xs">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">
                          {pillar.label}
                        </p>
                        <p className="text-sm font-bold text-foreground">
                          {pillar.value}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {pillar.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </Reveal>

          {/* Authentic YouTube Video Embed */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[10px] border border-navy-royal/45 bg-navy-stage text-surface shadow-[0_18px_42px_-16px_rgba(7,16,32,0.45)]">
              <div className="aspect-video w-full bg-navy-deep">
                <iframe
                  src={SITE_CONFIG.testimonialVideo.embedUrl}
                  title={SITE_CONFIG.testimonialVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="size-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-surface/15 bg-navy-deep px-6 py-4">
                <div>
                  <p className="text-sm font-bold text-surface">
                    {SITE_CONFIG.testimonialVideo.title}
                  </p>
                  <p className="text-xs text-ice/80">
                    Dokumentasi video testimoni resmi Natura Seven
                  </p>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${SITE_CONFIG.testimonialVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-powder hover:text-surface hover:underline"
                >
                  Tonton di YouTube
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
