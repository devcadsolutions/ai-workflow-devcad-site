export type WorkflowId =
  | 'sales-inquiry'
  | 'dental-clinic'
  | 'support-request'
  | 'internal-knowledge'
  | 'invoice-matching'
  | 'operations-reporting'
  | 'job-scheduling'
  | 'vendor-intake'
  | 'project-coordination';

export type WorkflowCategory =
  | 'All'
  | 'Dental & Clinics'
  | 'Sales & Ops'
  | 'Support & Docs'
  | 'Finance & Admin'
  | 'CAD / AEC';

export type IllustrationKey =
  | 'inbox'
  | 'dental'
  | 'support'
  | 'knowledge'
  | 'invoice'
  | 'reporting'
  | 'scheduling'
  | 'intake'
  | 'coordination';

export interface UseCaseDocument {
  _id: string;
  _type: 'useCase';
  id: WorkflowId;
  category: Exclude<WorkflowCategory, 'All'>;
  sampleBusiness: string;
  title: string;
  launchFeatured: boolean;
  plainOutcome: string;
  whatGoesIn: string;
  whatAiHelpsWith: string;
  whatTeamControls: string;
  whatToMeasure: string;
  samplePreviewInput: string;
  samplePreviewOutput: string;
  illustrationKey: IllustrationKey;
  defaultMonthlyVolume: number;
  defaultMinutesSaved: number;
}

export type DemoScenarioId =
  | 'sales-inquiry'
  | 'dental-clinic'
  | 'support-request'
  | 'internal-knowledge'
  | 'invoice-matching'
  | 'project-coordination';

export interface DemoScenarioDocument {
  _id: string;
  _type: 'demoScenario';
  id: DemoScenarioId;
  tabLabel: string;
  sourceChannel: string;
  senderLabel: string;
  receivedTime: string;
  sampleInput: string;
  extractedFields: Array<{ label: string; value: string }>;
  draftReply: string;
  sourceCitation?: string;
  nextStep: string;
  humanReason: string;
  reviewStatusLabel: string;
}

export interface ServiceOfferDocument {
  _id: string;
  _type: 'serviceOffer';
  order: string;
  title: string;
  whatClientGets: string;
  whenToUseIt: string;
}

export interface ProcessStepDocument {
  _id: string;
  _type: 'processStep';
  stepNumber: string;
  title: string;
  description: string;
  illustrationKey: 'calendar' | 'checklist' | 'gears' | 'rocket';
}

export interface ProofRow {
  item: string;
  detail: string;
}

export interface ProofDeliverableDocument {
  _id: string;
  _type: 'proofDeliverable';
  title: string;
  subtitle: string;
  disclaimer: string;
  problem: string;
  workflow: string;
  automatedStep: string;
  humanStep: string;
  scopeRows: ProofRow[];
}

export interface FaqDocument {
  _id: string;
  _type: 'faqItem';
  id: string;
  question: string;
  answer: string;
}

export interface SiteContent {
  brandName: string;
  wordmark: string;
  contactEmail: string;
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    availabilityLabel: string;
  };
  useCases: UseCaseDocument[];
  demoScenarios: DemoScenarioDocument[];
  services: ServiceOfferDocument[];
  systemsEvaluated: string[];
  processSteps: ProcessStepDocument[];
  proofDeliverable: ProofDeliverableDocument;
  faqs: FaqDocument[];
}
