// Display sizes balance visual weight; the image styles preserve SVG proportions.
export const insurancePlans = [
  {
    name: 'Blue Cross Blue Shield of Texas (BCBS)',
    logo: '/images/insurance/bcbstx.svg',
    width: 240,
    height: 34,
  },
  {
    name: 'Anthem',
    logo: '/images/insurance/anthem.svg',
    width: 170,
    height: 38,
  },
  {
    name: 'Aetna',
    logo: '/images/insurance/aetna.svg',
    width: 185,
    height: 36,
  },
  {
    name: 'Cigna / Great-West',
    logo: '/images/insurance/cigna.svg',
    width: 112,
    height: 59,
  },
  {
    name: 'UnitedHealthcare',
    logo: '/images/insurance/unitedhealthcare.svg',
    width: 180,
    height: 56,
  },
  {
    name: 'Baylor Scott & White Health Plan',
    logo: '/images/insurance/bsw-health-plan.svg',
    width: 240,
    height: 43,
  },
] as const;

export const additionalInsurancePlans = [
  'Curative',
  'Coventry / First Health (PPO, HMO, POS)',
  'HealthSmart (PPO)',
  'PHCS / MultiPlan (PPO)',
  'USA Health Network (PPO)',
  '6 Degrees – Fort Worth Firefighters',
  'QuikTrip employee plan (HMO)',
] as const;

export const insuranceCoverageNote = 'Participation varies by specific plan and network.';

export interface PlanEntry {
  name: string;
  note?: string;
  /** Extra words parents may type or see on a card; used only by the plan search. */
  keywords?: string;
}

export interface InsurerPlans {
  name: string;
  keywords?: string;
  inNetwork: PlanEntry[];
  notInNetwork: PlanEntry[];
  /** Shown when we have no plan-by-plan list for this insurer. */
  note?: string;
}

/** Date printed on the contracted-plan list below. Recheck the list every January. */
export const planListDate = 'November 10, 2026';

const askUs = 'Tell us the plan name on your card and we’ll check it with you before your visit.';

/**
 * Plan-by-plan detail for /insurance/, from the practice's contracted-plan list.
 * Leaves out Medicaid and Medicare plans. Keep `notInNetwork` in step with the
 * source: several of these look almost identical to an accepted plan on an ID card.
 */
