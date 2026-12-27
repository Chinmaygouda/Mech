import type { HomeData, ProjectShowcase, ProjectSlug, TestimonialItem } from '../types/site';

export const PROJECT_SHOWCASES: readonly ProjectShowcase[] = [
  {
    slug: 'brick-stack-grapple-machine',
    title: 'Brick Stack Grapple Machine',
    shortDescription:
      'Parallel Squeeze Grabber is a versatile material handling tool, which can be attached to forklift or crane for mass movement of bricks.',
    categorySlug: 'special-purpose-machines',
    categoryLabel: 'Special Purpose Machines',
    productRoute: '/products/special-purpose-machines',
    image: '/media/images/proj-1.webp',
    imageAlt: 'Brick stack parallel squeeze grapple machine attached to material handling unit',
    overview:
      "Mechanic Lab's parallel squeeze grabber attaches to a forklift or crane and operates synchronously for balanced mass movement of concrete, paver and hollow brick stacks.",
    technicalScope: [
      'Synchronous parallel clamping mechanism for balanced load movement',
      'Forklift or overhead crane mounting compatibility',
      'Handles palletized and non-palletized block stacks with minimal edge damage',
    ],
    applications: [
      'Aerated concrete blocks, regular concrete blocks and paver blocks',
      'Hollow blocks',
      'Palletized and non-palletized building materials',
    ],
  },
  {
    slug: 'bundle-wrapping-machine',
    title: 'Bundle Wrapping Machine',
    shortDescription:
      'Automatic Stretch film wrapping machine is mainly used for packaging of flat drip irrigation pipe bundles with HDPE stretch film.',
    categorySlug: 'special-purpose-machines',
    categoryLabel: 'Special Purpose Machines',
    productRoute: '/products/special-purpose-machines',
    image: '/media/images/proj-2.webp',
    imageAlt: 'Automated stretch-film bundle wrapping machine for pipe bundles',
    overview:
      'The automatic reel and bundle stretch-film wrapping machine automates HDPE film wrapping around flat drip irrigation pipe bundles, preventing roll telescoping and protecting coils from dust and moisture.',
    technicalScope: [
      'Automated orbital stretch-film wrapping around cylindrical and flat bundles',
      'Consistent film tension to prevent telescoping of coils and rolls',
      'Adaptable tooling for multiple bundle and coil sizes',
    ],
    applications: ['Drip pipe bundles', 'Cable coil wrapping', 'Luggage wrapping', 'Box wrapping'],
  },
  {
    slug: 'durability-and-endurance-fixtures',
    title: 'Durability and Endurance Fixtures',
    shortDescription:
      'Endurance and durability fixtures are crucial for automotive manufacturers to test components under real-world conditions.',
    categorySlug: 'automated-test-rigs',
    categoryLabel: 'Automated Test Rigs',
    productRoute: '/products/automated-test-rigs',
    image: '/media/images/a1.webp',
    imageAlt: 'Automated durability and endurance automotive test rig with pneumatic actuators',
    overview:
      'PLC-controlled automated endurance and durability fixtures execute customer-defined test cycles with controlled force and linear travel across automotive switches, brake levers and mechanical assemblies.',
    technicalScope: [
      'PLC-controlled cyclic operation with programmable cycle counts',
      'Controlled force application and linear displacement measurement',
      'Designed to operate across extreme temperature ranges when required',
    ],
    applications: [
      'Automotive switches and interior controls',
      'Brake levers and gear shifters',
      'Component endurance and lifecycle validation',
    ],
  },
  {
    slug: 'switch-testing-solutions',
    title: 'Switch Testing Solutions',
    shortDescription:
      'Switch testing is a critical part of validation process in the automotive industry.',
    categorySlug: 'automated-test-rigs',
    categoryLabel: 'Automated Test Rigs',
    productRoute: '/products/automated-test-rigs',
    image: '/media/images/a2.webp',
    imageAlt: 'Automotive switch testing rig solution with programmable actuators',
    overview:
      'Customized PLC-controlled switch validation rigs using servo or stepper drives and encoders to verify tactile actuation force, travel, angle and electrical continuity across vehicle switch types.',
    technicalScope: [
      'Servo or stepper motor actuation with precision encoder feedback',
      'Force, displacement, angle and torque measurement',
      'Configurable test profiles for laboratory qualification and production checks',
    ],
    applications: [
      'Push-button switches',
      'Toggle switches',
      'Rotary switches and multi-function stalks',
    ],
  },
  {
    slug: 'crash-simulation-system',
    title: 'Crash Simulation System',
    shortDescription:
      'This system provides a cost-effective solution for ensuring conformity in production, including homologation and development tests.',
    categorySlug: 'passive-safety-lab',
    categoryLabel: 'Passive Safety Lab',
    productRoute: '/products/passive-safety-lab',
    image: '/media/images/p2.webp',
    imageAlt: 'Crash simulation sled system mounted on precision guidance rails',
    overview:
      'Delivered in partnership with SABO Madrid Machinery, the rail-guided Crash Simulation System propels sled platforms up to 70 km/h and decelerates them via PU tubes or bending bars up to 60 g for conformity of production, homologation and R&D tests.',
    technicalScope: [
      'Bungee cord or electric drive propulsion on guidance rails or crash tracks from 20 m',
      'Payloads up to 1500 kg and impact speeds up to 70 km/h',
      'Deceleration profiles up to 60 g with integrated DAS, HSV cameras, lighting, seats and dummies',
    ],
    applications: [
      'Seat and seatbelt testing to ECE R16, R17, R44',
      'Airbag and restraint development',
      'Conformity of production (COP) sled testing',
    ],
    brochurePdf: '/media/pdf/sabo-crash-simulation-system.pdf',
  },
  {
    slug: 'static-airbag-deployment-pyros',
    title: 'Static Airbag Deployment (Pyros)',
    shortDescription:
      'Pyros is a comprehensive testing system designed for deploying airbags and firing squibs within a laboratory setting.',
    categorySlug: 'passive-safety-lab',
    categoryLabel: 'Passive Safety Lab',
    productRoute: '/products/passive-safety-lab',
    image: '/media/images/p4.webp',
    imageAlt: 'Static airbag deployment PYROS laboratory fixture and squib firing enclosure',
    overview:
      'SABO PYROS ADTS integrates squib firing, high-speed sensor acquisition, camera synchronization and automated reporting into one interlocked laboratory airbag deployment system.',
    technicalScope: [
      '2 or 4 squib firing channels at 6 A per channel with 100 ns timing resolution',
      '20 kHz 16-bit data acquisition for pressure sensors and load cells',
      'High-speed camera integration (IDT, Phantom, Photron), automatic AVI creation and safety interlocks',
    ],
    applications: [
      'Driver, passenger and side airbag deployment testing',
      'Pyrotechnic devices and electric igniter qualification',
      'Climatic chamber synchronized deployment tests',
    ],
    brochurePdf: '/media/pdf/sabo-pyros-adts.pdf',
  },
  {
    slug: 'vibration-fixtures',
    title: 'Vibration Fixtures',
    shortDescription:
      'Vibration fixtures simulate the Sine shock and random vibration profiles that automotive components may experience during normal use, allowing for accurate testing and evaluation of their performance.',
    categorySlug: 'testing-fixtures',
    categoryLabel: 'Testing Fixtures',
    productRoute: '/products/testing-fixtures',
    image: '/media/images/t1.webp',
    imageAlt: 'Custom aluminum and steel vibration test fixture mounted on shaker table',
    overview:
      'Engineered in steel, aluminum or hollow sections from component CAD data, Mechanic Labs vibration fixtures undergo CAE resonance verification against the target shaker test frequency band.',
    technicalScope: [
      'Material selection across steel, aluminum and hollow sections based on mass and stiffness targets',
      'CAE resonance check against required Sine, shock and random vibration frequency profiles',
      'Multi-axis mounting compatibility for electrodynamic and hydraulic shakers',
    ],
    applications: [
      'Automotive electrical and electronic module vibration testing',
      'Powertrain and chassis bracket durability checks',
      'Sine shock and random vibration shaker qualification',
    ],
  },
  {
    slug: 'static-deployment-lab-fixtures',
    title: 'Static Deployment Lab Fixtures',
    shortDescription:
      'We offer static airbag deployment lab accessories such as checker board, temperature suites, Tripods, laser markers, IR thermometers and more.',
    categorySlug: 'testing-fixtures',
    categoryLabel: 'Testing Fixtures',
    productRoute: '/products/testing-fixtures',
    image: '/media/images/t3-1.webp',
    imageAlt:
      'Static airbag deployment lab fixture accessories including checkerboard and laser alignment',
    overview:
      'Custom static deployment buck and component fixtures engineered from customer CAD data to simulate vehicle mounting geometry alongside lab accessories for high-speed photogrammetry and thermal verification.',
    technicalScope: [
      'Component-level bucks designed directly to customer vehicle CAD geometry',
      'Supports driver, passenger, side, curtain and knee airbag modules',
      'Complete lab accessories: checkerboards, temperature suites, tripods, laser markers and IR thermometers',
    ],
    applications: [
      'Component-level airbag deployment validation',
      'High-speed video calibration and target tracking',
      'Hot and cold soak airbag deployment setups',
    ],
  },
];

