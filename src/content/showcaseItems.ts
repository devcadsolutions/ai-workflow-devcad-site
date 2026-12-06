import type { IllustrationKey, UseCaseDocument, WorkflowCategory, WorkflowId } from '../cms/types';
import { CASE_STUDIES, type CaseStudy } from './caseStudies';

export type ShowcaseItem = UseCaseDocument & { caseStudy?: CaseStudy };

const fallbackWorkflowIds: WorkflowId[] = [
  'sales-inquiry',
  'dental-clinic',
  'support-request',
  'internal-knowledge',
  'invoice-matching',
  'operations-reporting',
  'job-scheduling',
  'vendor-intake',
  'project-coordination',
  'sales-inquiry',
];

const fallbackIllustrations: IllustrationKey[] = [
  'inbox', 'dental', 'support', 'knowledge', 'invoice',
  'reporting', 'scheduling', 'intake', 'coordination', 'inbox',
];

function workflowCategory(study: CaseStudy): Exclude<WorkflowCategory, 'All'> {
  if (study.id === 'support') return 'Support & Docs';
  if (study.id === 'engineering') return 'CAD / AEC';
  if (study.id === 'inventory') return 'Finance & Admin';
  return 'Sales & Ops';
}

export const CASE_STUDY_SHOWCASE_ITEMS: ShowcaseItem[] = CASE_STUDIES.map((study, index) => ({
  _id: `case-study-${study.id}`,
  _type: 'useCase',
  id: fallbackWorkflowIds[index % fallbackWorkflowIds.length],
  category: workflowCategory(study),
  sampleBusiness: study.category.split(' · ')[0],
  title: study.headline,
  launchFeatured: true,
  plainOutcome: study.reportedOutcome,
  whatGoesIn: study.pain,
  whatAiHelpsWith: study.workflow,
  whatTeamControls: study.takeaway,
  whatToMeasure: study.firstTest,
  samplePreviewInput: '',
  samplePreviewOutput: '',
  illustrationKey: fallbackIllustrations[index % fallbackIllustrations.length],
  defaultMonthlyVolume: 0,
  defaultMinutesSaved: 0,
  caseStudy: study,
}));
