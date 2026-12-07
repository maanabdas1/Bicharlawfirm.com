export type PracticeCategory = 'All Services' | 'Litigation' | 'Corporate & Property' | 'Personal & Family';

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  category: Exclude<PracticeCategory, 'All Services'>;
  forum: string;
  consultationDuration: string;
  summary: string;
  mattersCovered: string[];
  documentsToBring: string[];
}

export interface ConsultationMode {
  id: 'chambers' | 'phone' | 'video';
  label: string;
  shortLabel: string;
  duration: string;
  locationDetail: string;
  description: string;
}

export const FIRM_INFO = {
  firmName: 'Bichar Law Firm',
  advocateName: 'Advocate Sourav Das',
  credentials: 'LLB, LLM',
  roleTitle: 'Advocate and Legal Adviser',
  phoneDisplay: '+880 1894-217902',
  phoneHref: 'tel:+8801894217902',
  email: 'bicharlawfirm@gmail.com',
  emailHref: 'mailto:bicharlawfirm@gmail.com',
  website: 'bicharlawfirm.com',
  address: '58, Satmosjid Road, Dhanmondi R/A, Dhaka-1209',
  hoursSummary: 'Saturday – Thursday · 10:00 AM – 8:00 PM',
  weekendNote: 'Closed on Fridays',
} as const;

export const PRACTICE_CATEGORIES: PracticeCategory[] = [
  'All Services',
  'Litigation',
  'Corporate & Property',
  'Personal & Family',
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'civil-property-litigation',
    number: '01.',
    title: 'Civil & Property Litigation',
    category: 'Litigation',
    forum: 'District & High Court',
    consultationDuration: '45 min',
    summary:
      'Representing landowners, families, and commercial entities in title declarations, partition suits, specific performance of contracts, and injunction proceedings.',
    mattersCovered: [
      'Declaration of title and recovery of possession suits',
      'Co-sharer partition suits and boundary disputes',
      'Permanent and temporary injunction applications',
      'Landlord-tenant eviction and Artha Rin Adalat defense',
    ],
    documentsToBring: [
      'Chain of registered title deeds (CS, SA, RS, BS Khatian)',
      'Mutation copy and up-to-date land development tax receipts',
      'Any court summons, legal notice, or prior order',
    ],
  },
  {
    id: 'real-estate-deed-vetting',
    number: '02.',
    title: 'Real Estate & Deed Vetting',
    category: 'Corporate & Property',
    forum: 'Sub-Registry & RAJUK',
    consultationDuration: '45 min',
    summary:
      'Pre-purchase due diligence, verification of chain of ownership, and precise drafting of Bayna agreements, Saf Kabala deeds, and registered Powers of Attorney.',
    mattersCovered: [
      'Complete title search and non-encumbrance verification',
      'Bayna Nama, Saf Kabala, Heba, and Gift deed drafting',
      'Developer joint-venture agreements and flat allotment review',
      'RAJUK, Cantonment Board, and municipal mutation advisory',
    ],
    documentsToBring: [
      'Photocopy of seller deed and prior chain documents',
      'NEC (Non-Encumbrance Certificate) if available',
      'Draft agreement or developer brochure terms',
    ],
  },
  {
    id: 'corporate-commercial-advisory',
    number: '03.',
    title: 'Corporate & Commercial Advisory',
    category: 'Corporate & Property',
    forum: 'RJSC & Commercial Tribunals',
    consultationDuration: '45 min',
    summary:
      'Structured legal advisory for businesses, founders, and partnerships covering incorporation, contract negotiation, regulatory compliance, and commercial dispute resolution.',
    mattersCovered: [
      'Company formation, Memorandum & Articles, and RJSC filings',
      'Shareholder, partnership, and vendor service agreements',
      'Employment contracts, HR policy review, and labour compliance',
      'Commercial arbitration and contractual recovery notices',
    ],
    documentsToBring: [
      'Certificate of Incorporation or trade license copy',
      'Existing contract, MoU, or correspondence in dispute',
      'Summary of commercial timeline and key obligations',
    ],
  },
  {
    id: 'criminal-defense-bail',
    number: '04.',
    title: 'Criminal Defense & NI Act Matters',
    category: 'Litigation',
    forum: 'Magistrate & Sessions Courts',
    consultationDuration: '45 min',
    summary:
      'Prompt and thorough representation in bail applications, trial defense, Negotiable Instruments Act (cheque dishonor) proceedings, and criminal revisions.',
    mattersCovered: [
      'Anticipatory and regular bail petitions across criminal courts',
      'Section 138 NI Act cheque dishonor notices and defense',
      'Quashing petitions and criminal revision proceedings',
      'Legal representation during investigation and charge framing',
    ],
    documentsToBring: [
      'Copy of FIR, charge sheet, or complaint petition',
      'Dishonored cheque, bank return memo, and legal notice',
      'Previous bail orders or certified court order sheets',
    ],
  },
  {
    id: 'family-succession-law',
    number: '05.',
    title: 'Family, Custody & Succession',
    category: 'Personal & Family',
    forum: 'Family Court & District Judge',
    consultationDuration: '45 min',
    summary:
      'Discreet, measured counsel for sensitive domestic matters including marriage and divorce procedures, dower and maintenance claims, guardianship, and estate succession.',
    mattersCovered: [
      'Divorce notice compliance, dower, and post-separation maintenance',
      'Child custody and legal guardianship petitions',
      'Succession certificates for bank accounts, shares, and assets',
      'Will drafting, probate administration, and inheritance division',
    ],
    documentsToBring: [
      'Kabinnama / marriage certificate or death certificate',
      'National ID / passport copies of relevant parties',
      'Schedule of bank accounts, shares, or family property',
    ],
  },
  {
    id: 'writ-constitutional-law',
    number: '06.',
    title: 'Writ Jurisdiction & Administrative Law',
    category: 'Litigation',
    forum: 'High Court Division',
    consultationDuration: '60 min',
    summary:
      'Constitutional remedies before the High Court Division challenging unlawful administrative actions, regulatory overreach, and protection of fundamental legal rights.',
    mattersCovered: [
      'Article 102 writ petitions against public authorities',
      'Stay orders on arbitrary tender, tax, or licensing actions',
      'Service-matter and departmental proceeding challenges',
      'Legal opinions on statutory interpretation and compliance',
    ],
    documentsToBring: [
      'Impugned government or regulatory order / notice',
      'Copies of prior representations or statutory appeals filed',
      'Supporting identity and organizational authorization records',
    ],
  },
];

