import type { PageMetaConfig } from '../hooks/usePageMeta';

export type ProductCategorySlug =
  | 'automated-test-rigs'
  | 'testing-fixtures'
  | 'passive-safety-lab'
  | 'special-purpose-machines';

export type PartnerSlug = 'sabo' | 'winsure';

export type ProjectSlug =
  | 'brick-stack-grapple-machine'
  | 'bundle-wrapping-machine'
  | 'durability-and-endurance-fixtures'
  | 'switch-testing-solutions'
  | 'crash-simulation-system'
  | 'static-airbag-deployment-pyros'
  | 'vibration-fixtures'
  | 'static-deployment-lab-fixtures';

export interface NavItem {
  label: string;
  to: string;
  description?: string;
  children?: readonly NavItem[];
}

export interface SiteContactInfo {
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  address: string;
  pinCodeHoldNote: string;
  hoursWeekday: string;
  hoursWeekend: string;
  mapEmbedUrl: string;
}

export interface HoldItem {
  id: string;
  title: string;
  detail: string;
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  certifications: readonly string[];
  logoPath: string;
  faviconPath: string;
  contact: SiteContactInfo;
  copyrightText: string;
  formActionUrl: string;
  socialLinks: {
    linkedin?: string;
    youtube?: string;
    instagram?: string;
    facebook?: string;
    holdNote: string;
  };
  holds: readonly HoldItem[];
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  legacyTitle: string;
  legacySubtitle: string;
}

export interface VideoShowcaseSlot {
  id: string;
  title: string;
  description: string;
  videoId: string | null;
  posterSrc: string;
  durationLabel?: string;
  holdNote: string;
}

export interface KeyNumberItem {
  id: string;
  metric: string;
  label: string;
  detail: string;
}

export interface HomeProductCard {
  slug: ProductCategorySlug;
  title: string;
  description: string;
  buttonLabel: string;
  to: string;
  image: string;
  imageAlt: string;
  imageAspectRatio?: string;
}

export interface HomeServiceCard {
  id: string;
  title: string;
  description: string;
  to: string;
  image?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface EngineeringCaseExample {
  id: string;
  categoryLabel: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  image: string;
  imageAlt: string;
  relatedProductTo: string;
  isSwapReadyPlaceholder: boolean;
  holdNote: string;
}

export interface ProjectShowcase {
  slug: ProjectSlug;
  title: string;
  shortDescription: string;
  categorySlug: ProductCategorySlug;
  categoryLabel: string;
  productRoute: string;
  image: string;
  imageAlt: string;
  overview: string;
  technicalScope: readonly string[];
  applications: readonly string[];
  brochurePdf?: string;
}

export interface DifferentiatorItem {
  id: string;
  title: string;
  description: string;
}

export interface HomePartnerSummary {
  slug: PartnerSlug;
  name: string;
  summary: string;
  logo: string;
  logoAlt: string;
  to: string;
}

export interface TestimonialItem {
  id: string;
  company: string;
  quote: string;
  featuredPdfQuote?: string;
  logo: string;
  logoAlt: string;
  segment: string;
}

export interface CustomerLogoItem {
  id: string;
  name: string;
  logo: string;
  logoAlt: string;
  holdNote: string;
}

export interface ResourceActionItem {
  id: string;
  label: string;
  description: string;
  kind: 'brochures' | 'profile' | 'videos';
  to?: string;
  pdfHref?: string;
  holdNote?: string;
}

export interface ContactFieldSpec {
  name: 'fname' | 'company' | 'email' | 'mobile_num' | 'message_txt' | 'attachment';
  label: string;
  placeholder: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'file';
  required: boolean;
}

export interface HomeData {
  hero: {
    headline: string;
    subheading: string;
    primaryCta: { label: string; to: string };
    secondaryCta: { label: string; to: string };
    slides: readonly HeroSlide[];
    videoPreview: VideoShowcaseSlot;
  };
  keyNumbers: readonly KeyNumberItem[];
  about: {
    heading: string;
    copy: string;
    cta: { label: string; to: string };
    pillars: readonly { title: string; description: string }[];
  };
  products: {
    heading: string;
    subheading: string;
    cards: readonly HomeProductCard[];
  };
  services: {
    heading: string;
    subheading: string;
    cards: readonly HomeServiceCard[];
  };
  whoWeServe: {
    heading: string;
    sectors: readonly { id: string; title: string; note: string }[];
  };
  standards: {
    heading: string;
    copy: string;
    regulations: readonly string[];
  };
  howWeWork: {
    heading: string;
    steps: readonly ProcessStep[];
  };
  projects: {
    heading: string;
    subheading: string;
    featuredCases: readonly EngineeringCaseExample[];
    showcaseProjects: readonly ProjectShowcase[];
    stripImages: readonly { src: string; alt: string }[];
  };
  whyMechanicLabs: {
    heading: string;
    intro: string;
    image: string;
    imageAlt: string;
    items: readonly DifferentiatorItem[];
  };
  globalPartners: {
    heading: string;
    subheading: string;
    partners: readonly HomePartnerSummary[];
  };
  customers: {
    heading: string;
    featuredQuotes: readonly TestimonialItem[];
    allTestimonials: readonly TestimonialItem[];
    logoStrip: readonly CustomerLogoItem[];
    logoStripHoldNote: string;
  };
  teamAndFacility: {
    heading: string;
    summary: string;
    highlights: readonly { title: string; detail: string }[];
    image: string;
    imageAlt: string;
    isSwapReadyPlaceholder: boolean;
    holdNote: string;
  };
  resources: {
    heading: string;
    subheading: string;
    actions: readonly ResourceActionItem[];
    videoSlots: readonly VideoShowcaseSlot[];
  };
  careers: {
    heading: string;
    copy: string;
    ctaLabel: string;
    to: string;
  };
  contact: {
    heading: string;
    copy: string;
    fields: readonly ContactFieldSpec[];
    submitLabel: string;
    whatsappLabel: string;
    callLabel: string;
  };
}

export interface ProductDetailItem {
  id: string;
  title: string;
  description: string;
  paragraphs?: readonly string[];
  image: string;
  imageAlt: string;
  imageAspectRatio?: string;
  featuresHeading?: string;
  features?: readonly string[];
  listHeading?: string;
  listItems?: readonly string[];
  brochurePdf?: string;
  brochureLabel?: string;
  projectSlug?: ProjectSlug;
}

export interface LedModelRow {
  model: string;
  power: string;
  luminousFlux: string;
  lightEffect: string;
  beamAngle: string;
  workingTemp: string;
  protectionGrade: string;
  dimensions: string;
  weight: string;
  brochurePdf: string;
  notes: string;
}

export interface ProductCategoryData {
  slug: ProductCategorySlug;
  title: string;
  summary: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  items: readonly ProductDetailItem[];
  ledLightsSection?: {
    title: string;
    intro: string;
    image: string;
    imageAlt: string;
    features: readonly string[];
    models: readonly LedModelRow[];
  };
}

export interface ServiceBlock {
  id: string;
  title: string;
  shortDescription: string;
  paragraphs: readonly string[];
  listHeading?: string;
  bullets?: readonly string[];
  image?: string;
  imageAlt?: string;
  note?: string;
}

export interface ServicesPageData {
  heading: string;
  intro: string;
  blocks: readonly ServiceBlock[];
  nablDetails: {
    standard: string;
    body: string;
    summary: string;
    readinessAreas: readonly string[];
    holdNote: string;
  };
}

export interface SaboCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  brochurePdf: string;
  brochureLabel: string;
}

