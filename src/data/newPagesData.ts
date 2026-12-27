import type {
  AboutUsPageData,
  CareersPageData,
  ContactPageData,
  EventsPageData,
  ResourcesPageData,
  TrainWorkforceData,
} from '../types/site';
import { HOME_DATA } from './homeData';
import { SITE_CONFIG } from './siteConfig';

export const TRAIN_WORKFORCE_DATA: TrainWorkforceData = {
  heading: 'Train your Workforce',
  intro:
    'Hands-on engineering training in Pune and at customer test facilities, focused on automated test rig operation, fixture design checks, passive safety lab workflows and ISO 17025 lab readiness.',
  modules: [
    {
      id: 'test-rig-plc-ops',
      title: 'Automated Test Rig & PLC Controls Operation',
      audience: 'Validation engineers, lab technicians and maintenance staff',
      topics: [
        'Configuring cycle counts, force limits and linear travel profiles on PLC-controlled endurance rigs',
        'Servo, stepper and encoder calibration basics for switch and touchscreen testing',
        'Preventive inspection of pneumatic, mechanical and safety interlock hardware',
      ],
      relatedRoute: '/products/automated-test-rigs',
    },
    {
      id: 'fixture-design-cae',
      title: 'Vibration & Airbag Deployment Fixture Fundamentals',
      audience: 'Mechanical design and NVH / passive safety lab engineers',
      topics: [
        'Translating component CAD data and mating interfaces into rigid test fixtures',
        'Material selection across steel, aluminum and hollow sections for shaker mounting',
        'Interpreting CAE resonance check results against Sine, shock and random test frequency targets',
      ],
      relatedRoute: '/products/testing-fixtures',
    },
    {
      id: 'passive-safety-systems',
      title: 'Passive Safety Lab Systems (Sled, PYROS & High-Speed Lighting)',
      audience: 'Crash, sled and airbag deployment laboratory teams',
      topics: [
        'Rail-guided crash simulation sled setup with PU tube and bending bar stopping barriers',
        'PYROS static airbag deployment workflow: 4-wire squib checks, 20 kHz DAQ and camera sync',
        'High-speed 10,000 fps lighting placement using Winsure on-board and chamber LED arrays',
      ],
      relatedRoute: '/products/passive-safety-lab',
    },
    {
      id: 'nabl-iso-17025',
      title: 'NABL ISO/IEC 17025 Lab Readiness & Preventive AMC Practice',
      audience: 'Quality managers and automotive component laboratory leads',
      topics: [
        'Equipment qualification, calibration traceability and test repeatability checks',
        'Preventive and predictive maintenance schedules for shakers, chambers and test rigs',
        'Documentation alignment for NABL ISO 17025 laboratory audits',
      ],
      relatedRoute: '/services',
    },
  ],
  deliveryFormat: [
    'On-site sessions during commissioning at customer laboratories across India',
    'Structured workshop sessions coordinated with Mechanic Labs engineers in Pune',
    'Partner-backed technical sessions covering SABO Madrid Machinery and Winsure systems',
  ],
  ctaLabel: 'Request a training agenda',
};