export function getProjectBySlug(slug?: string): ProjectShowcase | undefined {
  return PROJECT_SHOWCASES.find((p) => p.slug === (slug as ProjectSlug));
}

export const ALL_TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: 'autoliv',
    company: 'Autoliv',
    quote:
      'Sabo crash simulation system is one of the best product we experienced in terms of PU sled system, the technical features and ease of operation is commendable.',
    featuredPdfQuote:
      'Sabo crash simulation system is one of the best product we experienced in terms of PU sled system.',
    logo: '/media/images/Autoliv.png',
    logoAlt: 'Autoliv passive safety automotive supplier logo',
    segment: 'Passive Safety Tier 1',
  },
  {
    id: 'sgs',
    company: 'SGS',
    quote:
      'We would like to thank and appreciate Mechanic labs for quality and timely delivery of fixtures and automated test rigs , The timely delivery with quality and the process of receiving order to delivering is properly organised to deliver the committed one.',
    featuredPdfQuote:
      'We would like to thank and appreciate Mechanic Labs for quality and timely delivery of fixtures and automated test rigs.',
    logo: '/media/images/SGS_logo.png',
    logoAlt: 'SGS testing and inspection company logo',
    segment: 'Testing & Certification Lab',
  },
  {
    id: 'zf-rane',
    company: 'ZF Rane',
    quote:
      'Mlabs has supported us by collaborating with global testing solutions provider to understand and fulfill our company testing needs.The offerings and product portfolio with Mlabs is primarily focused on passive safety testing labs.',
    featuredPdfQuote:
      'Mlabs has supported us by collaborating with global testing solutions provider to understand and fulfill our company testing needs.',
    logo: '/media/images/zfrane.png',
    logoAlt: 'ZF Rane automotive supplier logo',
    segment: 'Automotive Safety Systems',
  },
  {
    id: 'cikautxo',
    company: 'Cikautxo',
    quote:
      'MLabs has exceeded our expectations with their excellent service and quality workmanship. They are truly dedicated to ensuring that our lab equipment is functioning at its best, and their maintenance services have saved us time and money by preventing costly breakdowns and repairs. Their tool manufacturing services have also been outstanding, providing us with high-quality tools that have significantly improved our efficiency and productivity.',
    logo: '/media/images/Cikautxo_logo.webp',
    logoAlt: 'Cikautxo automotive group logo',
    segment: 'Automotive Rubber & Fluid Components',
  },
  {
    id: 'garc',
    company: 'GARC',
    quote:
      'Mechanic labs has demonstrated a very well understanding of passive safety lab equipments, we are associated with them for some equipments service support and the team is knowledgeable and commited to timelines.',
    logo: '/media/images/Global_Auto_logo.webp',
    logoAlt: 'Global Automotive Research Centre GARC logo',
    segment: 'Automotive Testing Centre',
  },
  {
    id: 'amphenol',
    company: 'Amphenol',
    quote:
      'I am pleased to share my review of the company that provides CAD design services for high voltage equipment enclosures. I have recently used their services and I must say that I am highly impressed with their professionalism, expertise, and attention to detail.',
    logo: '/media/images/Amphenol_Logo.png',
    logoAlt: 'Amphenol high-voltage interconnect manufacturer logo',
    segment: 'High-Voltage Interconnects',
  },
  {
    id: 'parekh-manufacturing',
    company: 'Parekh Manufacturing Industries.',
    quote:
      'Mechaniclabs came out to help us with our seggregation problem at CUBOLITE blocks,once they were associated our problems at different stages were solved and are being solved.the approach with which team works is appreciable and it is so convenient.Even post sales the service that they provide is what makes us remain associated with them till date.',
    logo: '/media/images/test-1.webp',
    logoAlt: 'Parekh Manufacturing Industries logo',
    segment: 'Industrial Building Materials',
  },
  {
    id: 'anjaniputra-pipe',
    company: 'Anjaniputra Pipe Industries',
    quote:
      'The first thing we would like to say is that we are impressed and satisfied. The cooperation while buying and technical guidance given to us according to our product really helped us in selecting the right kind of machine and cost savings as well.',
    logo: '/media/images/test-2.webp',
    logoAlt: 'Anjaniputra Pipe Industries logo',
    segment: 'Irrigation & Pipe Manufacturing',
  },
  {
    id: 'guru-krupa',
    company: 'Guru Krupa Products',
    quote:
      'We recently purchased few food processing and handling equipments from mechaniclabs and the products are found to be up to the mark in functioning and easy operation. one thing that keeps us in touch with mechanic labs always is the flexiblity to interact and technical solutions given to us in any kind of situation.',
    logo: '/media/images/test-3.webp',
    logoAlt: 'Guru Krupa Products logo',
    segment: 'Processing & Handling Systems',
  },
];

