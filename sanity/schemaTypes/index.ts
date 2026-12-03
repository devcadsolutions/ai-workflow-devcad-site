/**
 * Sanity Studio Schema Definitions for DevCad Solutions
 * Ready to mount in a Sanity project created at https://sanity.new/?utm_source=createtoday
 */

export const useCaseSchema = {
  name: 'useCase',
  title: 'Use Case',
  type: 'document',
  fields: [
    { name: 'id', title: 'Slug ID', type: 'string' },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'sampleBusiness', title: 'Sample Business', type: 'string' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'launchFeatured', title: 'Featured at Launch', type: 'boolean' },
    { name: 'plainOutcome', title: 'Plain-Language Outcome', type: 'text' },
    { name: 'whatGoesIn', title: 'What goes in', type: 'string' },
    { name: 'whatAiHelpsWith', title: 'What AI helps with', type: 'string' },
    { name: 'whatTeamControls', title: 'What your team controls', type: 'string' },
    { name: 'whatToMeasure', title: 'What to measure', type: 'string' },
    { name: 'samplePreviewInput', title: 'Sample Preview Input', type: 'text' },
    { name: 'samplePreviewOutput', title: 'Sample Preview Output', type: 'text' },
    { name: 'defaultMonthlyVolume', title: 'Default Monthly Volume', type: 'number' },
    { name: 'defaultMinutesSaved', title: 'Default Minutes Saved per Item', type: 'number' },
  ],
};

export const demoScenarioSchema = {
  name: 'demoScenario',
  title: 'Interactive Demo Scenario',
  type: 'document',
  fields: [
    { name: 'id', title: 'Scenario ID', type: 'string' },
    { name: 'tabLabel', title: 'Tab Label', type: 'string' },
    { name: 'sourceChannel', title: 'Source Channel', type: 'string' },
    { name: 'sampleInput', title: 'Sample Input', type: 'text' },
    { name: 'draftReply', title: 'AI Draft Reply', type: 'text' },
    { name: 'sourceCitation', title: 'Source Citation', type: 'string' },
    { name: 'nextStep', title: 'Next Step', type: 'text' },
    { name: 'humanReason', title: 'Why a Person Stays Involved', type: 'text' },
  ],
};

export const serviceOfferSchema = {
  name: 'serviceOffer',
  title: 'Service Offer',
  type: 'document',
  fields: [
    { name: 'order', title: 'Editorial Order (e.g. 01)', type: 'string' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'whatClientGets', title: 'What the client gets', type: 'text' },
    { name: 'whenToUseIt', title: 'When to use it', type: 'text' },
  ],
};

export const faqItemSchema = {
  name: 'faqItem',
  title: 'FAQ Item',
  type: 'document',
  fields: [
    { name: 'id', title: 'ID', type: 'string' },
    { name: 'question', title: 'Question', type: 'string' },
    { name: 'answer', title: 'Answer', type: 'text' },
  ],
};

export const schemaTypes = [
  useCaseSchema,
  demoScenarioSchema,
  serviceOfferSchema,
  faqItemSchema,
];
