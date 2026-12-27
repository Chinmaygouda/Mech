import type { PageMetaConfig } from '../hooks/usePageMeta';
import type { RouteMetaMap } from '../types/site';
import { getProjectBySlug } from './homeData';
import { getProductCategoryBySlug } from './productsData';

const SITE_URL = 'https://www.mechaniclabs.in';
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const LOGO_URL = `${SITE_URL}/media/images/logo.png`;

const ORGANIZATION_NODE = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Mechanic Labs',
  alternateName: 'MLabs',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: LOGO_URL,
  },
  email: 'marketing@mechaniclabs.in',
  telephone: '+91-95383-94613',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Gat No.209/212, Swaraj Residency Flat D-505, Moshi',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '412105',
    addressCountry: 'IN',
  },
};

const LOCAL_BUSINESS_NODE = {
  '@type': 'LocalBusiness',
  '@id': LOCAL_BUSINESS_ID,
  name: 'Mechanic Labs',
  url: SITE_URL,
  image: `${SITE_URL}/media/images/slider-1.jpg`,
  telephone: '+91-95383-94613',
  email: 'marketing@mechaniclabs.in',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Gat No.209/212, Swaraj Residency Flat D-505, Moshi',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '412105',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '22:00',
    },
  ],
  parentOrganization: { '@id': ORG_ID },
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: 'Mechanic Labs',
  publisher: { '@id': ORG_ID },
};

function makeBreadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const ROUTE_META: RouteMetaMap = {
  '/': {
    title: 'Automotive Test Rigs & Fixtures Manufacturer in Pune | Mechanic Labs',
    description:
      'Mechanic Labs designs and builds automated test rigs, vibration fixtures and airbag deployment fixtures, and supplies passive safety lab equipment. ISO 9001:2015.',
    canonicalPath: '/',
    ogImage: '/media/images/slider-1.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [ORGANIZATION_NODE, LOCAL_BUSINESS_NODE, WEBSITE_NODE],
    },
  },
  '/products': {
    title: 'Products: Automated Test Rigs, Fixtures & Passive Safety Lab | Mechanic Labs',
    description:
      'Explore Automated Test Rigs, Testing Fixtures, Passive Safety Lab equipment and Special Purpose Machines engineered in Pune by Mechanic Labs.',
    canonicalPath: '/products',
    ogImage: '/media/images/a2.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/products#page`,
          url: `${SITE_URL}/products`,
          name: 'Mechanic Labs Products',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': ORG_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ]),
      ],
    },
  },
  '/products/automated-test-rigs': {
    title: 'Automated Test Rigs for Durability, Switches & Touchscreens | Mechanic Labs',
    description:
      'PLC-controlled endurance and durability rigs, switch testing rigs and in-dashboard touchscreen force test rigs built in Pune by Mechanic Labs.',
    canonicalPath: '/products/automated-test-rigs',
    ogImage: '/media/images/a2.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'Product',
          name: 'Automated Test Rigs',
          description:
            'PLC-controlled endurance and durability fixtures, switch testing solutions and in-dashboard touchscreen testing rigs.',
          image: `${SITE_URL}/media/images/a2.webp`,
          brand: { '@type': 'Brand', name: 'Mechanic Labs' },
          manufacturer: { '@id': ORG_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: 'Automated Test Rigs', path: '/products/automated-test-rigs' },
        ]),
      ],
    },
  },
  '/products/testing-fixtures': {
    title: 'Vibration, Part Checking & Static Airbag Fixtures | Mechanic Labs',
    description:
      'Steel, aluminum and hollow-section vibration fixtures, part holding and checking fixtures, and static airbag deployment lab fixtures designed from CAD data.',
    canonicalPath: '/products/testing-fixtures',
    ogImage: '/media/images/t1.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'Product',
          name: 'Testing Fixtures',
          description:
            'Vibration fixtures, part holding and checking fixtures, and static airbag deployment lab fixtures designed from customer CAD data.',
          image: `${SITE_URL}/media/images/t1.webp`,
          brand: { '@type': 'Brand', name: 'Mechanic Labs' },
          manufacturer: { '@id': ORG_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: 'Testing Fixtures', path: '/products/testing-fixtures' },
        ]),
      ],
    },
  },
  '/products/passive-safety-lab': {
    title: 'Passive Safety Lab: Crash Facilities, Sleds, PYROS & LED Lights | Mechanic Labs',
    description:
      'Full crash test laboratories, sled simulation systems, universal launchers, PYROS airbag deployment systems and Winsure high-speed LED lighting.',
    canonicalPath: '/products/passive-safety-lab',
    ogImage: '/media/images/p2.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/products/passive-safety-lab#page`,
          url: `${SITE_URL}/products/passive-safety-lab`,
          name: 'Passive Safety Lab Solutions',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': ORG_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: 'Passive Safety Lab', path: '/products/passive-safety-lab' },
        ]),
      ],
    },
  },
  '/products/special-purpose-machines': {
    title: 'Special Purpose Machines for Material Handling & Packaging | Mechanic Labs',
    description:
      'Parallel squeeze brick stack grapple machines and automatic stretch-film bundle wrapping machines engineered by Mechanic Labs in Pune.',
    canonicalPath: '/products/special-purpose-machines',
    ogImage: '/media/images/s1.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'Product',
          name: 'Special Purpose Machines',
          description:
            'Custom industrial automation, brick stack parallel squeeze grabber and automatic stretch-film bundle wrapping machines.',
          image: `${SITE_URL}/media/images/s1.webp`,
          brand: { '@type': 'Brand', name: 'Mechanic Labs' },
          manufacturer: { '@id': ORG_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: 'Special Purpose Machines', path: '/products/special-purpose-machines' },
        ]),
      ],
    },
  },
  '/services': {
    title: 'CAD Design, Lab Installation, AMC & ISO 17025 Consultation | Mechanic Labs',
    description:
      'Mechanical CAD design and 2D/3D drafting, testing lab installation and commissioning, machinery AMC, and NABL ISO 17025 consultation.',
    canonicalPath: '/services',
    ogImage: '/media/images/service-1.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'Service',
          name: 'Automotive Test Engineering, CAD Design, Commissioning, AMC & ISO 17025 Consultation',
          provider: { '@id': ORG_ID },
          areaServed: 'India',
          serviceType: [
            'Mechanical CAD Design and Drafting',
            'Installation and Commissioning',
            'Annual Maintenance Contract (AMC)',
            'NABL ISO 17025 Technical Consultation',
          ],
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]),
      ],
    },
  },
  '/train-your-workforce': {
    title: 'Train Your Workforce in Automotive Testing & Lab Operations | Mechanic Labs',
    description:
      'Workforce training on PLC test rigs, CAE-checked vibration fixtures, PYROS airbag deployment labs, Winsure lighting and ISO 17025 readiness.',
    canonicalPath: '/train-your-workforce',
    ogImage: '/media/images/service-2.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'Service',
          name: 'Automotive Test Equipment & Laboratory Workforce Training',
          provider: { '@id': ORG_ID },
          areaServed: 'India',
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Train your Workforce', path: '/train-your-workforce' },
        ]),
      ],
    },
  },
  '/partners': {
    title: 'Our Global Partners: SABO Madrid Machinery & Winsure | Mechanic Labs',
    description:
      'Mechanic Labs partners with SABO Madrid Machinery (Spain) for passive safety test facilities and Winsure Optical Sciences for high-speed LED lighting.',
    canonicalPath: '/partners',
    ogImage: '/media/images/sabo/s1.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/partners#page`,
          url: `${SITE_URL}/partners`,
          name: 'Mechanic Labs Global Partners',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Our Global Partners', path: '/partners' },
        ]),
      ],
    },
  },
  '/partners/sabo': {
    title: 'SABO Madrid Machinery Passive Safety Systems | Mechanic Labs',
    description:
      'Turnkey full crash facilities, crash simulation sleds, electric linear-motor launchers, PYROS ADTS and custom test benches by SABO Madrid Machinery.',
    canonicalPath: '/partners/sabo',
    ogImage: '/media/images/sabo/s1.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'WebPage',
          url: `${SITE_URL}/partners/sabo`,
          name: 'SABO Madrid Machinery Partner Solutions',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Our Global Partners', path: '/partners' },
          { name: 'SABO Madrid Machinery', path: '/partners/sabo' },
        ]),
      ],
    },
  },
  '/partners/winsure': {
    title: 'Winsure Optical Sciences High-Speed LED Lights | Mechanic Labs',
    description:
      'On-board and off-board flicker-free 10,000 fps LED lights for crash labs and static airbag chambers from Winsure Optical Sciences.',
    canonicalPath: '/partners/winsure',
    ogImage: '/media/images/p5.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'WebPage',
          url: `${SITE_URL}/partners/winsure`,
          name: 'Winsure Optical Sciences Partner Lighting Systems',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Our Global Partners', path: '/partners' },
          { name: 'Winsure Optical Sciences', path: '/partners/winsure' },
        ]),
      ],
    },
  },
  '/resources': {
    title: 'Blogs, Partner Brochures & Technical Resources | Mechanic Labs',
    description:
      'Download 9 SABO and Winsure PDF brochures, review engineering notes on CAE vibration checks and PYROS airbag testing, and preview rig videos.',
    canonicalPath: '/resources',
    ogImage: '/media/images/p4.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'CollectionPage',
          url: `${SITE_URL}/resources`,
          name: 'Mechanic Labs Technical Resources & Brochures',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Blogs/Resources', path: '/resources' },
        ]),
      ],
    },
  },
  '/events': {
    title: 'Technical Workshops & Industry Events | Mechanic Labs',
    description:
      'Passive safety lab briefings, high-speed LED lighting trials and vibration fixture engineering clinics coordinated by Mechanic Labs in India.',
    canonicalPath: '/events',
    ogImage: '/media/images/slider-2.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'WebPage',
          url: `${SITE_URL}/events`,
          name: 'Mechanic Labs Events & Technical Clinics',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events' },
        ]),
      ],
    },
  },
  '/about-us': {
    title: 'About Mechanic Labs (MLabs) | ISO 9001:2015 Pune Engineering',
    description:
      'Over 10 years in passive safety testing, ISO 9001:2015 certified and MSME registered in Pune. Vision, mission, values and Moshi workshop location.',
    canonicalPath: '/about-us',
    ogImage: '/media/images/why_choose_us.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        LOCAL_BUSINESS_NODE,
        {
          '@type': 'AboutPage',
          url: `${SITE_URL}/about-us`,
          name: 'About Mechanic Labs',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about-us' },
        ]),
      ],
    },
  },
  '/careers': {
    title: 'Mechanical Engineering Internships in Pune | Mechanic Labs Careers',
    description:
      'Mechanic Labs is hiring Mechanical Engineering interns for a 6-month on-site internship in Pune working on automotive test rigs and fixtures.',
    canonicalPath: '/careers',
    ogImage: '/media/images/service-2.webp',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'WebPage',
          url: `${SITE_URL}/careers`,
          name: 'Careers & Mechanical Engineering Internship at Mechanic Labs',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ]),
      ],
    },
  },
  '/contact': {
    title: 'Contact Mechanic Labs Pune | Discuss Your Test Requirement',
    description:
      'Share your part CAD data and test standard with Mechanic Labs in Moshi, Pune. Call +91 95383 94613, WhatsApp or send an engineering enquiry.',
    canonicalPath: '/contact',
    ogImage: '/media/images/slider-1.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        LOCAL_BUSINESS_NODE,
        {
          '@type': 'ContactPage',
          url: `${SITE_URL}/contact`,
          name: 'Contact Mechanic Labs',
          isPartOf: { '@id': WEBSITE_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
    },
  },
};