export const CONSULTATION_MODES: ConsultationMode[] = [
  {
    id: 'chambers',
    label: 'Chambers Visit (Dhanmondi)',
    shortLabel: 'Chambers Visit',
    duration: '45 Minutes',
    locationDetail: '58, Satmosjid Road, Dhanmondi R/A, Dhaka-1209',
    description: 'In-person legal review of original deeds, court papers, and case strategy at our Dhanmondi office.',
  },
  {
    id: 'phone',
    label: 'Telephone Consultation',
    shortLabel: 'Phone Call',
    duration: '30 Minutes',
    locationDetail: 'Direct call from +880 1894-217902',
    description: 'Scheduled direct telephone consultation for preliminary legal assessment and urgent procedural questions.',
  },
  {
    id: 'video',
    label: 'Video Conference',
    shortLabel: 'Video Call',
    duration: '45 Minutes',
    locationDetail: 'Private video link shared upon confirmation',
    description: 'Ideal for nonresident Bangladeshi clients and corporate teams outside Dhaka seeking document review.',
  },
];

export const TIME_SLOTS: string[] = [
  '10:30 AM',
  '12:00 PM',
  '02:30 PM',
  '04:30 PM',
  '06:00 PM',
  '07:15 PM',
];

export const ADVISORY_PROCESS = [
  {
    step: '01.',
    title: 'Initial Case Assessment',
    description:
      'We listen closely to the chronology of facts, clarify the immediate legal risks or statutory deadlines, and identify the proper legal forum.',
  },
  {
    step: '02.',
    title: 'Document & Statute Review',
    description:
      'Every deed, notice, contract, or order sheet is examined line by line to verify standing, evidentiary strength, and procedural requirements.',
  },
  {
    step: '03.',
    title: 'Strategic Representation',
    description:
      'You receive a clear written roadmap covering available remedies, expected timelines, and transparent fee terms before any step is initiated.',
  },
];

export function getUpcomingWorkingDays(count = 6): { iso: string; dayLabel: string; dateLabel: string }[] {
  const days: { iso: string; dayLabel: string; dateLabel: string }[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  // Start from tomorrow if it is already late afternoon, otherwise allow today/tomorrow cleanly.
  // We start from tomorrow so scheduled slots are reliably open for booking.
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    // 5 = Friday (standard Dhaka chambers weekend)
    if (cursor.getDay() !== 5) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, '0');
      const day = String(cursor.getDate()).padStart(2, '0');
      const iso = `${year}-${month}-${day}`;
      const dayLabel = cursor.toLocaleDateString('en-US', { weekday: 'short' });
      const dateLabel = cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      days.push({ iso, dayLabel, dateLabel });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}
