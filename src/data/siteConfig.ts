import type { NavItem, SiteConfig } from '../types/site';

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Products',
    to: '/products',
    children: [
      {
        label: 'Automated Test Rigs',
        to: '/products/automated-test-rigs',
        description: 'Endurance, switch, durability and touchscreen test rigs',
      },
      {
        label: 'Testing Fixtures',
        to: '/products/testing-fixtures',
        description: 'Vibration, part holding, checking and airbag deployment fixtures',
      },
      {
        label: 'Passive Safety Lab',
        to: '/products/passive-safety-lab',
        description: 'Crash facilities, sled systems, launchers, Pyros and LED lighting',
      },
      {
        label: 'Special Purpose Machines',
        to: '/products/special-purpose-machines',
        description: 'Custom industrial material handling and packaging machines',
      },
    ],
  },
  { label: 'Services', to: '/services' },
  { label: 'Train your Workforce', to: '/train-your-workforce' },
  {
    label: 'Our Global Partners',
    to: '/partners',
    children: [
      {
        label: 'SABO Madrid Machinery',
        to: '/partners/sabo',
        description: 'Turnkey passive safety crash facilities, sleds, launchers and Pyros',
      },
      {
        label: 'Winsure Optical Sciences',
        to: '/partners/winsure',
        description: 'On-board and off-board flicker-free high-speed LED lighting',
      },
    ],
  },
  { label: 'Blogs/Resources', to: '/resources' },
  { label: 'Events', to: '/events' },
  { label: 'About Us', to: '/about-us' },
];

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Mechanic Labs',
  shortName: 'MLabs',
  tagline: 'Automotive Test Rigs, Fixtures and Passive Safety Lab Solutions',
  certifications: ['ISO 9001:2015 Certified', 'MSME Registered (Govt. of India)'],
  logoPath: '/media/images/logo.png',
  faviconPath: '/media/images/favicon.png',
  contact: {
    email: 'marketing@mechaniclabs.in',
    phoneDisplay: '+91 95383 94613',
    phoneHref: 'tel:+919538394613',
    whatsappNumber: '+919538394613',
    whatsappHref: 'https://wa.me/919538394613',
    address: 'Gat No.209/212, Swaraj Residency Flat D-505, Moshi, Pune-412105',
    pinCodeHoldNote:
      'On hold: confirm official GST/factory PIN code (412105 from legacy website vs 411070 in rebuild specification).',
    hoursWeekday: 'Mon - Sat : 8 to 22 Hrs',
    hoursWeekend: 'Sunday - By Appointment',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.4921118487123!2d73.83437331394273!3d18.686773595186583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c70d170d0f69%3A0x7659156f5796cd9f!2sMechanic%20Labs!5e0!3m2!1sen!2sin!4v1682705011032!5m2!1sen!2sin',
  },
  copyrightText: 'Copyright © 2026 Mechanic Labs. All rights reserved.',
  formActionUrl: '/contactform-request.php',
  socialLinks: {
    holdNote:
      'On hold: official LinkedIn, YouTube, Instagram, and X URLs pending client confirmation before adding to footer or JSON-LD sameAs.',
  },
  holds: [
    {
      id: 'pin-code',
      title: 'Pune Facility PIN Code',
      detail: 'Verify 412105 (live website) vs 411070 (PDF specification) for official address and schema markup.',
    },
    {
      id: 'whatsapp-flow',
      title: 'WhatsApp Business Confirmation',
      detail: 'Confirm +91 95383 94613 is active on WhatsApp Business and approve default inquiry text.',
    },
    {
      id: 'logo-clearances',
      title: 'Logo and Accreditation Clearances',
      detail: 'Confirm written sign-off for customer logos, SABO/Winsure partner logos, and NABL ISO 17025 badge wording.',
    },
    {
      id: 'metric-wording',
      title: 'Metric Capacity Wording',
      detail: 'Confirm "5 tons" (present in SABO brochure/legacy site) vs "5 tonnes" in crash facility specs.',
    },
    {
      id: 'real-media',
      title: 'Real Case Studies, Team Photos and Videos',
      detail: 'Supply approved project metrics, Pune workshop team photography, company profile PDF, and YouTube links.',
    },
    {
      id: 'form-transport',
      title: 'Live Contact Form Backend',
      detail: 'Confirm Apache/PHP SMTP relay for contactform-request.php or provide a Formspree/Web3Forms key.',
    },
  ],
};
