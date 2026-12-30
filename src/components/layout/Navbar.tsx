import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Menu, Phone, ShieldCheck, X } from 'lucide-react';

interface NavDropdownItem {
  label: string;
  to: string;
  description?: string;
}

interface NavMenuItem {
  label: string;
  to: string;
  end?: boolean;
  children?: readonly NavDropdownItem[];
}

const PRODUCT_DROPDOWN: readonly NavDropdownItem[] = [
  {
    label: 'Automated Test Rigs',
    to: '/products/automated-test-rigs',
    description: 'Endurance, switch, durability & custom validation rigs',
  },
  {
    label: 'Testing Fixtures',
    to: '/products/testing-fixtures',
    description: 'Vibration, environmental & airbag deployment fixtures',
  },
  {
    label: 'Passive Safety Lab',
    to: '/products/passive-safety-lab',
    description: 'Crash simulation, static deployment & impact testing labs',
  },
  {
    label: 'Special Purpose Machines',
    to: '/products/special-purpose-machines',
    description: 'Custom industrial assembly, handling & automation SPMs',
  },
];

const PARTNER_DROPDOWN: readonly NavDropdownItem[] = [
  {
    label: 'SABO Madrid Machinery',
    to: '/partners/sabo',
    description: 'Crash simulation systems, electric launchers & test tracks',
  },
  {
    label: 'Winsure Optical Sciences',
    to: '/partners/winsure',
    description: 'High-speed & high-temperature LED lighting for crash labs',
  },
];

