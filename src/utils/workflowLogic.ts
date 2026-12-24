import type { DemoScenarioId, WorkflowId } from '../cms/types';

export interface InquiryFormPayload {
  name: string;
  email: string;
  company?: string;
  toolsUsed?: string;
  frequency?: string;
  useCase?: string;
  workflowDescription: string;
  website?: string; // Honeypot field (must stay empty)
  submissionId?: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  workflowDescription?: string;
  general?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: InquiryValidationErrors;
  sanitized: {
    name: string;
    email: string;
    company: string;
    toolsUsed: string;
    frequency: string;
    useCase: string;
    workflowDescription: string;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ALLOWLISTED_ANALYTICS_EVENTS = [
  'demo_opened',
  'use_case_selected',
  'inquiry_started',
  'inquiry_submitted',
  'cta_clicked',
] as const;

export type AnalyticsEventName = (typeof ALLOWLISTED_ANALYTICS_EVENTS)[number];

export function isAllowlistedEvent(name: string): name is AnalyticsEventName {
  return (ALLOWLISTED_ANALYTICS_EVENTS as readonly string[]).includes(name);
}

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

export function validateInquiryInput(payload: Partial<InquiryFormPayload>): ValidationResult {
  const errors: InquiryValidationErrors = {};

  const name = cleanText(payload.name, 120);
  const email = cleanText(payload.email, 160);
  const company = cleanText(payload.company, 120);
  const toolsUsed = cleanText(payload.toolsUsed, 240);
  const frequency = cleanText(payload.frequency, 80);
  const useCase = cleanText(payload.useCase, 80);
  const workflowDescription = cleanText(payload.workflowDescription, 2000);

  if (name.length < 2) {
    errors.name = 'Enter your name (at least 2 characters) so we know who to address.';
  }

  if (!email) {
    errors.email = 'Enter a work email address so we can reply with next steps.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'That email address looks incomplete—check for an @ symbol and domain (for example, name@company.com).';
  }

  if (workflowDescription.length < 15) {
    errors.workflowDescription =
      'Describe the repetitive task in at least 15 characters (what starts it, what tools are involved, and where it stalls).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      email,
      company,
      toolsUsed,
      frequency,
      useCase,
      workflowDescription,
    },
  };
}

/**
 * Pilot time-savings assumption calculator:
 * monthly volume × minutes saved per item ÷ 60
 */
export function calculateMonthlyHoursSaved(monthlyVolume: number, minutesSavedPerItem: number): number {
  if (!Number.isFinite(monthlyVolume) || !Number.isFinite(minutesSavedPerItem)) {
    return 0;
  }
  const safeVol = Math.max(0, Math.min(100000, monthlyVolume));
  const safeMins = Math.max(0, Math.min(240, minutesSavedPerItem));
  return Math.round(((safeVol * safeMins) / 60) * 10) / 10;
}

export function mapUseCaseToDemoTab(id: WorkflowId): DemoScenarioId {
  if (id === 'dental-clinic') return 'dental-clinic';
  if (id === 'support-request') return 'support-request';
  if (id === 'internal-knowledge' || id === 'vendor-intake') return 'internal-knowledge';
  if (id === 'invoice-matching' || id === 'operations-reporting') return 'invoice-matching';
  if (id === 'project-coordination') return 'project-coordination';
  return 'sales-inquiry';
}

export function buildPrefillNote(useCaseLabel: string): string {
  switch (useCaseLabel) {
    case 'Sales inquiry':
    case 'Sales inquiries':
      return 'We receive quote requests by email and web form and want to test extracting specs and drafting replies for team approval.';
    case 'Dental clinic':
    case 'Dental intake & chair booking':
    case 'Dental clinic intake & chair booking':
      return 'Our dental front desk handles patient SMS/form requests, HMO checks, and chair booking and wants draft slot replies for staff confirmation.';
    case 'Support request':
    case 'Customer support':
      return 'Our team answers recurring order and policy questions and wants draft responses linked to our help articles before sending.';
    case 'Internal knowledge':
      return 'Staff spend too long searching SOPs and project guides; we want to test referenced answers with clear escalation rules.';
    case 'Invoice check':
    case 'Invoice & PO matching':
      return 'Accounting checks supplier invoice PDFs against purchase orders manually and wants mismatches flagged before approval.';
    case 'Appointment & job dispatch':
      return 'We schedule site visits and jobs from incoming emails and want suggested time slots drafted for dispatcher confirmation.';
    case 'Vendor & client onboarding':
      return 'We review compliance packets manually and want missing permits, signatures, or dates flagged upfront.';
    case 'AEC coordination':
    case 'Project coordination (Autodesk & AEC)':
      return 'We want to turn weekly site meeting minutes and drawing registers into reviewed action items with missing owners highlighted.';
    case 'Operations reporting':
      return 'We want to summarize weekly changes from validated spreadsheet exports with a quick human sign-off step.';
    default:
      return '';
  }
}

export type ConnectorMotionStatus = 'idle' | 'active' | 'completed' | 'bypassed';

export interface WorkflowConnectorDescriptor {
  id: number;
  fromStage: number;
  toStage: number;
  startX: number;
  endX: number;
  pathD: string;
  arrowD: string;
}

export const WORKFLOW_CONNECTOR_PATHS: readonly WorkflowConnectorDescriptor[] = [
  {
    id: 0,
    fromStage: 0,
    toStage: 1,
    startX: 108,
    endX: 284,
    pathD: 'M 108 40 C 150 8, 242 8, 284 40',
    arrowD: 'M 277 32 L 285 40 L 274 41',
  },
  {
    id: 1,
    fromStage: 1,
    toStage: 2,
    startX: 308,
    endX: 484,
    pathD: 'M 308 40 C 350 8, 442 8, 484 40',
    arrowD: 'M 477 32 L 485 40 L 474 41',
  },
  {
    id: 2,
    fromStage: 2,
    toStage: 3,
    startX: 508,
    endX: 684,
    pathD: 'M 508 40 C 550 8, 642 8, 684 40',
    arrowD: 'M 677 32 L 685 40 L 674 41',
  },
];

export function getConnectorMotionState(
  connectorIndex: number,
  activeStage: number,
  showException: boolean,
): { status: ConnectorMotionStatus; showPulse: boolean; pulseTone: 'amber' | 'green' | 'red' } {
  if (showException) {
    if (connectorIndex === 2) {
      return { status: 'bypassed', showPulse: false, pulseTone: 'red' };
    }
    return { status: 'completed', showPulse: false, pulseTone: 'green' };
  }

  const clampedStage = Math.max(0, Math.min(3, activeStage));
  const activeConnectorIndex = Math.min(clampedStage, WORKFLOW_CONNECTOR_PATHS.length - 1);

  if (connectorIndex === activeConnectorIndex) {
    return {
      status: clampedStage === 3 ? 'completed' : 'active',
      showPulse: true,
      pulseTone: clampedStage === 3 ? 'green' : 'amber',
    };
  }

  if (connectorIndex < activeConnectorIndex) {
    return { status: 'completed', showPulse: false, pulseTone: 'green' };
  }

  return { status: 'idle', showPulse: false, pulseTone: 'amber' };
}

export function wrapCarouselIndex(index: number, count: number): number {
  if (count <= 0) return 0;
  const mod = index % count;
  return mod < 0 ? mod + count : mod;
}

export function shortestCarouselDelta(fromOffset: number, targetIndex: number, count: number): number {
  if (count <= 0) return 0;
  const normalizedCurrent = wrapCarouselIndex(fromOffset, count);
  const normalizedTarget = wrapCarouselIndex(targetIndex, count);
  let delta = normalizedTarget - normalizedCurrent;
  if (delta > count / 2) delta -= count;
  if (delta < -count / 2) delta += count;
  return delta;
}

export function computeCarouselWaveStrength(velocity: number): number {
  if (!Number.isFinite(velocity)) return 0;
  return Math.tanh(velocity * 1.45) * 0.92;
}

export function resolveDirectionalSnap(
  anchorIndex: number,
  currentTarget: number,
  threshold = 0.14,
): number {
  const delta = currentTarget - anchorIndex;
  if (Math.abs(delta) < threshold) {
    return Math.round(anchorIndex);
  }
  if (delta > 0) {
    return Math.max(Math.round(anchorIndex) + 1, Math.round(currentTarget));
  }
  return Math.min(Math.round(anchorIndex) - 1, Math.round(currentTarget));
}

export function getFeaturedWorkflowIds(): readonly WorkflowId[] {
  return [
    'sales-inquiry',
    'dental-clinic',
    'support-request',
    'internal-knowledge',
    'invoice-matching',
    'project-coordination',
  ] as const;
}


