import type { SiteContent } from './types';
import { CONTACT_EMAIL } from '../utils/env';

export const SEED_SITE_CONTENT: SiteContent = {
  brandName: 'DevCad Solutions',
  wordmark: 'devcad solutions',
  contactEmail: CONTACT_EMAIL,
  hero: {
    headline: 'Put AI to work in your business',
    subheadline:
      'Connect your inbox, calendar, and spreadsheets so AI drafts the routine work and your team signs off before anything sends.',
    primaryCta: 'Discuss your workflow',
    secondaryCta: 'See a sample request',
    availabilityLabel: 'Accepting pilot inquiries for this quarter',
  },
  useCases: [
    {
      _id: 'uc-sales-inquiry',
      _type: 'useCase',
      id: 'sales-inquiry',
      category: 'Sales & Ops',
      sampleBusiness: 'Custom print & display shop',
      title: 'Sales inquiries',
      launchFeatured: true,
      plainOutcome:
        'Turn quote emails and web leads into structured specs and draft replies.',
      whatGoesIn: 'Forms & inbox',
      whatAiHelpsWith: 'Extracts specs + drafts reply',
      whatTeamControls: 'Scope, pricing & send',
      whatToMeasure: 'Response time',
      samplePreviewInput: '“Quote 12 display stands for May 18 in Makati?”',
      samplePreviewOutput: 'Qty: 12 · May 18 · Makati — asks for dimensions.',
      illustrationKey: 'inbox',
      defaultMonthlyVolume: 140,
      defaultMinutesSaved: 7,
    },
    {
      _id: 'uc-dental-clinic',
      _type: 'useCase',
      id: 'dental-clinic',
      category: 'Dental & Clinics',
      sampleBusiness: 'Dental clinic (Dentist)',
      title: 'Dental intake & chair booking',
      launchFeatured: true,
      plainOutcome:
        'Triage patient messages, note symptoms and HMO coverage, and suggest open chair times.',
      whatGoesIn: 'Patient SMS / form + calendar',
      whatAiHelpsWith: 'Extracts concern + drafts slot',
      whatTeamControls: 'Front desk & dentist approve',
      whatToMeasure: 'No-show & reply speed',
      samplePreviewInput: '“Lower molar ache + HMO card — open Thursday AM?”',
      samplePreviewOutput: 'Proposes Thu 10:30 AM slot + requests HMO ID check.',
      illustrationKey: 'dental',
      defaultMonthlyVolume: 190,
      defaultMinutesSaved: 6,
    },
    {
      _id: 'uc-support-request',
      _type: 'useCase',
      id: 'support-request',
      category: 'Support & Docs',
      sampleBusiness: 'Online retail & fulfillment',
      title: 'Customer support',
      launchFeatured: true,
      plainOutcome:
        'Draft policy-cited answers and flag edge cases before anything sends.',
      whatGoesIn: 'Tickets & help docs',
      whatAiHelpsWith: 'Drafts cited reply',
      whatTeamControls: 'Exceptions & sign-off',
      whatToMeasure: 'Time per ticket',
      samplePreviewInput: '“Can I change my delivery address?”',
      samplePreviewOutput: 'Cites Delivery Policy §2 + queues order check.',
      illustrationKey: 'support',
      defaultMonthlyVolume: 210,
      defaultMinutesSaved: 5,
    },
    {
      _id: 'uc-internal-knowledge',
      _type: 'useCase',
      id: 'internal-knowledge',
      category: 'Support & Docs',
      sampleBusiness: 'Multi-branch service business',
      title: 'Internal knowledge',
      launchFeatured: false,
      plainOutcome:
        'Let staff pull exact rules from SOPs and manuals with source links.',
      whatGoesIn: 'SOPs & manuals',
      whatAiHelpsWith: 'Finds rule + links doc',
      whatTeamControls: 'Doc access & updates',
      whatToMeasure: 'Search time',
      samplePreviewInput: '“Who approves a project purchase?”',
      samplePreviewOutput: 'Quotes Purchasing SOP §3 + flags thresholds.',
      illustrationKey: 'knowledge',
      defaultMonthlyVolume: 165,
      defaultMinutesSaved: 6,
    },
    {
      _id: 'uc-invoice-matching',
      _type: 'useCase',
      id: 'invoice-matching',
      category: 'Finance & Admin',
      sampleBusiness: 'Hardware & supply accounting',
      title: 'Invoice & PO matching',
      launchFeatured: false,
      plainOutcome:
        'Compare supplier PDFs against purchase orders and highlight price or qty mismatches.',
      whatGoesIn: 'Supplier PDF + PO sheet',
      whatAiHelpsWith: 'Matches lines + flags gaps',
      whatTeamControls: 'Approves payment batch',
      whatToMeasure: 'Reconciliation time',
      samplePreviewInput: 'Invoice #8841 PDF vs. PO-2094 line items',
      samplePreviewOutput: 'Flags 1 unit price variance (+₱450) for accounting.',
      illustrationKey: 'invoice',
      defaultMonthlyVolume: 180,
      defaultMinutesSaved: 8,
    },
    {
      _id: 'uc-operations-reporting',
      _type: 'useCase',
      id: 'operations-reporting',
      category: 'Sales & Ops',
      sampleBusiness: 'Wholesale & distribution ops',
      title: 'Operations reporting',
      launchFeatured: false,
      plainOutcome:
        'Summarize weekly changes from validated spreadsheet exports without touching formulas.',
      whatGoesIn: 'Validated CSV / Sheet',
      whatAiHelpsWith: 'Writes change summary',
      whatTeamControls: 'Verifies totals & acts',
      whatToMeasure: 'Prep time',
      samplePreviewInput: 'Weekly branch dispatch export (48 rows)',
      samplePreviewOutput: 'Highlights 3 late dispatches + 2 SKU variances.',
      illustrationKey: 'reporting',
      defaultMonthlyVolume: 24,
      defaultMinutesSaved: 28,
    },
    {
      _id: 'uc-job-scheduling',
      _type: 'useCase',
      id: 'job-scheduling',
      category: 'Sales & Ops',
      sampleBusiness: 'HVAC & repair dispatch',
      title: 'Appointment & job dispatch',
      launchFeatured: false,
      plainOutcome:
        'Turn booking messages and crew calendars into proposed time slots for quick confirmation.',
      whatGoesIn: 'Booking email + calendar',
      whatAiHelpsWith: 'Suggests open slot + draft',
      whatTeamControls: 'Confirms crew & sends',
      whatToMeasure: 'Booking turnaround',
      samplePreviewInput: '“Need site inspection in Pasig Tuesday afternoon.”',
      samplePreviewOutput: 'Proposes Tue 2:00 PM slot near Pasig route.',
      illustrationKey: 'scheduling',
      defaultMonthlyVolume: 90,
      defaultMinutesSaved: 6,
    },
    {
      _id: 'uc-vendor-intake',
      _type: 'useCase',
      id: 'vendor-intake',
      category: 'Finance & Admin',
      sampleBusiness: 'Law, tax & onboarding team',
      title: 'Vendor & client onboarding',
      launchFeatured: false,
      plainOutcome:
        'Check submitted compliance packets for missing permits, dates, or signatures.',
      whatGoesIn: 'Forms & attached PDFs',
      whatAiHelpsWith: 'Builds missing-item list',
      whatTeamControls: 'Grants vendor approval',
      whatToMeasure: 'Onboarding cycle',
      samplePreviewInput: 'New contractor packet (4 PDFs uploaded)',
      samplePreviewOutput: 'Flags expired insurance cert + missing tax ID.',
      illustrationKey: 'intake',
      defaultMonthlyVolume: 45,
      defaultMinutesSaved: 14,
    },
    {
      _id: 'uc-project-coordination',
      _type: 'useCase',
      id: 'project-coordination',
      category: 'CAD / AEC',
      sampleBusiness: 'Engineering & CAD studio',
      title: 'Project coordination (Autodesk & AEC)',
      launchFeatured: false,
      plainOutcome:
        'Convert site meeting minutes and drawing registers into action items with missing owners flagged.',
      whatGoesIn: 'Minutes & drawing log',
      whatAiHelpsWith: 'Drafts actions + flags gaps',
      whatTeamControls: 'Engineer confirms owners',
      whatToMeasure: 'Minutes prep time',
      samplePreviewInput: 'Site call notes + Autodesk submittal log',
      samplePreviewOutput: 'Lists 7 actions, flags 2 missing dates for engineer.',
      illustrationKey: 'coordination',
      defaultMonthlyVolume: 36,
      defaultMinutesSaved: 22,
    },
  ],
  demoScenarios: [
    {
      _id: 'demo-sales-inquiry',
      _type: 'demoScenario',
      id: 'sales-inquiry',
      tabLabel: 'Sales inquiry',
      sourceChannel: 'Print Shop · quotes@',
      senderLabel: 'Inbound event inquiry',
      receivedTime: '09:14',
      sampleInput:
        '“Can you quote 12 branded display stands for our event on May 18? Can you deliver to Makati?”',
      extractedFields: [
        { label: 'Quantity', value: '12 units' },
        { label: 'Event date', value: 'May 18' },
        { label: 'Destination', value: 'Makati' },
        { label: 'Missing', value: 'Dimensions & window' },
      ],
      draftReply:
        '“Thanks for reaching out. Could you share the stand dimensions and your preferred delivery date so we can prepare a quote?”',
      nextStep: 'Staff checks workshop capacity and approves sending.',
      humanReason:
        'A coordinator confirms capacity, cutoffs, and pricing before anything goes to the buyer.',
      reviewStatusLabel: 'Waiting for sales review',
    },
    {
      _id: 'demo-dental-clinic',
      _type: 'demoScenario',
      id: 'dental-clinic',
      tabLabel: 'Dental clinic',
      sourceChannel: 'Dentist Front Desk · SMS',
      senderLabel: 'Patient booking inquiry',
      receivedTime: '09:38',
      sampleInput:
        '“Hi, I have a dull ache on my lower right molar and Maxicare HMO. Do you have an opening Thursday morning?”',
      extractedFields: [
        { label: 'Concern', value: 'Lower right molar' },
        { label: 'Coverage', value: 'Maxicare HMO' },
        { label: 'Requested', value: 'Thu morning' },
        { label: 'Chair slot', value: 'Thu 10:30 AM' },
      ],
      draftReply:
        '“Dr. Santos has a 10:30 AM checkup slot open this Thursday. Please reply with your birth date and HMO card number so our front desk can confirm coverage and hold your chair.”',
      sourceCitation: 'Matched against sample Clinic Schedule & HMO Eligibility checklist',
      nextStep: 'Front desk verifies HMO card status and locks the chair.',
      humanReason:
        'Clinical urgency, dentist chair length, and insurance eligibility always require clinic staff sign-off.',
      reviewStatusLabel: 'Awaiting front-desk check',
    },
    {
      _id: 'demo-support-request',
      _type: 'demoScenario',
      id: 'support-request',
      tabLabel: 'Support request',
      sourceChannel: 'Retail Queue · #4182',
      senderLabel: 'Customer order question',
      receivedTime: '10:42',
      sampleInput:
        '“Can I change my delivery address after placing my order?”',
      extractedFields: [
        { label: 'Topic', value: 'Address change' },
        { label: 'Policy match', value: 'Delivery Changes, §2' },
        { label: 'Check needed', value: 'Fulfillment status' },
      ],
      draftReply:
        '“If the order has not shipped, contact support with your order reference to request an address change.”',
      sourceCitation: 'Source: sample Delivery Changes policy, section 2',
      nextStep:
        'Staff checks order status; if shipped, routes to carrier rerouting.',
      humanReason:
        'Live fulfillment status and courier fees require a coordinator check.',
      reviewStatusLabel: 'Pending order check',
    },
    {
      _id: 'demo-internal-knowledge',
      _type: 'demoScenario',
      id: 'internal-knowledge',
      tabLabel: 'Internal knowledge',
      sourceChannel: 'Branch Ops · Policy Lookup',
      senderLabel: 'Operations coordinator',
      receivedTime: '14:05',
      sampleInput: '“Who approves a project purchase?”',
      extractedFields: [
        { label: 'Document', value: 'Purchasing SOP, §3' },
        { label: 'Approver', value: 'Project lead (in budget)' },
        { label: 'Gap flagged', value: 'Over-budget threshold' },
      ],
      draftReply:
        '“The project lead approves routine purchases within the project budget.”',
      sourceCitation: 'Source: sample Purchasing SOP, section 3',
      nextStep:
        'Refer edge cases or missing thresholds to the project lead.',
      humanReason:
        'Budget exceptions and non-standard purchases stay with the project lead.',
      reviewStatusLabel: 'Referred on exception',
    },
    {
      _id: 'demo-invoice-matching',
      _type: 'demoScenario',
      id: 'invoice-matching',
      tabLabel: 'Invoice check',
      sourceChannel: 'Accounting AP · ap@',
      senderLabel: 'Supplier PDF attachment',
      receivedTime: '15:20',
      sampleInput:
        '“Attached Invoice #8841 for 40 steel brackets @ ₱1,250 each (PO-2094).”',
      extractedFields: [
        { label: 'PO ref', value: 'PO-2094' },
        { label: 'Qty match', value: '40 / 40 matched' },
        { label: 'Price variance', value: '+₱450 vs PO' },
        { label: 'Status', value: 'Hold for AP check' },
      ],
      draftReply:
        '“Flagged for accounting: Invoice #8841 shows ₱1,250/unit vs. ₱1,238.75/unit on PO-2094 (+₱450 total variance).”',
      sourceCitation: 'Matched against sample PO-2094 ledger row',
      nextStep:
        'Accounting verifies the rate update or requests a revised supplier invoice.',
      humanReason:
        'AI flags discrepancies, while accounting holds final approval before any payment posts.',
      reviewStatusLabel: 'Variance flagged',
    },
    {
      _id: 'demo-project-coordination',
      _type: 'demoScenario',
      id: 'project-coordination',
      tabLabel: 'AEC coordination',
      sourceChannel: 'Autodesk ACC · Weekly Sync',
      senderLabel: 'Site meeting transcript',
      receivedTime: '16:10',
      sampleInput:
        '“Update duct routing on Sheet M-204 before Friday pour; confirm riser clash with structural.”',
      extractedFields: [
        { label: 'Sheet ID', value: 'M-204 (Rev 3)' },
        { label: 'Due date', value: 'Friday' },
        { label: 'Owner', value: 'Missing (unassigned)' },
        { label: 'Next gate', value: 'Project engineer' },
      ],
      draftReply:
        '“Action item drafted: Revise duct routing on M-204 (Rev 3) and coordinate riser clash before Friday. Needs assigned owner.”',
      sourceCitation: 'Cross-checked against sample Submittal Register',
      nextStep:
        'Project engineer assigns the MEP owner and approves adding to the tracker.',
      humanReason:
        'Drawings, revisions, and schedule commitments always require engineer sign-off.',
      reviewStatusLabel: 'Awaiting owner assignment',
    },
  ],
  services: [
    {
      _id: 'srv-assessment',
      _type: 'serviceOffer',
      order: '01',
      title: 'Workflow assessment',
      whatClientGets:
        'Workflow map, opportunity shortlist, permissions check, and pilot scope.',
      whenToUseIt:
        'You feel the bottleneck and want one clear starting point.',
    },
    {
      _id: 'srv-pilot',
      _type: 'serviceOffer',
      order: '02',
      title: 'Pilot implementation',
      whatClientGets:
        'One connected workflow, human review step, test cases, and baseline comparison.',
      whenToUseIt:
        'You have a repeatable process and an owner to review drafts.',
    },
    {
      _id: 'srv-rollout',
      _type: 'serviceOffer',
      order: '03',
      title: 'Rollout and support',
      whatClientGets:
        'Production setup, team training, manual fallback guide, and ongoing support.',
      whenToUseIt:
        'The pilot meets your accuracy targets and is ready for daily use.',
    },
  ],
  systemsEvaluated: [
    'Email & shared inboxes (Gmail, M365)',
    'Web forms & webhooks',
    'Document libraries (Drive, SharePoint)',
    'Spreadsheets (Sheets, Excel, CSV)',
    'CRMs & ticketing (HubSpot, Zendesk)',
    'Autodesk Construction Cloud & Revit schedules',
  ],
  processSteps: [
    {
      _id: 'proc-1',
      _type: 'processStep',
      stepNumber: '01',
      title: 'Pick a workflow',
      description:
        'Pinpoint the repetitive task, its owner, and current handling time.',
      illustrationKey: 'calendar',
    },
    {
      _id: 'proc-2',
      _type: 'processStep',
      stepNumber: '02',
      title: 'Agree on the pilot',
      description:
        'Set data boundaries, review rules, exceptions, and pass criteria.',
      illustrationKey: 'checklist',
    },
    {
      _id: 'proc-3',
      _type: 'processStep',
      stepNumber: '03',
      title: 'Build and test',
      description:
        'Connect approved tools with least privilege and test real samples.',
      illustrationKey: 'gears',
    },
    {
      _id: 'proc-4',
      _type: 'processStep',
      stepNumber: '04',
      title: 'Roll out and hand over',
      description:
        'Deploy after sign-off, train reviewers, and document manual fallbacks.',
      illustrationKey: 'rocket',
    },
  ],
  proofDeliverable: {
    _id: 'proof-aec-pilot',
    _type: 'proofDeliverable',
    title: 'Sample deliverable: Pilot scope & workflow map',
    subtitle:
      'From our CAD/BIM and systems integration practice—showing how a repeatable task stays under team control.',
    disclaimer:
      'Illustrative Autodesk / AEC sample. Client metrics are published only with permission.',
    problem:
      'Coordinators spend hours after design meetings pulling actions from raw notes and cross-checking drawing registers.',
    workflow:
      'Meeting notes + submittal register → structured action draft → engineer review → project log.',
    automatedStep:
      'Extracts action items, matches sheet IDs to the register, and flags missing owners or dates.',
    humanStep:
      'Project engineer confirms owners, dates, and scope before anything posts.',
    scopeRows: [
      {
        item: 'Scope',
        detail: 'One project folder, weekly minutes, and approved submittal register.',
      },
      {
        item: 'Permissions',
        detail: 'Read-only register access; writes draft rows to a review queue only.',
      },
      {
        item: 'Exceptions',
        detail: 'Ambiguous revisions or missing owners go straight to manual review.',
      },
      {
        item: 'Acceptance',
        detail: 'Coordinator reviews in under 8 minutes before rollout.',
      },
    ],
  },
  faqs: [
    {
      _id: 'faq-tools',
      _type: 'faqItem',
      id: 'tools',
      question: 'Do we need to change our current tools?',
      answer:
        'Usually no—we check what your current tools support and flag any required permissions or licenses upfront.',
    },
    {
      _id: 'faq-wrong-answer',
      _type: 'faqItem',
      id: 'wrong-answer',
      question: 'What if AI gives the wrong answer?',
      answer:
        'Every pilot defines where a person reviews drafts and routes uncertain or out-of-scope requests to manual handling.',
    },
    {
      _id: 'faq-one-department',
      _type: 'faqItem',
      id: 'one-department',
      question: 'Can we start with one department?',
      answer:
        'Yes. Pilots focus on one workflow, one named owner, and clear criteria before expanding.',
    },
    {
      _id: 'faq-business-data',
      _type: 'faqItem',
      id: 'business-data',
      question: 'What happens to our business data?',
      answer:
        'Before connecting anything, we document what data moves, where it runs, who has access, and retention limits.',
    },
    {
      _id: 'faq-cost',
      _type: 'faqItem',
      id: 'cost',
      question: 'How much will setup cost?',
      answer:
        'We quote after reviewing your workflow, separating setup, usage charges, and ongoing support as distinct line items.',
    },
  ],
};