// Exact 8-item primary menu from PDF rebuild specification
export const PRIMARY_NAV_ITEMS: readonly NavMenuItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'Products', to: '/products', children: PRODUCT_DROPDOWN },
  { label: 'Services', to: '/services' },
  { label: 'Train your Workforce', to: '/train-your-workforce' },
  { label: 'Our Global Partners', to: '/partners', children: PARTNER_DROPDOWN },
  { label: 'Blogs/Resources', to: '/resources' },
  { label: 'Events', to: '/events' },
  { label: 'About Us', to: '/about-us' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const [logoFailed, setLogoFailed] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Subtle GPU-composited reading-depth bar along the sticky header bottom
  useEffect(() => {
    let rafId = 0;

    const syncProgress = () => {
      rafId = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncProgress);
      }
    };

    syncProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Close menus on route navigation
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock body scroll and move focus into mobile drawer when opened
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [mobileOpen]);

  const toggleMobileSection = (label: string) => {
    setMobileExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-accent-ink"
      >
        Skip to main content
      </a>

      {/* Top utility strip: compact single-row bar on mobile, full details on sm+ */}
      <div className="border-t-2 border-t-[#fcb80b] border-b border-white/10 bg-[#151718] text-[#e5e7eb]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-0.5 text-xs sm:gap-x-4 sm:px-6 sm:py-2 sm:text-[13px] lg:px-8">
          <div className="flex min-w-0 items-center gap-1.5 font-medium text-[#d4d4d8] sm:gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#fcb80b] sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="truncate">Pune, India</span>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <a
              href="mailto:marketing@mechaniclabs.in"
              className="hidden items-center gap-1.5 font-medium text-[#e5e7eb] transition-colors hover:text-[#fcb80b] sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#fcb80b] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>marketing@mechaniclabs.in</span>
            </a>
            <a
              href="tel:+919538394613"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#ffffff] transition-colors hover:text-[#fcb80b] tabular-nums sm:min-h-0"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#fcb80b] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>+91 95383 94613</span>
            </a>
            <Link
              to="/contact"
              className="hidden items-center gap-1.5 rounded-md border border-[#fcb80b]/45 bg-[#fcb80b]/10 px-3 py-1 text-xs font-bold text-[#fcb80b] transition-colors hover:bg-[#fcb80b] hover:text-[#111111] lg:inline-flex"
            >
              <span>Discuss a Project</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky glass main navbar */}
      <header ref={navRef} className="glass-nav sticky top-0 z-40 w-full border-b border-white/10 shadow-sm">
        <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-2 px-4 sm:h-[74px] sm:px-6 lg:h-[80px] lg:gap-2.5 lg:px-5 xl:gap-3 xl:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5 lg:gap-2 xl:gap-2.5">
            <Link
              to="/"
              className="flex min-h-[44px] shrink-0 items-center rounded-lg border border-black/15 bg-[#f2f3f5] px-2 py-1 shadow-xs transition-opacity hover:opacity-95 sm:min-h-0 sm:px-2.5 sm:py-1.5 lg:px-2 lg:py-1 xl:px-2.5 xl:py-1.5"
              aria-label="Mechanic Labs home"
            >
              {!logoFailed ? (
                <img
                  src="/media/images/logo.png"
                  alt="Mechanic Labs"
                  className="h-7 w-auto object-contain sm:h-9 lg:h-7 xl:h-9 2xl:h-10"
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <span className="inline-flex items-center gap-2 font-display text-base font-black tracking-tight text-[#111111]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#fcb80b] text-xs font-black text-[#111111]">
                    ML
                  </span>
                  <span>MECHANIC LABS</span>
                </span>
              )}
            </Link>

            <div className="inline-flex min-w-0 shrink-0 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[9.5px] font-semibold leading-[1.15] text-[#fcb80b] sm:px-2.5 sm:py-1 sm:text-xs sm:leading-snug lg:px-2 lg:py-1 lg:text-[9.5px] lg:leading-[1.15] xl:px-2.5 xl:py-1 xl:text-[11px] xl:leading-snug 2xl:text-xs">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 lg:h-3.5 lg:w-3.5 xl:h-3.5 xl:w-3.5 2xl:h-4 2xl:w-4"
                aria-hidden="true"
              />
              <span className="sm:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
                <span className="block min-[360px]:whitespace-nowrap sm:inline lg:block xl:inline">
                  ISO 9001:2015 Certified
                </span>
                <span className="hidden sm:inline lg:hidden xl:inline" aria-hidden="true">
                  {' · '}
                </span>
                <span className="block min-[360px]:whitespace-nowrap sm:inline lg:block xl:inline">
                  MSME Registered
                </span>
              </span>
            </div>
          </div>

          {/* Desktop 8-item menu */}
          <nav aria-label="Primary navigation" className="hidden lg:flex lg:shrink-0 lg:items-center lg:gap-0.5 xl:gap-0.5 2xl:gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.children?.length);
              const isDropdownOpen = openDropdown === item.label;
              const isParentActive =
                item.to === '/products'
                  ? pathname.startsWith('/products') || pathname.startsWith('/projects')
                  : item.to === '/partners'
                    ? pathname.startsWith('/partners')
                    : item.end
                      ? pathname === item.to
                      : pathname.startsWith(item.to);

              if (!hasDropdown) {
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `whitespace-nowrap rounded-lg px-1.5 py-2 text-[11px] font-semibold transition-colors xl:px-2 xl:text-[12.5px] 2xl:px-2.5 2xl:text-[13.5px] ${
                        isActive
                          ? 'bg-[#fcb80b]/12 font-bold text-[#fcb80b] ring-1 ring-[#fcb80b]/40 shadow-[inset_0_-2px_0_0_#fcb80b]'
                          : 'text-ink hover:bg-surface-elevated hover:text-accent-text'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div
                    className={`flex items-center rounded-lg transition-colors ${
                      isParentActive
                        ? 'bg-[#fcb80b]/12 font-bold text-[#fcb80b] ring-1 ring-[#fcb80b]/40 shadow-[inset_0_-2px_0_0_#fcb80b]'
                        : 'text-ink hover:bg-surface-elevated'
                    }`}
                  >
                    <Link
                      to={item.to}
                      className="whitespace-nowrap py-2 pl-1.5 pr-0.5 text-[11px] font-semibold xl:pl-2 xl:pr-0.5 xl:text-[12.5px] 2xl:pl-2.5 2xl:pr-1 2xl:text-[13.5px]"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenDropdown((prev) => (prev === item.label ? null : item.label))}
                      className="flex items-center py-2 pr-1 pl-0.5 xl:pr-1.5"
                    >
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-150 xl:h-3.5 xl:w-3.5 ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isDropdownOpen && (
                    <div className="absolute left-0 top-full z-50 w-72 pt-2">
                      <div className="overflow-hidden rounded-xl border border-border-strong bg-surface p-1.5 shadow-[var(--ml-shadow-card)]">
                        {item.children?.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            className={({ isActive }) =>
                              `block rounded-lg px-3 py-2.5 transition-colors ${
                                isActive
                                  ? 'bg-[#fcb80b]/15 text-[#fcb80b] ring-1 ring-[#fcb80b]/35'
                                  : 'text-ink hover:bg-surface-elevated'
                              }`
                            }
                          >
                            <div className="text-sm font-semibold">{child.label}</div>
                            {child.description && (
                              <div
                                className={`mt-0.5 text-xs leading-snug ${
                                  pathname === child.to ? 'text-[#f4f4f4]/90' : 'text-ink-muted'
                                }`}
                              >
                                {child.description}
                              </div>
                            )}
                          </NavLink>
                        ))}
                        <div className="mt-1 border-t border-border pt-1">
                          <Link
                            to={item.to}
                            className="block rounded-lg px-3 py-2 text-xs font-bold text-accent-text transition-colors hover:bg-surface-elevated"
                          >
                            View all {item.label.toLowerCase()}
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile drawer trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent-text lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Reading-depth hairline indicator */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ca9409] via-[#fcb80b] to-[#ffe066]"
        />
      </header>

      {/* Accessible mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#000000]/70 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[88vw] flex-col border-l border-border-strong bg-canvas text-ink shadow-2xl sm:max-w-sm"
          >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <span className="font-display text-sm font-bold tracking-wider uppercase text-ink">
                  Navigation
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:border-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col overflow-y-auto">
                <ul className="space-y-1.5 px-4 pt-4 pb-3">
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const hasDropdown = Boolean(item.children?.length);
                    const expanded = Boolean(mobileExpanded[item.label]);

                    if (!hasDropdown) {
                      return (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                              `flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                                isActive
                                  ? 'border border-[#fcb80b]/40 bg-[#fcb80b]/12 text-[#fcb80b]'
                                  : 'text-ink hover:bg-surface'
                              }`
                            }
                          >
                            {item.label}
                          </NavLink>
                        </li>
                      );
                    }

                    return (
                      <li key={item.to} className="rounded-lg border border-border bg-surface/50">
                        <div className="flex items-center justify-between">
                          <NavLink
                            to={item.to}
                            end
                            className={({ isActive }) =>
                              `flex min-h-[44px] flex-1 items-center rounded-l-lg px-3.5 py-2.5 text-sm font-semibold ${
                                isActive ? 'text-accent-text underline decoration-accent decoration-2 underline-offset-4' : 'text-ink'
                              }`
                            }
                          >
                            {item.label}
                          </NavLink>
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={`Expand ${item.label}`}
                            onClick={() => toggleMobileSection(item.label)}
                            className="flex h-11 w-11 items-center justify-center rounded-r-lg border-l border-border text-ink-muted hover:text-ink"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                        {expanded && (
                          <ul className="space-y-1 border-t border-border px-2 py-2">
                            {item.children?.map((child) => (
                              <li key={child.to}>
                                <NavLink
                                  to={child.to}
                                  className={({ isActive }) =>
                                    `flex min-h-[44px] items-center rounded-md px-3 py-2 text-xs font-semibold ${
                                      isActive
                                        ? 'border border-[#fcb80b]/40 bg-[#fcb80b]/12 text-[#fcb80b]'
                                        : 'text-ink-muted hover:bg-surface-elevated hover:text-ink'
                                    }`
                                  }
                                >
                                  {child.label}
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto border-t border-border bg-surface/50 px-4 pt-3.5 pb-2">
                  <div className="grid grid-cols-2 gap-2 pb-3">
                    <Link
                      to="/careers"
                      className="flex min-h-[44px] items-center justify-center rounded-lg border border-border-strong bg-surface px-3 text-sm font-semibold text-ink hover:border-accent"
                    >
                      Careers
                    </Link>
                    <Link
                      to="/contact"
                      className="flex min-h-[44px] items-center justify-center rounded-lg bg-accent px-3 text-sm font-bold text-accent-ink hover:bg-accent-hover"
                    >
                      Contact Us
                    </Link>
                  </div>

                  <div className="border-t border-border pt-2 text-xs text-ink-muted">
                    <a
                      href="mailto:marketing@mechaniclabs.in"
                      className="flex min-h-[44px] items-center gap-2.5 font-medium text-ink transition-colors hover:text-accent-text"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>marketing@mechaniclabs.in</span>
                    </a>
                    <a
                      href="tel:+919538394613"
                      className="flex min-h-[44px] items-center gap-2.5 font-semibold text-ink transition-colors hover:text-accent-text tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>+91 95383 94613</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
      )}
    </>
  );
}