export const RESOURCES_DATA: ResourcesPageData = {
  heading: 'Blogs & Resources',
  intro:
    'Technical brochures from our global partners, engineering application guides and demonstration previews for automotive test teams.',
  companyProfileHoldNote:
    'Company profile PDF upload is on hold pending final client sign-off. Use the contact page to request our current capability deck.',
  brochures: [
    {
      id: 'sabo-crash-test-facilities',
      partner: 'SABO Madrid Machinery',
      title: 'Full Crash Test Laboratories Brochure',
      pdfPath: '/media/pdf/sabo-crash-test-facilities.pdf',
      fileSizeNote: '637 KB PDF',
    },
    {
      id: 'sabo-crash-simulation-system',
      partner: 'SABO Madrid Machinery',
      title: 'Crash Simulation System (Sled) Brochure',
      pdfPath: '/media/pdf/sabo-crash-simulation-system.pdf',
      fileSizeNote: '802 KB PDF',
    },
    {
      id: 'sabo-electric-launcher',
      partner: 'SABO Madrid Machinery',
      title: 'SABO Universal Electric Launcher Brochure',
      pdfPath: '/media/pdf/sabo-electric-launcher.pdf',
      fileSizeNote: '683 KB PDF',
    },
    {
      id: 'sabo-pyros-adts',
      partner: 'SABO Madrid Machinery',
      title: 'PYROS Airbag Deployment Test System (ADTS) Brochure',
      pdfPath: '/media/pdf/sabo-pyros-adts.pdf',
      fileSizeNote: '602 KB PDF',
    },
    {
      id: 'winsure-ws-200w-iii',
      partner: 'Winsure Optical Sciences',
      title: 'WS-200W-III LED Light for Static Airbag Deployment',
      pdfPath: '/media/pdf/winsure-ws-200w-iii.pdf',
      fileSizeNote: '2.7 MB PDF',
    },
    {
      id: 'winsure-ws-240w',
      partner: 'Winsure Optical Sciences',
      title: 'WS-240W High-Temperature LED Lights Brochure',
      pdfPath: '/media/pdf/winsure-ws-240w.pdf',
      fileSizeNote: '2.0 MB PDF',
    },
    {
      id: 'winsure-ws-500w',
      partner: 'Winsure Optical Sciences',
      title: 'WS-500 & WS-SE-500W High-Temperature LED Lights Brochure',
      pdfPath: '/media/pdf/winsure-ws-500w.pdf',
      fileSizeNote: '3.8 MB PDF',
    },
    {
      id: 'winsure-ws-1000w-3000w',
      partner: 'Winsure Optical Sciences',
      title: 'WS-1000W & WS-3000W High-Speed LED Lights Brochure',
      pdfPath: '/media/pdf/winsure-ws-1000w-3000w.pdf',
      fileSizeNote: '5.4 MB PDF',
    },
    {
      id: 'winsure-ws-cl-100a',
      partner: 'Winsure Optical Sciences',
      title: 'WS-CL-100(A) On-Board LED Lights & Power Supply Brochure',
      pdfPath: '/media/pdf/winsure-ws-cl-100a.pdf',
      fileSizeNote: '1.8 MB PDF',
    },
  ],
  guides: [
    {
      id: 'guide-cae-resonance',
      title: 'Why Vibration Fixtures Need a CAE Resonance Check Before Machining',
      category: 'Testing Fixtures',
      summary:
        'Selecting steel, aluminum or hollow sections and verifying natural frequencies against Sine shock and random vibration profiles.',
      keyPoints: [
        'Inputs needed: component 3D CAD, mating surfaces and shaker armature mounting pattern',
        'Design step: match structural stiffness and mass to target test frequency bands',
        'Validation step: verify first natural frequency lies safely outside the test profile',
      ],
      relatedRoute: '/products/testing-fixtures',
    },
    {
      id: 'guide-static-airbag-lab',
      title: 'Building a Static Airbag Deployment Cell Around PYROS & Winsure LEDs',
      category: 'Passive Safety Lab',
      summary:
        'Synchronizing squib firing channels, 20 kHz load/pressure acquisition, high-speed cameras and chamber-rated LED illumination.',
      keyPoints: [
        '2 or 4 squib firing channels (6 A, 100 ns timing resolution) with 4-wire resistance checks',
        'Chamber-safe Winsure WS-200W-III / WS-240W / WS-500W lights rated from -45°C to +90°C+',
        'Lab fixtures with checkerboards, temperature suites, tripods, laser markers and IR thermometers',
      ],
      relatedRoute: '/products/passive-safety-lab',
    },
    {
      id: 'guide-touchscreen-switch-rigs',
      title: 'Specifying Force and Travel Control for Switch and Touchscreen Test Rigs',
      category: 'Automated Test Rigs',
      summary:
        'Choosing PLC actuation, servo/stepper drives, encoders and low-load monitoring down to 1n for dashboard validation.',
      keyPoints: [
        'Push-button, toggle and rotary switch test profiles with force, displacement and angle logging',
        'Low-load stylus actuation down to 1n to prevent touchscreen damage during endurance cycles',
        'Extreme temperature enclosure integration based on OEM environmental test requirements',
      ],
      relatedRoute: '/products/automated-test-rigs',
    },
    {
      id: 'guide-iso-17025',
      title: 'Preparing Component Test Equipment for NABL ISO 17025 Assessment',
      category: 'Services & Compliance',
      summary:
        'Aligning test rig maintenance, calibration traceability and laboratory procedures with ISO 17025 expectations.',
      keyPoints: [
        'Scheduled preventive and predictive AMC visits for automated test rigs and environmental chambers',
        'Calibration traceability for force, pressure, displacement and speed measurement instruments',
        'Repeatable fixtures built to customer CAD tolerances to reduce setup variability',
      ],
      relatedRoute: '/services',
    },
  ],
  videos: [
    ...HOME_DATA.resources.videoSlots,
    {
      id: 'vid-vibration-fixtures',
      title: 'Shaker Vibration Fixture & Static Deployment Buck Walkthrough',
      description:
        'Demonstration preview covering vibration shaker fixtures and static airbag deployment lab setups.',
      videoId: null,
      posterSrc: '/media/images/t1.webp',
      holdNote: 'Pending final YouTube URL from client.',
    },
    {
      id: 'vid-spm-machines',
      title: 'Special Purpose Machines: Grapple & Stretch Wrapping Automation',
      description:
        'Demonstration preview covering brick stack parallel squeeze grabber and bundle wrapping automation.',
      videoId: null,
      posterSrc: '/media/images/s1.webp',
      holdNote: 'Pending final YouTube URL from client.',
    },
  ],
};