export interface SaboCapabilitySubsection {
  title: string;
  items: readonly string[];
}

export interface SaboCapabilityGroup {
  id: string;
  title: string;
  items?: readonly string[];
  subsections?: readonly SaboCapabilitySubsection[];
}

export interface SaboPartnerData {
  slug: 'sabo';
  name: string;
  location: string;
  summary: string;
  logo: string;
  logoAlt: string;
  customersImage: string;
  customersImageAlt: string;
  cards: readonly SaboCardItem[];
  capabilityGroups: readonly SaboCapabilityGroup[];
}

export interface WinsureProductCard {
  id: string;
  model: string;
  category: string;
  image: string;
  imageAlt: string;
  brochurePdf: string;
  brochureLabel: string;
  specs: readonly { label: string; value: string }[];
}

export interface WinsurePartnerData {
  slug: 'winsure';
  name: string;
  summary: string;
  logo: string;
  logoAlt: string;
  customersImage: string;
  customersImageAlt: string;
  cards: readonly WinsureProductCard[];
  indiaContact: {
    label: string;
    email: string;
    phoneDisplay: string;
    whatsappHref: string;
    website: string;
    qrContactNote: string;
  };
}

export interface TrainingModule {
  id: string;
  title: string;
  audience: string;
  topics: readonly string[];
  relatedRoute: string;
}

export interface TrainWorkforceData {
  heading: string;
  intro: string;
  modules: readonly TrainingModule[];
  deliveryFormat: readonly string[];
  ctaLabel: string;
}

export interface ResourceGuide {
  id: string;
  title: string;
  category: string;
  summary: string;
  keyPoints: readonly string[];
  relatedRoute: string;
}

export interface BrochureDownloadItem {
  id: string;
  partner: string;
  title: string;
  pdfPath: string;
  fileSizeNote?: string;
}

export interface ResourcesPageData {
  heading: string;
  intro: string;
  companyProfileHoldNote: string;
  brochures: readonly BrochureDownloadItem[];
  guides: readonly ResourceGuide[];
  videos: readonly VideoShowcaseSlot[];
}

export interface EventTrackItem {
  id: string;
  title: string;
  focus: string;
  statusNote: string;
}

export interface EventsPageData {
  heading: string;
  intro: string;
  tracks: readonly EventTrackItem[];
  scheduleHoldNote: string;
  ctaLabel: string;
}

export interface AboutUsPageData {
  heading: string;
  paragraphs: readonly string[];
  vision: { title: string; copy: string };
  mission: { title: string; copy: string };
  values: { title: string; items: readonly string[] };
  teamAndFacility: {
    heading: string;
    summary: string;
    isSwapReadyPlaceholder: boolean;
    holdNote: string;
  };
  collaborationPrompt: string;
  mapTitle: string;
  mapEmbedUrl: string;
  address: string;
  pinCodeHoldNote: string;
}

export interface CareersPageData {
  heading: string;
  bannerCopy: string;
  roleTitle: string;
  duration: string;
  location: string;
  overview: string;
  learningAreas: readonly string[];
  eligibility: readonly string[];
  howToApply: string;
  applyEmail: string;
}

export interface ContactPageData {
  heading: string;
  subheading: string;
  quickContactHeading: string;
  quickContactCopy: string;
  fields: readonly ContactFieldSpec[];
  submitLabel: string;
  successMessage: string;
  whatsappLabel: string;
  callLabel: string;
  formActionUrl: string;
  transportHoldNote: string;
}

export type RouteMetaMap = Record<string, PageMetaConfig>;
