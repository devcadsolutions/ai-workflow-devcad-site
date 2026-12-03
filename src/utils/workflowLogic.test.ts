import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateInquiryInput,
  calculateMonthlyHoursSaved,
  mapUseCaseToDemoTab,
  buildPrefillNote,
  isAllowlistedEvent,
  WORKFLOW_CONNECTOR_PATHS,
  getConnectorMotionState,
  wrapCarouselIndex,
  shortestCarouselDelta,
  computeCarouselWaveStrength,
  resolveDirectionalSnap,
  getFeaturedWorkflowIds,
} from './workflowLogic';

test('validateInquiryInput rejects missing name, bad email, and short workflow description', () => {
  const result = validateInquiryInput({
    name: 'A',
    email: 'not-an-email',
    workflowDescription: 'Too short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.workflowDescription);
});

test('validateInquiryInput accepts valid pilot inquiry and trims fields', () => {
  const result = validateInquiryInput({
    name: '  Elena Reyes  ',
    email: 'elena@reyesbuild.ph',
    company: ' Reyes Build ',
    toolsUsed: 'Gmail, Google Sheets',
    frequency: 'Daily',
    useCase: 'Sales inquiry',
    workflowDescription: 'We receive 25 RFQ emails a day and manually copy quantities into our quoting sheet.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Elena Reyes');
  assert.equal(result.sanitized.company, 'Reyes Build');
});

test('calculateMonthlyHoursSaved implements monthlyVolume * minutesSaved / 60 rounded to 0.1h', () => {
  assert.equal(calculateMonthlyHoursSaved(140, 7), 16.3);
  assert.equal(calculateMonthlyHoursSaved(120, 5), 10);
  assert.equal(calculateMonthlyHoursSaved(-10, 5), 0);
});

test('mapUseCaseToDemoTab routes featured and extended use cases cleanly', () => {
  assert.equal(mapUseCaseToDemoTab('sales-inquiry'), 'sales-inquiry');
  assert.equal(mapUseCaseToDemoTab('dental-clinic'), 'dental-clinic');
  assert.equal(mapUseCaseToDemoTab('support-request'), 'support-request');
  assert.equal(mapUseCaseToDemoTab('internal-knowledge'), 'internal-knowledge');
  assert.equal(mapUseCaseToDemoTab('invoice-matching'), 'invoice-matching');
  assert.equal(mapUseCaseToDemoTab('project-coordination'), 'project-coordination');
});

test('buildPrefillNote produces specific non-empty guidance for known workflows', () => {
  assert.ok(buildPrefillNote('Sales inquiry').includes('quote requests'));
  assert.ok(buildPrefillNote('Dental clinic').includes('dental front desk'));
  assert.ok(buildPrefillNote('Invoice check').includes('purchase orders'));
  assert.ok(buildPrefillNote('AEC coordination').includes('drawing registers'));
  assert.equal(buildPrefillNote('Custom'), '');
});

test('isAllowlistedEvent rejects unknown or arbitrary event names', () => {
  assert.equal(isAllowlistedEvent('demo_opened'), true);
  assert.equal(isAllowlistedEvent('inquiry_submitted'), true);
  assert.equal(isAllowlistedEvent('arbitrary_injection'), false);
});

test('getConnectorMotionState drives active, completed, and exception bypass paths', () => {
  assert.equal(WORKFLOW_CONNECTOR_PATHS.length, 3);

  assert.deepEqual(getConnectorMotionState(0, 0, false), {
    status: 'active',
    showPulse: true,
    pulseTone: 'amber',
  });
  assert.deepEqual(getConnectorMotionState(1, 0, false), {
    status: 'idle',
    showPulse: false,
    pulseTone: 'amber',
  });

  // Final stage highlights completion arrival in green on connector 2
  assert.deepEqual(getConnectorMotionState(2, 3, false), {
    status: 'completed',
    showPulse: true,
    pulseTone: 'green',
  });

  // Exception bypasses Gate 4 connector
  assert.deepEqual(getConnectorMotionState(2, 2, true), {
    status: 'bypassed',
    showPulse: false,
    pulseTone: 'red',
  });
  assert.deepEqual(getConnectorMotionState(1, 2, true), {
    status: 'completed',
    showPulse: false,
    pulseTone: 'green',
  });
});

test('carousel spatial math wraps indices, takes shortest ring path, and bounds wave curl', () => {
  assert.equal(wrapCarouselIndex(-1, 6), 5);
  assert.equal(wrapCarouselIndex(7, 6), 1);
  assert.equal(shortestCarouselDelta(5, 0, 6), 1);
  assert.equal(shortestCarouselDelta(0, 5, 6), -1);
  assert.ok(Math.abs(shortestCarouselDelta(1.2, 3, 6) - 1.8) < 1e-9);

  const highPos = computeCarouselWaveStrength(100);
  const highNeg = computeCarouselWaveStrength(-100);
  assert.ok(highPos > 0.8 && highPos < 1.0);
  assert.ok(highNeg < -0.8 && highNeg > -1.0);
  assert.equal(computeCarouselWaveStrength(Number.NaN), 0);

  assert.equal(resolveDirectionalSnap(0, 0.24), 1);
  assert.equal(resolveDirectionalSnap(0, -0.22), -1);
  assert.equal(resolveDirectionalSnap(2, 2.05), 2);
  assert.equal(resolveDirectionalSnap(0, 1.7), 2);

  const featured = getFeaturedWorkflowIds();
  assert.equal(featured.length, 6);
  assert.equal(featured.includes('dental-clinic'), true);
});