export const EVENTS_DATA: EventsPageData = {
  heading: 'Events',
  intro:
    'Technical demonstrations, customer commissioning milestones and passive safety testing workshops hosted with our partners SABO Madrid Machinery and Winsure Optical Sciences.',
  tracks: [
    {
      id: 'track-crash-safety-briefings',
      title: 'Passive Safety Lab & Sled System Technical Briefings',
      focus:
        'Walkthroughs of UN ECE, FMVSS, AIS and NCAP test workflows covering full crash tracks, bungee/electric sleds, Universal Launchers and PYROS ADTS.',
      statusNote: 'Available on request for OEM and Tier 1 validation teams in India.',
    },
    {
      id: 'track-lighting-demos',
      title: '10,000 FPS High-Speed Camera Lighting Trials (Winsure)',
      focus:
        'Chamber and sled illumination demonstrations comparing WS-200W-III, WS-240W, WS-500W, WS-1000W/3000W and 90G on-board WS-CL-100W lights.',
      statusNote: 'Schedule a sample illumination check via our Pune engineering desk.',
    },
    {
      id: 'track-custom-fixture-clinics',
      title: 'Vibration & Endurance Fixture CAD Review Clinics',
      focus:
        'Engineering reviews covering component CAD intake, shaker table interface checks, CAE resonance validation and AMC readiness.',
      statusNote: 'Hosted at customer sites or coordinated with our Moshi, Pune facility.',
    },
  ],
  scheduleHoldNote:
    'Contact our Pune team for upcoming trade exhibition appearances or to arrange a technical briefing at your testing facility.',
  ctaLabel: 'Invite us or request a technical session',
};

