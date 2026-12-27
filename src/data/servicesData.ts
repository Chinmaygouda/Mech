import type { ServicesPageData } from '../types/site';

export const SERVICES_DATA: ServicesPageData = {
  heading: 'Services',
  intro:
    'Mechanic Labs supports engineering teams from CAD modeling and fabrication drawings through test laboratory setup, preventive annual maintenance, and NABL ISO 17025 accreditation consulting.',
  blocks: [
    {
      id: 'cad-design',
      title: 'Mechanical CAD Design and Drafting',
      shortDescription:
        'Concept and machine design, 2D to 3D conversion and manufacturing drawings.',
      paragraphs: [
        'MLabs has a team of experienced and skilful CAD professionals who offer drafting solutions for major industries. They have expertise in assembly, sheet metal, machining and casting drawings.',
        'Our engineers elevate the technology we have today to help customers build while gaining improvements in engineering efficiency. We convert conceptual sketches to comprehensive 3D CAD models for better engineering insights that take part in every stage from modelling to fabrication along with design validation. Some of our CAD and mechanical drafting services include:',
      ],
      listHeading: 'CAD and Mechanical Drafting Scope',
      bullets: [
        'Conceptual Design',
        'Machine Design',
        'Convert theoretical sketches, 2D to 3D CAD model and PMI interpretations',
        'Develop 2D drafts for fabrication, installation and assembly',
      ],
      image: '/media/images/service-1.webp',
      imageAlt: '3D mechanical CAD design and manufacturing assembly model',
    },
    {
      id: 'annual-maintenance',
      title: 'Annual Maintenance Contract (AMC) of Machinery',
      shortDescription: 'Preventive and predictive maintenance for automated machinery.',
      paragraphs: [
        'At MLabs, in addition to designing and manufacturing machines, we are specialists in providing in-time and efficient annual maintenance services. We take AMC from diverse industrial sectors with a wide variety of automated machines having different sets of controllers.',
        'Most production is affected by poor performance or unexpected failure of automation assets. We have a dedicated team for AMC that ensures all preventive and predictive checks and tasks are done on time with scheduled visits. Here are our AMC benefits:',
      ],
      listHeading: 'AMC Benefits',
      bullets: [
        'Continuous updates/upgrades to the software ensuring optimal performance and productivity',
        'Increased longevity of hardware and software',
        'Expert technicians available to address the issues',
        'Keeps company on time and in compliance',
      ],
      image: '/media/images/service_image_new.webp',
      imageAlt: 'Preventive and predictive annual maintenance service on automated industrial machinery',
    },
    {
      id: 'installation-commissioning',
      title: 'Installation and Commissioning',
      shortDescription: 'Setting up component testing labs and test equipment.',
      paragraphs: [
        'Our team of experienced engineers is competent to set up an automotive component testing lab as per customer requirement. With our wide network in the testing domain, we assist in standard test machine procurement, installation and AMC for equipment such as:',
      ],
      listHeading: 'Supported Laboratory Equipment',
      bullets: [
        'Salt spray test machine',
        'Heat ovens',
        'Heat humidity and cold chambers',
        'Durability test rigs',
        'Wear test rig',
        'Airbag static deployment test machine',
        'Vibration Shaker',
        'Drop test rig',
        'Any customised test set up',
      ],
      image: '/media/images/service-2.webp',
      imageAlt: 'Automotive testing engineering support and laboratory equipment setup',
    },
    {
      id: 'technical-consultation',
      title: 'Technical Consultation',
      shortDescription: 'Guidance on NABL accreditation to ISO 17025 for test labs.',
      paragraphs: [
        'We offer consultation in regards to NABL Accreditation to test labs as per ISO 17025.',
        'Our technical consultation covers test lab equipment selection, test setup readiness, fixture repeatability checks, and documentation alignment with laboratory quality requirements.',
      ],
      listHeading: 'ISO 17025 Advisory Focus',
      bullets: [
        'Test equipment and fixture readiness review against applicable test standards',
        'Instrumentation, sensor integration and calibration workflow planning',
        'Laboratory layout, safety interlock and test documentation alignment',
      ],
      image: '/media/images/service-3.webp',
      imageAlt: 'Automated test rig maintenance and sensor calibration service',
      note: 'ISO 17025 advisory supports customer laboratory readiness for NABL accreditation assessment.',
    },
  ],
  nablDetails: {
    standard: 'ISO/IEC 17025',
    body: 'NABL (National Accreditation Board for Testing and Calibration Laboratories)',
    summary:
      'Guidance for automotive component and passive safety test laboratories preparing equipment, documentation and test procedures for NABL accreditation under ISO 17025.',
    readinessAreas: [
      'Component test rig and fixture repeatability review',
      'Sensor calibration planning and traceability alignment',
      'Environmental chamber and shaker fixture test readiness',
      'Standard operating procedure and test report documentation support',
    ],
    holdNote:
      'On hold: confirm exact IAC accreditation and NABL ISO 17025 wording/badge clearances with client quality team.',
  },
};
