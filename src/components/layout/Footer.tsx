import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from './Navbar';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10">
      {/* Precision dark pre-footer bar with amber top rule and primary CTA */}
      <div className="border-t-2 border-t-[#fcb80b]/70 border-b border-white/10 bg-[#181a1b] text-[#f4f4f4]">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-4 px-4 py-6 sm:items-start sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="space-y-2">
            <p className="font-display text-base font-bold leading-snug text-[#ffffff] sm:text-lg">
              Ready to specify a test rig, vibration fixture, or passive safety lab setup?
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#d4d4d8]">
              <a
                href="mailto:marketing@mechaniclabs.in"
                className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#fcb80b]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                marketing@mechaniclabs.in
              </a>
              <a
                href="tel:+919538394613"
                className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#ffffff] tabular-nums transition-colors hover:text-[#fcb80b]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                +91 95383 94613
              </a>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-5 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#fcb900]"
          >
            <span>Discuss your test requirement</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Main #222222 charcoal footer */}
      <div className="bg-[#222222] text-[#f4f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-12 lg:gap-10">
            {/* Brand overview */}
            <div className="col-span-2 space-y-4 lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="inline-flex shrink-0 items-center rounded-lg border border-black/15 bg-[#f2f3f5] px-2.5 py-1 shadow-xs">
                  <img
                    src="/media/images/logo.png"
                    alt="Mechanic Labs"
                    className="h-8 w-auto object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </span>
                <span className="font-display text-lg font-bold tracking-tight text-[#ffffff]">
                  Mechanic Labs
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#f4f4f4]/80">
                Engineering and manufacturing partner in Pune for automated test rigs, testing
                fixtures, passive safety laboratory equipment, and special purpose machines.
              </p>
              <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#fcb80b]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ISO 9001:2015 Certified · MSME Registered</span>
              </div>
            </div>

            {/* Primary Navigation */}
            <div className="col-span-1 lg:col-span-3">
              <h2 className="font-display text-xs font-bold tracking-[0.14em] text-[#fcb80b] uppercase">
                Navigation
              </h2>
              <ul className="mt-3.5 space-y-1 text-sm">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/careers"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Products & Global Partners */}
            <div className="col-span-1 lg:col-span-2">
              <h2 className="font-display text-xs font-bold tracking-[0.14em] text-[#fcb80b] uppercase">
                Solutions
              </h2>
              <ul className="mt-3.5 space-y-1 text-sm">
                <li>
                  <Link
                    to="/products/automated-test-rigs"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    Automated Test Rigs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products/testing-fixtures"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    Testing Fixtures
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products/passive-safety-lab"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    Passive Safety Lab
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products/special-purpose-machines"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    Special Purpose Machines
                  </Link>
                </li>
                <li className="pt-1.5">
                  <Link
                    to="/partners/sabo"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    SABO Madrid Machinery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/partners/winsure"
                    className="inline-flex min-h-[34px] items-center text-[#f4f4f4]/80 transition-colors hover:text-[#fcb80b]"
                  >
                    Winsure Optical Sciences
                  </Link>
                </li>
              </ul>
            </div>

            {/* Facility & Direct Contact */}
            <div className="col-span-2 border-t border-white/10 pt-6 lg:col-span-3 lg:border-t-0 lg:pt-0">
              <h2 className="font-display text-xs font-bold tracking-[0.14em] text-[#fcb80b] uppercase">
                Pune Facility
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#f4f4f4]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                  <span>
                    Gat No.209/212, Swaraj Residency Flat D-505, Moshi, Pune-412105,
                    Maharashtra, India
                  </span>
                </li>
                <li>
                  <a
                    href="tel:+919538394613"
                    className="inline-flex items-center gap-2.5 font-semibold text-[#ffffff] transition-colors hover:text-[#fcb80b] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                    +91 95383 94613
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:marketing@mechaniclabs.in"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#fcb80b]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                    marketing@mechaniclabs.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#f4f4f4]/65 sm:flex-row sm:items-center">
            <p>© 2026 Mechanic Labs. All rights reserved.</p>
            <p>Automotive Test Rigs, Fixtures &amp; Passive Safety Lab Solutions | Pune, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