export const ABOUT_US_DATA: AboutUsPageData = {
  heading: 'About Us',
  paragraphs: [
    'MLabs is one of the leading companies that designs and manufactures automotive testing products and fixtures. With over 10 years of experience in Passive Safety products, we understand the testing requirements of these products from user point of view.',
    'We are an ISO 9001:2015 certified organization and registered with MSME Govt. of India for scientific researches and manufacturing of special purpose machines.',
    'Our team of industry experts understands the competitive industry requirements and shares a common goal to uplift small, medium, and large scale industries by delivering products with latest technology. Our research-based engineering solutions are convincing and reachable to customers with cost, quality and sustainability. We are continuously evolving through intensive research and engineering by collaborating with global industry experts to bring the latest technology to Indian market.',
  ],
  vision: {
    title: 'Our Vision',
    copy: 'Our vision is to bring technological advancements to small, medium, and large scale industries at best cost, quality and sustainability.',
  },
  mission: {
    title: 'Our Mission',
    copy: 'Our mission is to provide effective and efficient solutions that yield tangible results.',
  },
  values: {
    title: 'Our Values',
    items: ['Customer delight', 'Team work', 'Ethics', 'Accountability'],
  },
  teamAndFacility: {
    heading: 'The people and workshop behind your test setup',
    summary: HOME_DATA.teamAndFacility.summary,
    isSwapReadyPlaceholder: true,
    holdNote: HOME_DATA.teamAndFacility.holdNote,
  },
  collaborationPrompt: 'Are our Goals Inline with yours! Would you like to collaborate with Us!',
  mapTitle: 'Mechanic Labs Pune Location Map',
  mapEmbedUrl: SITE_CONFIG.contact.mapEmbedUrl,
  address: SITE_CONFIG.contact.address,
  pinCodeHoldNote: SITE_CONFIG.contact.pinCodeHoldNote,
};

export const CAREERS_DATA: CareersPageData = {
  heading: 'Careers',
  bannerCopy: 'We are hiring Mechanical Engineering interns for a 6-month internship in Pune.',
  roleTitle: 'Mechanical Engineering Intern (6 Months)',
  duration: '6 Months (Full-Time, On-Site)',
  location: 'Moshi, Pune, Maharashtra',
  overview:
    'Work directly alongside Mechanic Labs design and build engineers on automotive test rigs, shaker vibration fixtures, static airbag deployment fixtures and special purpose machines.',
  learningAreas: [
    '3D CAD modeling and 2D manufacturing drawings for testing fixtures and SPMs',
    'Assisting with component CAD intake, BOM preparation and vendor coordination',
    'Workshop assembly support for pneumatic, servo and PLC-controlled test rigs',
    'Test documentation and verification checks prior to customer dispatch',
  ],
  eligibility: [
    'Final-year students or recent graduates in Mechanical / Mechatronics / Production Engineering',
    'Working familiarity with 3D CAD software and engineering drawing reading',
    'Available on-site in Pune for a continuous 6-month internship',
  ],
  howToApply:
    'Send your resume and portfolio or project summary via our contact form or email directly to marketing@mechaniclabs.in.',
  applyEmail: SITE_CONFIG.contact.email,
};

export const CONTACT_DATA: ContactPageData = {
  heading: 'Have a component to test?',
  subheading:
    'Send us your part details and test standard. We will come back with a fixture or rig approach.',
  quickContactHeading: 'Quick Contact',
  quickContactCopy:
    "We'd love to help you get what you're looking for! Submit this form, and tell us what you'd like to discuss. We're hearing!",
  fields: HOME_DATA.contact.fields,
  submitLabel: HOME_DATA.contact.submitLabel,
  successMessage: 'Request Sent Successfully. Admin will contact you soon.',
  whatsappLabel: HOME_DATA.contact.whatsappLabel,
  callLabel: HOME_DATA.contact.callLabel,
  formActionUrl: SITE_CONFIG.formActionUrl,
  transportHoldNote:
    'Note: form posts to contactform-request.php on PHP hosting; static hosts require configuring an external Formspree or Web3Forms endpoint.',
};