export function getProductCategoryMeta(slug?: string): PageMetaConfig {
  const path = slug ? `/products/${slug}` : '/products';
  if (ROUTE_META[path]) {
    return ROUTE_META[path];
  }
  const cat = getProductCategoryBySlug(slug);
  if (!cat) {
    return ROUTE_META['/products'];
  }
  return {
    title: `${cat.title} | Mechanic Labs`,
    description: cat.summary,
    canonicalPath: `/products/${cat.slug}`,
    ogImage: cat.heroImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: cat.title, path: `/products/${cat.slug}` },
        ]),
      ],
    },
  };
}

export function getProjectMeta(slug?: string): PageMetaConfig {
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: 'Project Showcase | Mechanic Labs',
      description: 'Engineering test rig, fixture and automation showcase by Mechanic Labs.',
      canonicalPath: '/products',
      ogImage: '/media/images/slider-1.jpg',
    };
  }
  return {
    title: `${project.title} | Project Showcase | Mechanic Labs`,
    description: project.shortDescription,
    canonicalPath: `/projects/${project.slug}`,
    ogImage: project.image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        {
          '@type': 'Product',
          name: project.title,
          description: project.overview,
          image: `${SITE_URL}${project.image}`,
          brand: { '@type': 'Brand', name: 'Mechanic Labs' },
          manufacturer: { '@id': ORG_ID },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: project.categoryLabel, path: project.productRoute },
          { name: project.title, path: `/projects/${project.slug}` },
        ]),
      ],
    },
  };
}
