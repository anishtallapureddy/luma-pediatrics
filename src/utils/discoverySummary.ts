import { services } from '../data/services.ts';
import { insurancePlans, additionalInsurancePlans, insuranceCoverageNote } from '../data/insurance.ts';
import { selfPayPricing, selfPayServices } from '../data/selfPay.ts';
import { getMedicalScheduling, getMeetAndGreetScheduling, type MedicalSchedulingConfig } from './serviceScheduling.ts';

interface DiscoverySite {
  name: string;
  description: string;
  legalName: string;
  organizationNpi: string;
  domain: string;
  isOpen?: boolean;
  status: string;
  openingWindow: string;
  locationShort: string;
  showProviderProfile: boolean;
  provider: {
    name: string;
    familiarName: string;
    role: string;
    npi: string;
    quickFacts: ReadonlyArray<{ label: string; value: string }>;
  };
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
  };
  contact: { phone: string; email: string; textingNote: string };
  schema: { publishOpeningHours: boolean };
  hours: ReadonlyArray<{ day: string; time: string }>;
  afterHours?: { readonly patientPortalUrl: string };
  areasServed: readonly string[];
  appointmentScheduling: MedicalSchedulingConfig;
  newbornScheduling: MedicalSchedulingConfig;
  wellChildScheduling: MedicalSchedulingConfig;
  meetAndGreetScheduling: MedicalSchedulingConfig;
}