export const HOME_DATA: HomeData = {
  // Section 1: Top Banner
  hero: {
    headline: 'Automotive Test Rigs, Fixtures and Passive Safety Lab Solutions',
    subheading: 'Designed and built in Pune for OEMs, Tier 1 suppliers and test centres.',
    primaryCta: { label: 'Discuss your test requirement', to: '/contact' },
    secondaryCta: { label: 'Explore products', to: '/products' },
    slides: [
      {
        id: 'slide-1',
        image: '/media/images/slider-1.jpg',
        alt: 'Mechanic Labs automotive testing laboratory engineering workstation',
        legacyTitle: 'Committed To Excellence',
        legacySubtitle:
          'Dedicated to achieve the highest standards in everything we do, with an unwavering commitment to excellence',
      },
      {
        id: 'slide-2',
        image: '/media/images/slider-2.jpg',
        alt: 'Precision mechanical testing setup engineered by Mechanic Labs',
        legacyTitle: 'Taste the Difference',
        legacySubtitle:
          'Being with us, you can taste the difference and effectiveness of our track for your projects. Your projects are handled by an experienced and knowledgeable team of engineers.',
      },
    ],
    videoPreview: {
      id: 'hero-overview',
      title: 'Mechanic Labs Pune Facility & Test Rig Overview',
      description:
        'Overview of our Pune test rig build process, fixture validation workflow and customer commissioning support.',
      videoId: null,
      posterSrc: '/media/images/slider-1.jpg',
      holdNote: 'On hold: awaiting final YouTube demonstration link from client.',
    },
  },

  // Section 2: Key Numbers
  keyNumbers: [
    {
      id: 'years',
      metric: '10+',
      label: 'Years in passive safety',
      detail: 'Practical domain knowledge across airbag, seat and crash lab setups.',
    },
    {
      id: 'projects',
      metric: '100+',
      label: 'Automotive test projects delivered',
      detail: 'Custom test rigs, vibration fixtures and lab integrations shipped across India.',
    },
    {
      id: 'iso',
      metric: 'ISO 9001:2015',
      label: 'Quality management certified',
      detail: 'Documented engineering quality management across design and assembly.',
    },
    {
      id: 'msme',
      metric: 'MSME',
      label: 'Registered Indian manufacturer',
      detail: 'Registered with MSME Govt. of India for scientific research and SPM manufacturing.',
    },
  ],

  // Section 3: About
  about: {
    heading: 'Engineering that understands testing',
    copy: "Mechanic Labs (MLabs) designs and manufactures automotive testing products and fixtures in Pune. With over 10 years in passive safety, we understand testing requirements from the user's point of view. We work with global partners to bring current technology to the Indian market.",
    cta: { label: 'Know more about us', to: '/about-us' },
    pillars: [
      {
        title: 'Design',
        description:
          'All design and development work is supervised by mechanical engineers directly from customer component CAD data.',
      },
      {
        title: 'Manufacturing',
        description:
          'Dedicated build framework for automated test rigs, shaker fixtures and custom special purpose machinery.',
      },
      {
        title: 'Automation',
        description:
          'PLC, servo, encoder and data acquisition controls matched to repeatability and component test standards.',
      },
    ],
  },

  // Section 4: Products (4 exact PDF cards)
  products: {
    heading: 'Products',
    subheading: 'Custom test equipment built around your component geometry and test standard.',
    cards: [
      {
        slug: 'automated-test-rigs',
        title: 'Automated Test Rigs',
        description:
          'Durability, switch and touchscreen testing with precise control of force and movement.',
        buttonLabel: 'View test rigs',
        to: '/products/automated-test-rigs',
        image: '/media/images/a1.webp',
        imageAlt: 'Automated durability and endurance automotive test rig with pneumatic actuators',
        imageAspectRatio: '676/1200',
      },
      {
        slug: 'testing-fixtures',
        title: 'Testing Fixtures',
        description:
          'Vibration, static airbag deployment, and part holding and checking fixtures.',
        buttonLabel: 'View fixtures',
        to: '/products/testing-fixtures',
        image: '/media/images/t1.webp',
        imageAlt: 'Custom aluminum and steel vibration test fixture mounted on shaker table',
        imageAspectRatio: '16/9',
      },
      {
        slug: 'passive-safety-lab',
        title: 'Passive Safety Lab',
        description:
          'Crash facilities, sled systems, launchers, airbag deployment systems and high-speed lighting.',
        buttonLabel: 'View lab solutions',
        to: '/products/passive-safety-lab',
        image: '/media/images/p2.webp',
        imageAlt: 'Crash simulation sled system mounted on precision guidance rails',
        imageAspectRatio: '4/3',
      },
      {
        slug: 'special-purpose-machines',
        title: 'Special Purpose Machines',
        description: 'Custom machines for industrial automation, material handling and packaging.',
        buttonLabel: 'View machines',
        to: '/products/special-purpose-machines',
        image: '/media/images/s1.webp',
        imageAlt: 'Parallel squeeze grabber machine lifting concrete brick stacks',
        imageAspectRatio: '4/3',
      },
    ],
  },

  // Section 5: Services (4 exact PDF cards)
  services: {
    heading: 'Services',
    subheading: 'Engineering support from initial 3D CAD drawings to lab setup and preventive maintenance.',
    cards: [
      {
        id: 'cad-design',
        title: 'CAD Design and Drafting',
        description:
          'Concept and machine design, 2D to 3D conversion and manufacturing drawings.',
        to: '/services#cad-design',
        image: '/media/images/service-1.webp',
      },
      {
        id: 'installation-commissioning',
        title: 'Installation and Commissioning',
        description: 'Setting up component testing labs and test equipment.',
        to: '/services#installation-commissioning',
        image: '/media/images/service-2.webp',
      },
      {
        id: 'annual-maintenance',
        title: 'Annual Maintenance',
        description: 'Preventive and predictive maintenance for automated machinery.',
        to: '/services#annual-maintenance',
        image: '/media/images/service_image_new.webp',
      },
      {
        id: 'technical-consultation',
        title: 'Technical Consultation',
        description: 'Guidance on NABL accreditation to ISO 17025 for test labs.',
        to: '/services#technical-consultation',
        image: '/media/images/service-3.webp',
      },
    ],
  },

  // Section 6: Who we serve
  whoWeServe: {
    heading: 'Who we serve',
    sectors: [
      {
        id: 'oems',
        title: 'Automotive OEMs',
        note: 'Full vehicle and component validation setups, durability rigs and crash lab integrations.',
      },
      {
        id: 'tier1',
        title: 'Tier 1 and component suppliers',
        note: 'Switch, airbag, seating, restraint and interior component test fixtures.',
      },
      {
        id: 'test-centres',
        title: 'Test centres and laboratories',
        note: 'Turnkey sleds, Pyros deployment hardware, high-speed lighting and ISO 17025 lab guidance.',
      },
      {
        id: 'aerospace-defence',
        title: 'Aerospace and defence',
        note: 'High-speed flicker-free lighting, shock fixtures and specialized test systems.',
      },
      {
        id: 'industrial',
        title: 'Industrial manufacturers',
        note: 'Material handling attachments, stretch wrapping automation and custom assembly SPMs.',
      },
    ],
  },

  // Section 7: Standards
  standards: {
    heading: 'Built around global test regulations',
    copy: 'Crash test facilities from our partner SABO are designed for testing to regulations such as UN ECE, FMVSS, GB, AIS, KMVSS, ADR, NCAP and RCAR.',
    regulations: ['UN ECE', 'FMVSS', 'GB', 'AIS', 'KMVSS', 'ADR', 'NCAP', 'RCAR'],
  },

  // Section 8: How we work
  howWeWork: {
    heading: 'How we work',
    steps: [
      {
        step: 1,
        title: 'Requirement',
        description: 'you share part data, mating parts and the test standard.',
      },
      {
        step: 2,
        title: 'Design',
        description: 'we choose materials and structure and design around your component.',
      },
      {
        step: 3,
        title: 'Validation',
        description: 'vibration fixtures get a CAE resonance check against your test frequency.',
      },
      {
        step: 4,
        title: 'Manufacture',
        description: 'we build to the approved design.',
      },
      {
        step: 5,
        title: 'Installation',
        description: 'we install and commission.',
      },
      {
        step: 6,
        title: 'Support',
        description: 'we provide maintenance and service.',
      },
    ],
  },

  // Section 9: Projects ("Our work")
  projects: {
    heading: 'Our work',
    subheading:
      'Selected engineering builds across automated test rigs, vibration fixtures and passive safety lab integrations from Pune.',
    featuredCases: [
      {
        id: 'case-1-test-rig',
        categoryLabel: 'Project 1: Automated Test Rig',
        title: 'PLC-Controlled Switch & Endurance Test Rig',
        problem:
          'Component supplier needed repeatable multi-axis force and travel actuation for switch lifecycle validation across temperature ranges.',
        solution:
          'Designed and built a PLC-driven rig using servo actuation, encoder feedback and load sensing tailored to the component CAD envelope.',
        result:
          'Consistent automated test cycles with captured force-displacement data per cycle across extended endurance runs.',
        image: '/media/images/a2.webp',
        imageAlt: 'Automotive switch testing rig solution with programmable actuators',
        relatedProductTo: '/products/automated-test-rigs',
        isSwapReadyPlaceholder: true,
        holdNote:
          'Swap-ready engineering case example per rebuild specification; replace with client-cleared customer project figures.',
      },
      {
        id: 'case-2-fixture',
        categoryLabel: 'Project 2: Vibration & Airbag Fixture',
        title: 'CAE-Verified Shaker Vibration & Static Deployment Fixture',
        problem:
          'Test laboratory required rigid component mounting without fixture structural resonance inside the target Sine and random vibration frequency band.',
        solution:
          'Engineered an aluminum/steel fixture directly from customer CAD data and ran CAE resonance checks prior to machining.',
        result:
          'Clean fixture transmissibility across required test axes with repeatable, faster test-cell changeover.',
        image: '/media/images/t1.webp',
        imageAlt: 'Custom aluminum and steel vibration test fixture mounted on shaker table',
        relatedProductTo: '/products/testing-fixtures',
        isSwapReadyPlaceholder: true,
        holdNote:
          'Swap-ready engineering case example per rebuild specification; replace with client-cleared customer project figures.',
      },
      {
        id: 'case-3-passive-safety',
        categoryLabel: 'Project 3: Passive Safety Lab & Service',
        title: 'Passive Safety Sled, Pyros & High-Speed Lighting Integration',
        problem:
          'Test facility needed synchronized squib firing, high-speed camera capture and 10,000 fps illumination for airbag and restraint validation.',
        solution:
          'Integrated SABO Pyros / sled control subsystems with Winsure flicker-free high-speed LED arrays and preventive AMC service support.',
        result:
          'Synchronized sensor, ignition and video capture workflow backed by scheduled maintenance coverage.',
        image: '/media/images/p4.webp',
        imageAlt: 'Static airbag deployment PYROS laboratory fixture and squib firing enclosure',
        relatedProductTo: '/products/passive-safety-lab',
        isSwapReadyPlaceholder: true,
        holdNote:
          'Swap-ready engineering case example per rebuild specification; replace with client-cleared customer project figures.',
      },
    ],
    showcaseProjects: PROJECT_SHOWCASES,
    stripImages: [
      { src: '/media/images/image_sliders/img_1.webp', alt: 'Mechanic Labs test rig assembly view 1' },
      { src: '/media/images/image_sliders/img_4.webp', alt: 'Mechanic Labs custom testing equipment view 2' },
      { src: '/media/images/image_sliders/img_5.webp', alt: 'Mechanic Labs testing fixture detail view 3' },
      { src: '/media/images/image_sliders/img_6.webp', alt: 'Mechanic Labs machined fixture assembly view 4' },
      { src: '/media/images/image_sliders/img_7.webp', alt: 'Mechanic Labs lab hardware build view 5' },
      { src: '/media/images/image_sliders/img_8.webp', alt: 'Mechanic Labs automated validation rig view 6' },
      { src: '/media/images/image_sliders/img_9.webp', alt: 'Mechanic Labs pneumatic fixture system view 7' },
      { src: '/media/images/image_sliders/img_10.webp', alt: 'Mechanic Labs passive safety lab setup view 8' },
      { src: '/media/images/image_sliders/img_11.webp', alt: 'Mechanic Labs precision tooling assembly view 9' },
      { src: '/media/images/image_sliders/img_12.webp', alt: 'Mechanic Labs crash lab hardware view 10' },
      { src: '/media/images/image_sliders/img_13.webp', alt: 'Mechanic Labs component check setup view 11' },
      { src: '/media/images/image_sliders/img_14.webp', alt: 'Mechanic Labs mechanical test fixture view 12' },
      { src: '/media/images/image_sliders/img_15.webp', alt: 'Mechanic Labs endurance rig installation view 13' },
      { src: '/media/images/image_sliders/img_16.webp', alt: 'Mechanic Labs test rig control cabinet view 14' },
      { src: '/media/images/image_sliders/img_17.webp', alt: 'Mechanic Labs workshop built fixture view 15' },
    ],
  },

  // Section 10: Why Mechanic Labs (5 exact PDF differentiators)
  whyMechanicLabs: {
    heading: 'Why Mechanic Labs',
    intro:
      'Built for Indian and global automotive testing teams that need direct engineering accountability from CAD model to commissioned lab floor.',
    image: '/media/images/why_choose_us.webp',
    imageAlt: 'Mechanic Labs automotive testing engineering capability graphic',
    items: [
      {
        id: 'built-for-your-part',
        title: 'Built for your part',
        description: 'custom rigs and fixtures from your CAD data',
      },
      {
        id: 'domain-experience',
        title: 'Domain experience',
        description: 'over 10 years in passive safety',
      },
      {
        id: 'global-tech-local-support',
        title: 'Global technology, local support',
        description: 'partners SABO and Winsure',
      },
      {
        id: 'full-lifecycle',
        title: 'Full lifecycle',
        description: 'design, manufacture, installation and maintenance',
      },
      {
        id: 'value',
        title: 'Value',
        description: 'attention to cost, quality and sustainability',
      },
    ],
  },

  // Section 11: Global Partners
  globalPartners: {
    heading: 'Global partners',
    subheading: 'Direct access in India to specialist European and Asian passive safety test systems.',
    partners: [
      {
        slug: 'sabo',
        name: 'SABO Madrid Machinery',
        summary: 'passive safety systems and turnkey test facilities.',
        logo: '/media/images/Sabo_Logo.webp',
        logoAlt: 'SABO Madrid Machinery logo',
        to: '/partners/sabo',
      },
      {
        slug: 'winsure',
        name: 'Winsure Optical Sciences',
        summary: 'on-board and off-board high-speed lighting.',
        logo: '/media/images/Winsure_Logo.webp',
        logoAlt: 'Winsure Optical Sciences logo',
        to: '/partners/winsure',
      },
    ],
  },

  // Section 12: Customers
  customers: {
    heading: 'What our customers say',
    featuredQuotes: ALL_TESTIMONIALS.slice(0, 3),
    allTestimonials: ALL_TESTIMONIALS,
    logoStrip: [
      {
        id: 'autoliv',
        name: 'Autoliv',
        logo: '/media/images/Autoliv.png',
        logoAlt: 'Autoliv passive safety automotive supplier logo',
        holdNote: 'Written customer logo display approval pending client confirmation.',
      },
      {
        id: 'zf-rane',
        name: 'ZF Rane',
        logo: '/media/images/zfrane.png',
        logoAlt: 'ZF Rane automotive supplier logo',
        holdNote: 'Written customer logo display approval pending client confirmation.',
      },
      {
        id: 'sgs',
        name: 'SGS',
        logo: '/media/images/SGS_logo.png',
        logoAlt: 'SGS testing and inspection company logo',
        holdNote: 'Written customer logo display approval pending client confirmation.',
      },
      {
        id: 'garc',
        name: 'GARC',
        logo: '/media/images/Global_Auto_logo.webp',
        logoAlt: 'Global Automotive Research Centre GARC logo',
        holdNote: 'Written customer logo display approval pending client confirmation.',
      },
      {
        id: 'cikautxo',
        name: 'Cikautxo',
        logo: '/media/images/Cikautxo_logo.webp',
        logoAlt: 'Cikautxo automotive group logo',
        holdNote: 'Written customer logo display approval pending client confirmation.',
      },
      {
        id: 'amphenol',
        name: 'Amphenol',
        logo: '/media/images/Amphenol_Logo.png',
        logoAlt: 'Amphenol high-voltage interconnect manufacturer logo',
        holdNote: 'Written customer logo display approval pending client confirmation.',
      },
    ],
    logoStripHoldNote:
      'On hold: confirm written logo display clearances for Autoliv, ZF Rane, SGS, GARC, Cikautxo and Amphenol prior to production cutover.',
  },

  // Section 13: Team and Facility
  teamAndFacility: {
    heading: 'The people and workshop behind your test setup',
    summary:
      'Our Pune engineering and build team combines mechanical CAD designers, CAE vibration analysts, PLC/controls engineers and assembly technicians who take each test rig from customer CAD data through workshop fabrication and on-site commissioning.',
    highlights: [
      {
        title: 'Design & CAE Engineering Desk',
        detail: '3D CAD modeling, 2D fabrication drafting and shaker fixture resonance checks.',
      },
      {
        title: 'Pune Workshop & Controls Assembly',
        detail: 'Fixture fabrication, pneumatic/servo rig wiring, PLC programming and bench checks.',
      },
      {
        title: 'Field Commissioning & AMC Support',
        detail: 'On-site installation across Indian OEM plants, Tier 1 facilities and test labs.',
      },
    ],
    image: '/media/images/service-2.webp',
    imageAlt: 'Automotive testing engineering support and laboratory equipment setup',
    isSwapReadyPlaceholder: true,
    holdNote:
      'Hold note: swap-ready overview and placeholder workshop image pending dedicated Pune team and workshop photography shoot.',
  },

  // Section 14: Resources
  resources: {
    heading: 'Resources',
    subheading: 'Product datasheets, partner brochures and equipment demonstration previews.',
    actions: [
      {
        id: 'company-profile',
        label: 'Download company profile',
        description:
          'Request the latest Mechanic Labs engineering capability profile directly from our Pune team.',
        kind: 'profile',
        to: '/contact?topic=company-profile',
        holdNote: 'Company profile PDF upload pending final client sign-off; links to request form.',
      },
      {
        id: 'product-brochures',
        label: 'Product brochures',
        description:
          'Browse all 9 downloadable SABO Madrid Machinery and Winsure Optical Sciences technical brochures.',
        kind: 'brochures',
        to: '/resources#brochures',
      },
      {
        id: 'watch-videos',
        label: 'Watch our videos',
        description:
          'Preview equipment demonstrations for automated test rigs, sled systems and PYROS deployment.',
        kind: 'videos',
        to: '/resources#videos',
      },
    ],
    videoSlots: [
      {
        id: 'vid-rigs',
        title: 'Automated Test Rig & Switch Validation Overview',
        description:
          'Demonstration preview covering PLC-driven durability, switch actuation and force-travel validation rigs.',
        videoId: null,
        posterSrc: '/media/images/a2.webp',
        holdNote: 'Pending final YouTube URL from client.',
      },
      {
        id: 'vid-passive-safety',
        title: 'Crash Simulation Sled & PYROS Airbag Deployment',
        description:
          'Demonstration preview covering SABO crash sled simulation and synchronized PYROS airbag deployment.',
        videoId: null,
        posterSrc: '/media/images/p4.webp',
        holdNote: 'Pending final YouTube URL from client.',
      },
    ],
  },

  // Section 15: Careers
  careers: {
    heading: 'Careers',
    copy: 'We are hiring Mechanical Engineering interns for a 6-month internship in Pune.',
    ctaLabel: 'Apply now',
    to: '/careers',
  },

  // Section 16: Contact
  contact: {
    heading: 'Have a component to test?',
    copy: 'Send us your part details and test standard. We will come back with a fixture or rig approach.',
    fields: [
      {
        name: 'fname',
        label: 'Name',
        placeholder: 'Your full name',
        type: 'text',
        required: true,
      },
      {
        name: 'company',
        label: 'Company',
        placeholder: 'Company or test laboratory name',
        type: 'text',
        required: false,
      },
      {
        name: 'email',
        label: 'Email',
        placeholder: 'name@company.com',
        type: 'email',
        required: true,
      },
      {
        name: 'mobile_num',
        label: 'Phone',
        placeholder: '+91 98XXXXXXXX',
        type: 'tel',
        required: true,
      },
      {
        name: 'message_txt',
        label: 'Requirement',
        placeholder: 'Component type, test standard, load/frequency range or target timeline',
        type: 'textarea',
        required: true,
      },
      {
        name: 'attachment',
        label: 'Attach file',
        placeholder: 'STEP/IGES drawing, PDF spec or test brief',
        type: 'file',
        required: false,
      },
    ],
    submitLabel: 'Send enquiry',
    whatsappLabel: 'WhatsApp us',
    callLabel: 'Call +91 95383 94613',
  },
};
