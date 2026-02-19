// UAE Polo Federation — All 22 HPA-Compliant Forms
// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy #1A2B6D + gold #C5A55A

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'phone' | 'number' | 'date' | 'datetime' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'file' | 'payment' | 'product' | 'section' | 'html' | 'name' | 'address';
  required?: boolean;
  placeholder?: string;
  options?: string[];
  conditionalOn?: { field: string; value: string | boolean };
  helpText?: string;
  price?: number;
  currency?: string;
  multiple?: boolean;
  accept?: string;
}

export interface FormConfig {
  id: string;
  title: string;
  category: 'membership' | 'governance' | 'equine' | 'tournament' | 'welfare' | 'disciplinary' | 'coaching' | 'club';
  hpaReference: string;
  purpose: string;
  fee?: { amount: number; label: string; conditional?: boolean; conditionField?: string };
  fields: FormField[];
  notifications: { to: string; subject: string }[];
  icon: string;
}

export const UAE_CLUBS = [
  'Abu Dhabi Polo Club',
  'Al Habtoor Polo Resort & Club',
  'Al Ain Equestrian, Shooting & Golf Club',
  'Desert Palm Polo Club',
  'Dubai Polo & Equestrian Club',
  'Ghantoot Racing & Polo Club',
  'Jebel Ali Polo Club',
];

