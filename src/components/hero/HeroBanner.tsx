import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export interface HeroBannerProps {
  headline: string;
  subheading: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
}

export function HeroBanner({
  headline,
  subheading,
  primaryCta,
  secondaryCta,
}: HeroBannerProps) {
  const [videoErrored, setVideoErrored] = useState(false);

  return (
    <section
      aria-label="Automotive testing solutions showcase"
      className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#141718] text-[#ffffff] sm:min-h-[460px] lg:min-h-[505px]"
    >
      {/* Fallback still photograph */}
      <img
        src="/media/images/slider-1.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
        loading="eager"
        decoding="async"
      />

      {/* Single silent auto-looping CAD hero video */}
      {!videoErrored && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <video
            src="/media/video/automotive-bracket-cad-1.mp4"
            poster="/media/images/slider-1.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => setVideoErrored(true)}
            className="absolute inset-0 h-full w-full object-cover object-[70%_50%] sm:object-center"
          />
        </div>
      )}

      {/* Directional readability scrim + bottom dock into telemetry strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141718]/94 via-[#141718]/68 to-[#141718]/25 sm:from-[#141718]/88 sm:via-[#141718]/48 sm:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#151718] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8 lg:py-12">
        <div className="max-w-2xl space-y-4 sm:space-y-5">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#fcb80b]/40 bg-[#222222]/90 px-3 py-1.5 text-[11.5px] font-semibold text-[#f4f4f4] backdrop-blur-sm sm:px-3.5 sm:text-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#fcb80b]" aria-hidden="true" />
            <span>ISO 9001:2015 Certified · Pune, India</span>
          </div>

          <h1 className="font-display text-[1.9rem] font-black leading-[1.1] tracking-tight text-[#ffffff] sm:text-5xl lg:text-[3.35rem]">
            {headline}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#f4f4f4]/90 sm:text-lg">
            {subheading}
          </p>

          {/* Primary CTAs: clean full-width stack on phones, inline pair on sm+ */}
          <div className="grid grid-cols-1 gap-2.5 pt-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              to={primaryCta.to}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-6 py-3 text-sm font-bold text-[#111111] shadow-lg transition-colors hover:bg-[#fcb900]"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to={secondaryCta.to}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#222222]/85 px-6 py-3 text-sm font-semibold text-[#ffffff] backdrop-blur-sm transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b]"
            >
              <span>{secondaryCta.label}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
