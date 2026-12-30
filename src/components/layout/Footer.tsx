import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10">
      {/* Precision dark pre-footer bar with amber top rule and primary CTA */}
      <div className="border-t-2 border-t-[#fcb80b]/70 border-b border-white/10 bg-[#181a1b] text-[#f4f4f4]">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-2.5 px-4 py-4 sm:items-start sm:gap-4 sm:px-6 sm:py-6 lg:flex-row lg:items-center lg:px-8">
          <div className="space-y-1.5 sm:space-y-2">
            <p className="font-display text-base font-bold leading-snug text-[#ffffff] sm:text-lg">
              Ready to specify a test rig, vibration fixture, or passive safety lab setup?
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5 text-sm font-medium text-[#d4d4d8] sm:gap-x-5 sm:gap-y-2">
              <a
                href="mailto:marketing@mechaniclabs.in"
                className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[#fcb80b] sm:min-h-[36px]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                marketing@mechaniclabs.in
              </a>
              <a
                href="tel:+919538394613"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#ffffff] tabular-nums transition-colors hover:text-[#fcb80b] sm:min-h-[36px]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                +91 95383 94613
              </a>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-5 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#fcb900] sm:min-h-[46px]"
          >
            <span>Discuss your test requirement</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Main #222222 charcoal footer */}
      <div className="bg-[#222222] text-[#f4f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {/* Facility & Direct Contact */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="space-y-1.5 sm:space-y-2">
              <h2 className="font-display text-xs font-bold tracking-[0.14em] text-[#fcb80b] uppercase">
                Pune Facility
              </h2>
              <div className="flex items-start gap-2.5 text-sm text-[#f4f4f4]/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                <span>
                  Gat No.209/212, Swaraj Residency Flat D-505, Moshi, Pune-412105,
                  Maharashtra, India
                </span>
              </div>
            </div>

            <ul className="flex flex-col gap-0.5 text-sm text-[#f4f4f4]/80 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 lg:shrink-0">
              <li>
                <a
                  href="tel:+919538394613"
                  className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-[#ffffff] transition-colors hover:text-[#fcb80b] tabular-nums sm:min-h-[34px]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                  +91 95383 94613
                </a>
              </li>
              <li>
                <a
                  href="mailto:marketing@mechaniclabs.in"
                  className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-[#fcb80b] sm:min-h-[34px]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                  marketing@mechaniclabs.in
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-4 text-xs text-[#f4f4f4]/65 sm:mt-6 sm:flex-row sm:items-center sm:gap-3 sm:pt-5">
            <p>© 2026 Mechanic Labs. All rights reserved.</p>
            <p>Automotive Test Rigs, Fixtures &amp; Passive Safety Lab Solutions | Pune, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