export function renderDiscoverySummary(site: DiscoverySite) {
  const scheduling = getMedicalScheduling(site);
  const meetAndGreet = getMeetAndGreetScheduling(site.meetAndGreetScheduling);
  const link = (path: string) => new URL(path, site.domain).href;
  const languages = site.provider.quickFacts.find((fact) => fact.label === 'Languages');
  const hours = site.hours.map((day) => `${day.day}: ${day.time}`).join('; ');
  const pages = [
    ['Home', '/', 'Practice overview, services, and appointment scheduling.'],
    ['About', '/about/', 'Practice approach and approved provider information.'],
    ['Services', '/services/', 'Complete pediatric services overview.'],
    ['Free Meet & Greet', '/meet-and-greet/', 'Complimentary, nonclinical introductions; schedule from the New Patients page.'],
    ['Newborn Care', '/newborn-care/', 'Newborn office visits, hospital rounds at Baylor Scott & White McKinney, and how to choose Luma before delivery.'],
    ['Well-Child Visits', '/well-child-visits/', 'Preventive pediatric care and visit preparation.'],
    ['Same-Day Sick Visits', '/sick-visits/', 'Same-day visits for fevers, coughs, ear pain, and other common illnesses. Not an urgent care.'],
    ['New Patients', '/new-patients/', 'Onboarding, insurance and approved scheduling information.'],
    ['Insurance', '/insurance/', 'Plan-by-plan list of what is in network and not in network.'],
    ['After-Hours Care', '/after-hours/', 'After-hours phone options, Patient Portal, and 911 guidance.'],
    ['FAQ', '/faq/', site.isOpen ? 'Answers about the practice, visits, insurance, and scheduling.' : 'Answers about the practice, visits and pre-opening availability.'],
    ['Parent Resources', '/resources/', 'Parent guides and educational tools.'],
    ['Parent Guides / Blog', '/blog/', 'Published pediatric articles.'],
    ['Vaccine Reference', '/vaccines/', 'Parent reference; individualized timing requires clinical review.'],
    ['Dosing Calculator & Charts', '/dosing-charts/', 'Browser-only label lookup for supported ages and weight bands.'],
    ['Health Watch', '/health-watch/', 'Community respiratory trends with source dates and limitations.'],
    ['Service Area', '/pediatrician/', 'Nearby communities, not additional clinic locations.'],
    ['McKinney Location', '/pediatrician/mckinney/', 'Location and directions to the McKinney clinic.'],
    ['Contact', '/contact/', site.isOpen ? 'Appointments, insurance verification, and nonurgent inquiries; do not submit medical information.' : 'General inquiries only; do not submit medical information.'],
    ['Privacy Policy', '/privacy/', 'Website privacy information.'],
    ['Terms & Conditions', '/terms/', 'Website terms.'],
    ['Notice of Privacy Practices', '/notice-of-privacy-practices/', 'Practice privacy notice.'],
    ['Accessibility', '/accessibility/', 'Accessibility information and feedback.'],
  ];

  return [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Key facts',
    '',
    `- **Practice name:** ${site.name}`,
    `- **Legal entity:** ${site.legalName}`,
    `- **Organization NPI:** ${site.organizationNpi}`,
    '- **Type:** Independent, physician-led pediatric primary care',
    ...(site.showProviderProfile ? [
      `- **Provider:** ${site.provider.name} (${site.provider.familiarName}), ${site.provider.role}`,
      `- **Provider NPI:** ${site.provider.npi}`,
      ...(languages ? [`- **Languages:** ${languages.value}`] : []),
    ] : []),
    `- **Address:** ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
    `- **Phone:** ${site.contact.phone} (call or text for general questions)`,
    `- **Texting:** ${site.contact.textingNote}`,
    `- **Email:** ${site.contact.email}`,
    `- **Website:** ${link('/')}`,
    `- **Status:** ${site.status}`,
    `- **Office hours:** ${hours}`,
    `- **Insurance:** See [accepted commercial insurers and networks](${link('/new-patients/#insurance')}). ${insuranceCoverageNote}`,
    '',
    '## Booking and care boundaries',
    '',
    scheduling.enabled
      ? 'Online booking is available for the visit types listed below.'
      : 'Online medical appointment booking is not available yet. Scheduling details will be shared closer to opening.',
    ...(scheduling.appointments.enabled ? [
      site.isOpen
        ? `- **Book an appointment:** [Book online](${scheduling.appointments.href}). Supports newborn, behavioral, sick, and well-child checks. Confirm your appointment date, visit type, insurance, and costs. Call or text with general questions about other visit types.`
        : `- **Book an appointment:** [Book online](${scheduling.appointments.href}). Supports newborn, behavioral, sick, and well-child checks from ${site.openingWindow} onward. Clinical care begins on opening day; confirm your appointment date, visit type, insurance, and costs. Call or text with general questions about other visit types.`,
    ] : []),
    `- **Newborn booking:** ${scheduling.newborn.enabled ? 'Available' : 'Not available yet'}. See [Newborn Care](${link('/newborn-care/')}).`,
    `- **Well-child booking:** ${scheduling.wellChild.enabled ? 'Available' : 'Not available yet'}. See [Well-Child Visits](${link('/well-child-visits/')}).`,
    `- **Meet & Greet:** A free, no-obligation introduction to visit the clinic and meet the pediatrician. It is introductory only, does not include a medical evaluation or treatment, and does not establish a physician-patient relationship. ${meetAndGreet.enabled
      ? `Schedule a free Meet & Greet from the [New Patients page](${link('/new-patients/#meet-and-greet')}).`
      : `Meet & Greet appointments are not available yet; [ask about arrangements](${link('/contact/')}).`}`,
    `- **After hours:** See [After-Hours Care](${link('/after-hours/')}) for ${site.afterHours?.patientPortalUrl ? `[Patient Portal](${site.afterHours.patientPortalUrl})` : 'Patient Portal'} messages and 911 guidance, or call ${site.contact.phone} for after-hours resources and the Symptom Checker (option 1), the Children's Health 24/7 Nurse Line (option 2), or the on-call physician (option 3; a $50 charge may apply).`,
    '- **Current medical concerns:** Contact your child\'s current healthcare provider. For a medical emergency, call 911 or go to the nearest emergency room.',
    '- **Privacy:** Website inquiries are for general questions, not patient intake. Do not submit protected medical information.',
    '',
    '## Insurance',
    '',
    `- **Major Insurance Plans Accepted:** ${insurancePlans.map(({ name }) => name).join('; ')}.`,
    `- **Additional Commercial Networks & Plans:** ${additionalInsurancePlans.join('; ')}.`,
    `${site.name} accepts a variety of commercial insurance plans. ${insuranceCoverageNote} Call or text our office at ${site.contact.phone} to verify coverage before your appointment.`,
    '',
    '## Self-pay',
    '',
    ...selfPayServices.map(({ name, price, detail }) => `- **${name}:** ${price}. ${detail}`),
    `${selfPayPricing.visitFeeNote} ${selfPayPricing.additionalCharges}`,
    `Call or text ${site.contact.phone} for an estimate before your visit. See [self-pay pricing](${link('/new-patients/#self-pay')}).`,
    '',
    '## Services',
    '',
    ...services.flatMap((service) => [
      `- [${service.title}](${link(service.detailHref ?? `/services/#${service.slug}`)}): ${service.full}`,
      ...(service.relatedCare ? [
        `  - [${service.relatedCare.title}](${link(service.relatedCare.nextStep.href)}): ${service.relatedCare.full}`,
      ] : []),
    ]),
    '',
    '## Entity and location',
    '',
    `${site.name} is the public-facing practice name of ${site.legalName}.`,
    site.isOpen
      ? `${site.name} has one physical clinic in ${site.locationShort}. Service-area pages describe travel to that clinic and do not represent separate ${site.name} offices.`
      : `${site.name} has one physical clinic in ${site.locationShort}, opening as described above. Service-area pages describe travel to that clinic and do not represent separate ${site.name} offices.`,
    `Nearby communities: ${site.areasServed.join(', ')}.`,
    '',
    '## Pages',
    '',
    ...pages.map(([name, path, description]) => `- [${name}](${link(path)}): ${description}`),
    `- [RSS Feed](${link('/rss.xml')}): Published parent guides.`,
    `- [Sitemap](${link('/sitemap-index.xml')}): Canonical public page URLs.`,
    '',
    '## About this summary',
    '',
    'This optional plain-text summary is generated from the public website configuration, service catalog, insurance list, and public self-pay summary. Refer to the linked pages for current policies and clinical context. It is not medical advice, a patient intake channel, or a guarantee of search inclusion.',
    '',
  ].join('\n');
}