export const insurerPlans: InsurerPlans[] = [
  {
    name: 'Aetna',
    inNetwork: [
      { name: 'Choice POS and Choice POS II' },
      { name: 'Open Choice PPO' },
      { name: 'Open Access and Open Access HMO' },
      { name: 'Managed Choice POS and Open Access Managed Choice' },
      { name: 'Elect Choice and Open Access Elect Choice', keywords: 'epo' },
      { name: 'Aetna Select and Open Access Aetna Select' },
      { name: 'Aetna Whole Health', note: 'Only if your card has the Texas Health logo', keywords: 'awh' },
      { name: 'Quality Point-of-Service (QPOS)' },
      { name: 'Aexcel Performance Network', keywords: 'aexel' },
      { name: 'Signature Administrators PPO (ASA)' },
      { name: 'Meritain Health', note: 'Includes City of Fort Worth' },
      { name: 'MedPremier', note: 'Indemnity plan with NAP', keywords: 'national advantage program' },
    ],
    notInNetwork: [
      { name: 'Aetna Whole Health with any other logo', note: 'Such as Baylor Scott & White Quality Alliance', keywords: 'bqa bsw bswqa memorial hermann baptist seton awh' },
      { name: 'SmartCare or Imagine Health' },
      { name: 'MedPremier without NAP' },
      { name: 'Aetna CVS Health', note: 'Marketplace plans', keywords: 'aca obamacare exchange' },
    ],
  },
  {
    name: 'Blue Cross Blue Shield of Texas',
    keywords: 'bcbs bcbstx bluecross blueshield',
    inNetwork: [
      { name: 'Blue Choice PPO' },
      { name: 'Blue Essentials', keywords: 'hmo' },
      { name: 'MyBlue Health', note: 'Marketplace plan', keywords: 'my blue hmo aca obamacare exchange' },
      { name: 'Federal Employee Program (FEP)' },
      { name: 'DART employee plan', note: 'PPO only' },
    ],
    notInNetwork: [
      { name: 'Blue High Performance Network', note: 'Look for “HPN” on your card', keywords: 'bluehpn hpn blue hpn' },
      { name: 'Blue Advantage HMO', note: 'Marketplace plan', keywords: 'aca obamacare exchange' },
      { name: 'Blue Premier', keywords: 'hmo' },
      { name: 'Dallas ACO Select' },
    ],
  },
  {
    name: 'Cigna',
    keywords: 'great-west great west cigna healthcare',
    inNetwork: [
      { name: 'Open Access Plus (OAP)' },
      { name: 'PPO' },
      { name: 'HMO and POS' },
      { name: 'Cigna + Oscar' },
      { name: 'Cigna Payer Solutions', note: 'Plans that use the Cigna PPO network' },
    ],
    notInNetwork: [
      { name: 'LocalPlus', keywords: 'local plus' },
      { name: 'Cigna Connect', note: 'Marketplace plan', keywords: 'aca obamacare exchange' },
      { name: 'North Texas Provider Select' },
    ],
  },
  {
    name: 'UnitedHealthcare',
    keywords: 'uhc united healthcare united health care',
    inNetwork: [
      { name: 'Choice and Choice Plus' },
      { name: 'Options PPO' },
      { name: 'Select and Select Plus' },
      { name: 'Core and Core Essential' },
      { name: 'Navigate Balanced and Navigate Plus' },
      { name: 'NexusACO', note: 'You may pay more, because we’re in the plan’s second tier' },
      { name: 'UMR', note: 'Except NCH Corporation plans with the Imagine Health logo' },
      { name: 'GEHA', note: 'Only with the UnitedHealthcare Choice Plus network' },
      { name: 'All Savers', note: 'Except plans that use a Charter network' },
    ],
    notInNetwork: [
      { name: 'Charter, Charter Balanced, and Charter Plus' },
      { name: 'Individual Exchange', note: 'Marketplace plans', keywords: 'aca obamacare' },
      { name: 'Methodist employee plan' },
    ],
  },
  {
    name: 'Ambetter',
    keywords: 'superior healthplan',
    inNetwork: [{ name: 'Ambetter Premier', note: 'Marketplace plan', keywords: 'aca obamacare exchange' }],
    notInNetwork: [
      { name: 'Ambetter Value HMO', keywords: 'marketplace aca exchange' },
      { name: 'Ambetter Solutions', keywords: 'marketplace aca exchange' },
      { name: 'Ambetter TX SMP', keywords: 'marketplace aca exchange txsmp' },
    ],
  },
  { name: 'Anthem', keywords: 'blue cross', inNetwork: [], notInNetwork: [], note: `We accept Anthem commercial plans, but don’t have a plan-by-plan list. ${askUs}` },
  { name: 'Baylor Scott & White Health Plan', keywords: 'bsw bswhp swhp scott and white', inNetwork: [], notInNetwork: [], note: `We accept Baylor Scott & White commercial plans, but don’t have a plan-by-plan list. ${askUs}` },
  {
    name: 'Coventry / First Health',
    inNetwork: [{ name: 'PPO' }, { name: 'HMO' }, { name: 'POS' }],
    notInNetwork: [{ name: 'Medi-Share', keywords: 'medishare christian care ministry' }, { name: 'Workers’ compensation' }],
  },
  { name: 'Curative', inNetwork: [], notInNetwork: [], note: `We accept Curative. ${askUs}` },
  { name: 'Fort Worth Firefighters / 6 Degrees', keywords: 'six degrees lucent health', inNetwork: [{ name: 'PPO' }], notInNetwork: [] },
  {
    name: 'HealthSmart',
    inNetwork: [{ name: 'Preferred (PPO)' }, { name: 'Accel' }],
    notInNetwork: [{ name: 'HealthSmart Complete' }, { name: 'Physician/Ancillary Only' }, { name: 'SmartCare or Imagine Health' }],
  },
  {
    name: 'PHCS / MultiPlan',
    keywords: 'private healthcare systems multi plan',
    inNetwork: [{ name: 'PHCS Nationwide Primary PPO' }, { name: 'PHCS Healthy Directions (Savility)' }, { name: 'MultiPlan PPO' }],
    notInNetwork: [
      { name: 'Limited-benefit and physician-only plans', note: 'Some Group & Pension Administrators plans are this type', keywords: 'gpa' },
      { name: 'Medi-Share', keywords: 'medishare christian care ministry' },
    ],
  },
  { name: 'QuikTrip', keywords: 'quick trip qt', inNetwork: [{ name: 'Employee plan (HMO)', note: 'You may pay the plan’s higher primary care cost' }], notInNetwork: [] },
  { name: 'USA Health Network', keywords: 'usa mco managed care organization', inNetwork: [{ name: 'PPO', note: 'Your card may say USA MCO' }], notInNetwork: [] },
  { name: 'Wellpoint', keywords: 'amerigroup', inNetwork: [], notInNetwork: [{ name: 'Marketplace plans', keywords: 'aca obamacare exchange' }] },
];