export const FORMS: FormConfig[] = [
  // ─── FORM 1: Member Registration ───
  {
    id: 'member-registration',
    title: 'Member Registration',
    category: 'membership',
    hpaReference: 'Part 2, Annex A',
    purpose: 'New member registration and annual membership payment with automatic insurance activation (AED 30,000 DNI coverage).',
    fee: { amount: 1500, label: 'Annual Membership Fee' },
    icon: 'UserPlus',
    fields: [
      { name: 'lastName', label: 'Last Name', type: 'text', required: true },
      { name: 'firstName', label: 'First Name', type: 'text', required: true },
      { name: 'dob', label: 'Date of Birth', type: 'date', required: true },
      { name: 'country', label: 'Country of Residence', type: 'select', required: true, options: ['United Arab Emirates', 'United Kingdom', 'Argentina', 'United States', 'Australia', 'India', 'Pakistan', 'Other'] },
      { name: 'gender', label: 'Gender', type: 'select', required: true, options: ['Male', 'Female'] },
      { name: 'address', label: 'Contact Address', type: 'address', required: true },
      { name: 'mobile', label: 'Mobile', type: 'phone', required: true, placeholder: '+971 XX XXX XXXX' },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'mainClub', label: 'Main Club', type: 'select', required: true, options: UAE_CLUBS },
      { name: 'otherClubs', label: 'Other Clubs', type: 'text', required: false },
      { name: 'emiratesId', label: 'Emirates ID', type: 'text', required: true, helpText: 'Required for DNI insurance activation' },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'New Member Registration: {firstName} {lastName}' },
      { to: '{email}', subject: 'Welcome to the UAE Polo Federation!' },
    ],
  },

  // ─── FORM 2: Umpiring Complaint ───
  {
    id: 'umpiring-complaint',
    title: 'Umpiring Complaint',
    category: 'governance',
    hpaReference: 'Rule 2.7.b',
    purpose: 'For a Team Captain to file a complaint about officiating. Includes optional bias allegation with AED 4,800 surety deposit.',
    fee: { amount: 4800, label: 'Bias Surety Deposit', conditional: true, conditionField: 'biasAllegation' },
    icon: 'Gavel',
    fields: [
      { name: 'tournament', label: 'Tournament', type: 'text', required: true },
      { name: 'match', label: 'Match', type: 'text', required: true },
      { name: 'matchDate', label: 'Date of Match', type: 'date', required: true },
      { name: 'umpire1', label: 'Umpire 1', type: 'text', required: true },
      { name: 'umpire2', label: 'Umpire 2', type: 'text', required: true },
      { name: 'referee', label: 'Referee', type: 'text', required: true },
      { name: 'description', label: 'Detailed Description', type: 'textarea', required: true },
      { name: 'hpaRules', label: 'Specific HPA Rules Breached', type: 'textarea', required: true },
      { name: 'evidence', label: 'Supporting Evidence', type: 'file', required: false, multiple: true, accept: '.mp4,.jpg,.png,.pdf' },
      { name: 'biasAllegation', label: 'This complaint includes an allegation of umpire bias (Requires AED 4,800 surety)', type: 'checkbox', required: false },
      { name: 'secondSignatory', label: 'Second Signatory (Team Captain)', type: 'text', required: true },
      { name: 'declaration', label: 'I declare that the information provided is true and accurate to the best of my knowledge', type: 'checkbox', required: true },
    ],
    notifications: [
      { to: 'disciplinary.committee@uaepf.com', subject: 'New Umpiring Complaint Received' },
    ],
  },

  // ─── FORM 3: Pony Welfare Report ───
  {
    id: 'welfare-report',
    title: 'Pony Welfare Report',
    category: 'welfare',
    hpaReference: 'Rule 2.h',
    purpose: 'For any person to report a pony welfare concern. Anonymous reporting available.',
    icon: 'Heart',
    fields: [
      { name: 'incidentDate', label: 'Date of Incident', type: 'date', required: true },
      { name: 'location', label: 'Location', type: 'text', required: true },
      { name: 'ponyDescription', label: 'Pony Description', type: 'textarea', required: true },
      { name: 'concern', label: 'Nature of Concern', type: 'textarea', required: true },
      { name: 'evidence', label: 'Supporting Photos/Videos', type: 'file', required: false, multiple: true },
      { name: 'anonymous', label: 'I wish to remain anonymous', type: 'checkbox', required: false },
      { name: 'reporterName', label: 'Your Name', type: 'text', required: false, conditionalOn: { field: 'anonymous', value: false } },
      { name: 'reporterEmail', label: 'Your Email', type: 'email', required: false, conditionalOn: { field: 'anonymous', value: false } },
    ],
    notifications: [
      { to: 'welfare.committee@uaepf.com', subject: 'New Pony Welfare Concern Report' },
    ],
  },

  // ─── FORM 4: Player/Pony Injury Report ───
  {
    id: 'injury-report',
    title: 'Player/Pony Injury Report',
    category: 'welfare',
    hpaReference: 'Part 2, Rule 2.c',
    purpose: 'For a Club Safety Officer or Polo Manager to report an injury to a player or pony.',
    icon: 'AlertTriangle',
    fields: [
      { name: 'reportType', label: 'Report Type', type: 'radio', required: true, options: ['Player Injury', 'Pony Injury'] },
      { name: 'incidentDate', label: 'Date of Incident', type: 'date', required: true },
      { name: 'club', label: 'Location / Club', type: 'select', required: true, options: UAE_CLUBS },
      { name: 'tournamentMatch', label: 'Tournament / Match', type: 'text', required: false },
      // Player fields
      { name: 'playerName', label: 'Player Name', type: 'text', required: false, conditionalOn: { field: 'reportType', value: 'Player Injury' } },
      { name: 'injuryNature', label: 'Nature of Injury', type: 'textarea', required: false, conditionalOn: { field: 'reportType', value: 'Player Injury' } },
      { name: 'hospital', label: 'Was player taken to hospital?', type: 'radio', required: false, options: ['Yes', 'No'], conditionalOn: { field: 'reportType', value: 'Player Injury' } },
      { name: 'hospitalName', label: 'Hospital Name', type: 'text', required: false, conditionalOn: { field: 'hospital', value: 'Yes' } },
      // Pony fields
      { name: 'ponyName', label: 'Pony Name', type: 'text', required: false, conditionalOn: { field: 'reportType', value: 'Pony Injury' } },
      { name: 'ponyOwner', label: 'Pony Owner', type: 'text', required: false, conditionalOn: { field: 'reportType', value: 'Pony Injury' } },
      { name: 'ponyInjuryNature', label: 'Nature of Pony Injury', type: 'textarea', required: false, conditionalOn: { field: 'reportType', value: 'Pony Injury' } },
      { name: 'vetAttended', label: 'Vet attended?', type: 'radio', required: false, options: ['Yes', 'No'], conditionalOn: { field: 'reportType', value: 'Pony Injury' } },
      { name: 'vetReport', label: 'Vet Report', type: 'file', required: false },
      { name: 'submittingOfficer', label: 'Submitting Officer', type: 'text', required: true },
    ],
    notifications: [
      { to: 'safety@uaepf.com / welfare.committee@uaepf.com', subject: 'Injury Report Received' },
    ],
  },

  // ─── FORM 5: Death at Polo Report ───
  {
    id: 'death-at-polo',
    title: 'Death at Polo Report',
    category: 'welfare',
    hpaReference: 'Part 2, Annex F',
    purpose: 'Mandatory report within 72 hours of a pony\'s death during or related to polo activities.',
    icon: 'AlertOctagon',
    fields: [
      { name: 'dateTime', label: 'Date & Time of Incident', type: 'datetime', required: true },
      { name: 'club', label: 'Location / Club', type: 'select', required: true, options: UAE_CLUBS },
      { name: 'ponyName', label: 'Pony Name', type: 'text', required: true },
      { name: 'microchip', label: 'Pony Microchip Number', type: 'text', required: true },
      { name: 'ponyOwner', label: 'Pony Owner', type: 'text', required: true },
      { name: 'circumstances', label: 'Detailed Circumstances', type: 'textarea', required: true },
      { name: 'vetReport', label: 'Veterinarian Report', type: 'file', required: true },
      { name: 'submitter', label: 'Submitting Polo Manager', type: 'text', required: true },
      { name: 'declaration', label: 'I confirm this report is being submitted within 72 hours of the incident', type: 'checkbox', required: true },
    ],
    notifications: [
      { to: 'chairman@uaepf.com, welfare.committee@uaepf.com', subject: 'URGENT: Death at Polo Report — {ponyName}' },
    ],
  },

  // ─── FORM 6: Social Media Abuse Complaint ───
  {
    id: 'social-media-complaint',
    title: 'Social Media Abuse Complaint',
    category: 'disciplinary',
    hpaReference: 'Part 3, Rule 2.a',
    purpose: 'For any member to report social media abuse related to polo.',
    icon: 'MessageSquareWarning',
    fields: [
      { name: 'yourName', label: 'Your Name', type: 'text', required: true },
      { name: 'yourRole', label: 'Your Role', type: 'select', required: true, options: ['Player', 'Patron', 'Umpire', 'Club Official', 'Other'] },
      { name: 'platform', label: 'Platform', type: 'select', required: true, options: ['Instagram', 'X (Twitter)', 'Facebook', 'WhatsApp', 'TikTok', 'Other'] },
      { name: 'offenderAccount', label: 'Account / Username of Offender', type: 'text', required: true },
      { name: 'postDate', label: 'Date of Offending Post', type: 'date', required: true },
      { name: 'description', label: 'Description of Abuse', type: 'textarea', required: true },
      { name: 'screenshots', label: 'Screenshot Evidence', type: 'file', required: true, multiple: true, accept: '.jpg,.png,.pdf' },
      { name: 'postUrl', label: 'URL of Offending Post', type: 'text', required: false },
    ],
    notifications: [
      { to: 'disciplinary.committee@uaepf.com', subject: 'Social Media Abuse Complaint Received' },
    ],
  },

  // ─── FORM 7: Handicap Appeal ───
  {
    id: 'handicap-appeal',
    title: 'Handicap Appeal',
    category: 'governance',
    hpaReference: 'Part 2, Rule 1.b',
    purpose: 'For a player or club to appeal a handicap assessment.',
    fee: { amount: 500, label: 'Filing Fee' },
    icon: 'TrendingUp',
    fields: [
      { name: 'playerName', label: 'Player Name', type: 'text', required: true },
      { name: 'currentHandicap', label: 'Current Handicap', type: 'number', required: true },
      { name: 'appealedHandicap', label: 'Handicap Being Appealed To', type: 'number', required: true },
      { name: 'grounds', label: 'Grounds for Appeal', type: 'textarea', required: true },
      { name: 'evidence', label: 'Supporting Evidence', type: 'file', required: false, multiple: true },
    ],
    notifications: [
      { to: 'handicap.committee@uaepf.com', subject: 'Handicap Appeal: {playerName}' },
    ],
  },

  // ─── FORM 8: Appeal Against Disciplinary Decision ───
  {
    id: 'disciplinary-appeal',
    title: 'Appeal Against Disciplinary Decision',
    category: 'disciplinary',
    hpaReference: 'Part 3, Rule 10',
    purpose: 'For a member to appeal a disciplinary sanction imposed by the Federation.',
    fee: { amount: 1000, label: 'Appeal Fee' },
    icon: 'Scale',
    fields: [
      { name: 'yourName', label: 'Your Name', type: 'text', required: true },
      { name: 'caseReference', label: 'Original Case Reference', type: 'text', required: true },
      { name: 'decisionDate', label: 'Date of Original Decision', type: 'date', required: true },
      { name: 'grounds', label: 'Grounds for Appeal', type: 'textarea', required: true },
      { name: 'documents', label: 'Supporting Documents', type: 'file', required: false, multiple: true },
      { name: 'declaration', label: 'I confirm the information provided is true and accurate', type: 'checkbox', required: true },
    ],
    notifications: [
      { to: 'disciplinary.committee@uaepf.com', subject: 'Appeal Against Disciplinary Decision: {yourName}' },
    ],
  },

  // ─── FORM 9: Equine Passport Application ───
  {
    id: 'equine-passport',
    title: 'Equine Passport Application',
    category: 'equine',
    hpaReference: 'Rule 2.k.(iv)',
    purpose: 'To apply for a new Equine Passport for a polo pony.',
    fee: { amount: 250, label: 'Application Fee' },
    icon: 'BookOpen',
    fields: [
      { name: 'ownerName', label: 'Owner Name', type: 'text', required: true },
      { name: 'ownerEmail', label: 'Owner Contact Email', type: 'email', required: true },
      { name: 'ponyName', label: 'Pony Name', type: 'text', required: true },
      { name: 'ponyDob', label: 'Pony Date of Birth', type: 'date', required: true },
      { name: 'color', label: 'Colour', type: 'text', required: true },
      { name: 'markings', label: 'Markings', type: 'textarea', required: true },
      { name: 'microchip', label: 'Microchip Number', type: 'text', required: true },
      { name: 'vetCertificate', label: 'Veterinary Certificate', type: 'file', required: true },
      { name: 'proofOfOwnership', label: 'Bill of Sale / Proof of Ownership', type: 'file', required: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'New Equine Passport Application: {ponyName}' },
      { to: '{ownerEmail}', subject: 'Your Equine Passport Application Has Been Received' },
    ],
  },

  // ─── FORM 10: Tournament Entry ───
  {
    id: 'tournament-entry',
    title: 'Tournament Entry',
    category: 'tournament',
    hpaReference: 'Part 2, Annex C',
    purpose: 'For a Team Captain to enter a team into a Federation-sanctioned tournament.',
    fee: { amount: 2500, label: 'Tournament Entry Fee' },
    icon: 'Trophy',
    fields: [
      { name: 'tournament', label: 'Tournament', type: 'select', required: true, options: ['UAE Open 2026', 'Dubai Gold Cup 2026', 'Abu Dhabi Challenge Cup 2026', 'Emirates Cup 2026', 'Spring Cup 2026'] },
      { name: 'teamName', label: 'Team Name', type: 'text', required: true },
      { name: 'teamCaptain', label: 'Team Captain', type: 'text', required: true },
      { name: 'player1', label: 'Player 1', type: 'text', required: true },
      { name: 'player2', label: 'Player 2', type: 'text', required: true },
      { name: 'player3', label: 'Player 3', type: 'text', required: true },
      { name: 'player4', label: 'Player 4', type: 'text', required: true },
      { name: 'totalHandicap', label: 'Total Team Handicap', type: 'number', required: true, helpText: 'Auto-calculated in production from player handicaps' },
      { name: 'declaration', label: 'I confirm all players are registered members in good standing with no outstanding fines or suspensions', type: 'checkbox', required: true },
    ],
    notifications: [
      { to: 'tournaments@uaepf.com', subject: 'Tournament Entry: {teamName} for {tournament}' },
      { to: '{captainEmail}', subject: 'Your Team Has Been Entered: {tournament}' },
    ],
  },

  // ─── FORM 11: Report of Unlicensed Coaching ───
  {
    id: 'unlicensed-coaching',
    title: 'Report of Unlicensed Coaching',
    category: 'governance',
    hpaReference: 'Part 2, Rule 2.d',
    purpose: 'To report an individual providing coaching without a valid licence.',
    icon: 'ShieldAlert',
    fields: [
      { name: 'yourName', label: 'Your Name', type: 'text', required: true },
      { name: 'yourRole', label: 'Your Role', type: 'select', required: true, options: ['Player', 'Patron', 'Club Official', 'Other'] },
      { name: 'coachName', label: 'Name of Alleged Unlicensed Coach', type: 'text', required: true },
      { name: 'location', label: 'Location / Club', type: 'text', required: true },
      { name: 'dates', label: 'Date(s) of Alleged Coaching', type: 'text', required: true },
      { name: 'description', label: 'Description of Coaching Activity', type: 'textarea', required: true },
      { name: 'evidence', label: 'Evidence', type: 'file', required: false, multiple: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'Report of Unlicensed Coaching Activity' },
    ],
  },

  // ─── FORM 12: Report of Unsettled Accounts ───
  {
    id: 'unsettled-accounts',
    title: 'Report of Unsettled Accounts',
    category: 'governance',
    hpaReference: 'Part 2, Rule 1.i',
    purpose: 'To report a member with unsettled debts (unpaid livery, wages, tournament fees, etc.).',
    fee: { amount: 500, label: 'Filing Fee' },
    icon: 'FileWarning',
    fields: [
      { name: 'yourName', label: 'Your Name / Club Name', type: 'text', required: true },
      { name: 'memberName', label: 'Name of Member with Unsettled Account', type: 'text', required: true },
      { name: 'amountOutstanding', label: 'Amount Outstanding (AED)', type: 'number', required: true },
      { name: 'debtNature', label: 'Nature of Debt', type: 'textarea', required: true, placeholder: 'e.g., unpaid livery, unpaid wages, tournament fees' },
      { name: 'evidence', label: 'Evidence of Debt (invoices, contracts)', type: 'file', required: true, multiple: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'Report of Unsettled Account: {memberName}' },
    ],
  },

  // ─── FORM 13: Doping / Substance Abuse Report ───
  {
    id: 'doping-report',
    title: 'Doping / Substance Abuse Report',
    category: 'disciplinary',
    hpaReference: 'Part 2, Annex E',
    purpose: 'To report suspected doping or substance abuse. Treated with strictest confidence.',
    icon: 'FlaskConical',
    fields: [
      { name: 'yourName', label: 'Your Name', type: 'text', required: true },
      { name: 'yourRole', label: 'Your Role', type: 'select', required: true, options: ['Official', 'Club Manager', 'Player', 'Other'] },
      { name: 'suspectedName', label: 'Name of Suspected Individual', type: 'text', required: true },
      { name: 'violationDate', label: 'Date of Suspected Violation', type: 'date', required: true },
      { name: 'location', label: 'Location / Tournament', type: 'text', required: true },
      { name: 'description', label: 'Description of Suspected Violation', type: 'textarea', required: true },
      { name: 'evidence', label: 'Evidence', type: 'file', required: false, multiple: true },
    ],
    notifications: [
      { to: 'chairman@uaepf.com', subject: 'CONFIDENTIAL: Doping/Substance Abuse Report' },
    ],
  },

  // ─── FORM 14: Safeguarding Concern ───
  {
    id: 'safeguarding',
    title: 'Safeguarding Concern',
    category: 'welfare',
    hpaReference: 'Part 2, Rule 2.d',
    purpose: 'To report a safeguarding concern involving a minor. Anonymous reporting available.',
    icon: 'ShieldCheck',
    fields: [
      { name: 'anonymous', label: 'I wish to remain anonymous', type: 'checkbox', required: false },
      { name: 'yourName', label: 'Your Name', type: 'text', required: false, conditionalOn: { field: 'anonymous', value: false } },
      { name: 'concern', label: 'Nature of Concern', type: 'textarea', required: true },
      { name: 'personsInvolved', label: 'Person(s) Involved', type: 'text', required: true },
      { name: 'incidentDate', label: 'Date of Incident', type: 'date', required: true },
      { name: 'location', label: 'Location', type: 'text', required: true },
      { name: 'evidence', label: 'Evidence', type: 'file', required: false, multiple: true },
    ],
    notifications: [
      { to: 'chairman@uaepf.com, safeguarding.officer@uaepf.com', subject: 'URGENT: Safeguarding Concern Reported' },
    ],
  },

  // ─── FORM 15: Inter-Club Dispute ───
  {
    id: 'interclub-dispute',
    title: 'Inter-Club Dispute',
    category: 'disciplinary',
    hpaReference: 'Part 3 (Disciplinary)',
    purpose: 'For a club to raise a formal dispute with another club through the Federation.',
    fee: { amount: 1000, label: 'Dispute Filing Fee' },
    icon: 'Swords',
    fields: [
      { name: 'submittingClub', label: 'Submitting Club', type: 'select', required: true, options: UAE_CLUBS },
      { name: 'representative', label: 'Submitting Representative', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'text', required: true, placeholder: 'e.g., Club Manager, Chairman' },
      { name: 'disputeClub', label: 'Club in Dispute With', type: 'select', required: true, options: UAE_CLUBS },
      { name: 'disputeNature', label: 'Nature of Dispute', type: 'textarea', required: true },
      { name: 'stepsAlreadyTaken', label: 'Steps Already Taken to Resolve', type: 'textarea', required: true },
      { name: 'evidence', label: 'Evidence', type: 'file', required: false, multiple: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'Inter-Club Dispute: {submittingClub} vs {disputeClub}' },
    ],
  },

  // ─── FORM 16: Patron/Player Contract Dispute ───
  {
    id: 'contract-dispute',
    title: 'Patron/Player Contract Dispute',
    category: 'disciplinary',
    hpaReference: 'Part 2, Rule 1.h',
    purpose: 'For a patron or player to raise a contract dispute through the Federation.',
    fee: { amount: 1000, label: 'Dispute Filing Fee' },
    icon: 'FileText',
    fields: [
      { name: 'yourName', label: 'Your Name', type: 'text', required: true },
      { name: 'yourRole', label: 'Your Role', type: 'radio', required: true, options: ['Patron', 'Player'] },
      { name: 'otherPartyName', label: 'Other Party Name', type: 'text', required: true },
      { name: 'otherPartyRole', label: 'Other Party Role', type: 'radio', required: true, options: ['Patron', 'Player'] },
      { name: 'disputeNature', label: 'Nature of Dispute', type: 'textarea', required: true },
      { name: 'contract', label: 'Contract / Agreement', type: 'file', required: true },
      { name: 'evidence', label: 'Additional Evidence', type: 'file', required: false, multiple: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'Contract Dispute: {yourName} vs {otherPartyName}' },
    ],
  },

  // ─── FORM 17: General Complaint ───
  {
    id: 'general-complaint',
    title: 'General Complaint',
    category: 'governance',
    hpaReference: 'Part 3, Rule 2.a',
    purpose: 'For any person to raise a general complaint about polo activities in the UAE.',
    icon: 'MessageCircle',
    fields: [
      { name: 'yourName', label: 'Your Name', type: 'text', required: true },
      { name: 'yourRole', label: 'Your Role', type: 'select', required: true, options: ['Player', 'Patron', 'Club Official', 'Umpire', 'Fan', 'Other'] },
      { name: 'subject', label: 'Subject of Complaint', type: 'text', required: true },
      { name: 'description', label: 'Detailed Description', type: 'textarea', required: true },
      { name: 'evidence', label: 'Evidence', type: 'file', required: false, multiple: true },
      { name: 'desiredOutcome', label: 'Desired Outcome', type: 'textarea', required: false },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'General Complaint: {subject}' },
    ],
  },

  // ─── FORM 18: Coaching Licence Application ───
  {
    id: 'coaching-licence',
    title: 'Coaching Licence Application',
    category: 'coaching',
    hpaReference: 'Part 2, Rule 2.d',
    purpose: 'For an individual to apply for a coaching licence from the Federation.',
    fee: { amount: 500, label: 'Licence Fee' },
    icon: 'GraduationCap',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true },
      { name: 'dob', label: 'Date of Birth', type: 'date', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'mobile', label: 'Mobile', type: 'phone', required: true },
      { name: 'currentHandicap', label: 'Current Handicap', type: 'number', required: true },
      { name: 'yearsExperience', label: 'Years of Coaching Experience', type: 'number', required: true },
      { name: 'qualifications', label: 'Coaching Qualifications', type: 'textarea', required: true },
      { name: 'safeguardingCert', label: 'Safeguarding Certificate', type: 'file', required: true },
      { name: 'firstAidCert', label: 'First Aid Certificate', type: 'file', required: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'Coaching Licence Application: {fullName}' },
    ],
  },

  // ─── FORM 19: Returning Player Application ───
  {
    id: 'returning-player',
    title: 'Returning Player Application',
    category: 'membership',
    hpaReference: 'Part 2, Rule 1.b',
    purpose: 'For players returning to polo after a period of absence.',
    fee: { amount: 1500, label: 'Membership Fee' },
    icon: 'UserCheck',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true },
      { name: 'dob', label: 'Date of Birth', type: 'date', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'mobile', label: 'Mobile', type: 'phone', required: true },
      { name: 'lastSeason', label: 'Last Season Played', type: 'text', required: true, placeholder: 'e.g., 2022/23' },
      { name: 'lastHandicap', label: 'Last Handicap Held', type: 'number', required: true },
      { name: 'absenceReason', label: 'Reason for Absence', type: 'textarea', required: true },
      { name: 'mainClub', label: 'Main Club', type: 'select', required: true, options: UAE_CLUBS },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'Returning Player Application: {fullName}' },
    ],
  },

  // ─── FORM 20: New Club Application ───
  {
    id: 'new-club',
    title: 'New Club Application',
    category: 'club',
    hpaReference: 'Part 2, Annex F',
    purpose: 'For a new club to apply for affiliation with the UAE Polo Federation.',
    fee: { amount: 5000, label: 'Club Affiliation Fee' },
    icon: 'Building',
    fields: [
      { name: 'clubName', label: 'Club Name', type: 'text', required: true },
      { name: 'clubAddress', label: 'Club Address', type: 'address', required: true },
      { name: 'chairman', label: 'Club Chairman / Owner', type: 'text', required: true },
      { name: 'contactEmail', label: 'Contact Email', type: 'email', required: true },
      { name: 'contactPhone', label: 'Contact Phone', type: 'phone', required: true },
      { name: 'numFields', label: 'Number of Polo Fields', type: 'number', required: true },
      { name: 'numStables', label: 'Number of Stables', type: 'number', required: true },
      { name: 'poloManager', label: 'Proposed Polo Manager', type: 'text', required: true },
      { name: 'safetyOfficer', label: 'Proposed Safety Officer', type: 'text', required: true },
      { name: 'constitution', label: 'Club Constitution / Rules', type: 'file', required: true },
      { name: 'insurance', label: 'Insurance Certificate', type: 'file', required: true },
    ],
    notifications: [
      { to: 'chairman@uaepf.com, admin@uaepf.com', subject: 'New Club Affiliation Application: {clubName}' },
    ],
  },

  // ─── FORM 21: Change of Pony Ownership ───
  {
    id: 'pony-ownership',
    title: 'Change of Pony Ownership',
    category: 'equine',
    hpaReference: 'Equine Passport Regulations',
    purpose: 'To officially transfer the ownership of a polo pony.',
    fee: { amount: 100, label: 'Transfer Fee' },
    icon: 'ArrowLeftRight',
    fields: [
      { name: 'ponyName', label: 'Pony Name', type: 'text', required: true },
      { name: 'microchip', label: 'Pony Microchip Number', type: 'text', required: true },
      { name: 'currentOwner', label: 'Current Owner Name', type: 'text', required: true },
      { name: 'currentOwnerEmail', label: 'Current Owner Email', type: 'email', required: true },
      { name: 'newOwner', label: 'New Owner Name', type: 'text', required: true },
      { name: 'newOwnerEmail', label: 'New Owner Email', type: 'email', required: true },
      { name: 'billOfSale', label: 'Bill of Sale / Transfer Agreement', type: 'file', required: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: 'Change of Pony Ownership: {ponyName}' },
      { to: '{newOwnerEmail}', subject: 'Pony Ownership Transfer Confirmation: {ponyName}' },
    ],
  },

  // ─── FORM 22: Doctor's Certificate Submission ───
  {
    id: 'doctors-certificate',
    title: "Doctor's Certificate Submission",
    category: 'membership',
    hpaReference: 'Part 2, Rule 1.j',
    purpose: "For a player to submit a doctor's certificate confirming fitness to return to play after injury.",
    icon: 'Stethoscope',
    fields: [
      { name: 'playerName', label: 'Player Name', type: 'text', required: true },
      { name: 'injuryDate', label: 'Date of Injury', type: 'date', required: true },
      { name: 'injuryNature', label: 'Nature of Injury', type: 'textarea', required: true },
      { name: 'doctorName', label: "Doctor's Name", type: 'text', required: true },
      { name: 'certificate', label: "Doctor's Certificate", type: 'file', required: true },
      { name: 'declaration', label: 'I confirm I have been cleared by my doctor to return to play', type: 'checkbox', required: true },
    ],
    notifications: [
      { to: 'admin@uaepf.com', subject: "Doctor's Certificate: {playerName} — Cleared to Play" },
    ],
  },
];

export const FORM_CATEGORIES = {
  membership: { label: 'Membership & Registration', color: '#1A2B6D' },
  governance: { label: 'Governance & Complaints', color: '#8B6914' },
  equine: { label: 'Equine Management', color: '#2D5016' },
  tournament: { label: 'Tournament & Competition', color: '#6B1D1D' },
  welfare: { label: 'Welfare & Safety', color: '#B45309' },
  disciplinary: { label: 'Disciplinary', color: '#7C2D12' },
  coaching: { label: 'Coaching', color: '#1E3A5F' },
  club: { label: 'Club Administration', color: '#4A1D6B' },
};

export function getFormById(id: string): FormConfig | undefined {
  return FORMS.find(f => f.id === id);
}

export function getFormsByCategory(category: string): FormConfig[] {
  return FORMS.filter(f => f.category === category);
}

export function getPaidForms(): FormConfig[] {
  return FORMS.filter(f => f.fee && !f.fee.conditional);
}

export function getFreeForms(): FormConfig[] {
  return FORMS.filter(f => !f.fee);
}
