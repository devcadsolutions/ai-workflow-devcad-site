import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import {
  WORKFLOW_CONNECTOR_PATHS,
  getConnectorMotionState,
} from '../utils/workflowLogic';
import {
  InboxPaperPlaneIcon,
  ProcessIllustration,
  SupportGuideIcon,
} from './Illustrations';

const PREMIUM_EASE = [0.4, 0, 0.2, 1] as const;

interface StageNode {
  id: number;
  systems: string;
  title: string;
  caption: string;
  summary: string;
}

const STAGES: StageNode[] = [
  {
    id: 0,
    systems: 'Inbox · SMS · Forms',
    title: '1. Message arrives',
    caption: 'Emails, patient texts, or PDFs enter one queue.',
    summary: 'Raw request queued with original attachments intact.',
  },
  {
    id: 1,
    systems: 'AI + Approved Docs',
    title: '2. AI prepares draft',
    caption: 'Pulls key fields and drafts a reply from your rules.',
    summary: 'Structured fields extracted alongside a cited draft reply.',
  },
  {
    id: 2,
    systems: 'Rules & checks',
    title: '3. Gaps get flagged',
    caption: 'Checks required dates, amounts, and missing info.',
    summary: 'Complete items move forward; incomplete items route to staff.',
  },
  {
    id: 3,
    systems: 'Staff · CRM · Sheet',
    title: '4. Team signs off',
    caption: 'Your owner reviews, edits if needed, and sends.',
    summary: 'Nothing reaches a client or ledger without approval.',
  },
];

const PULSE_COLORS = {
  amber: '#eb7a34',
  green: '#4d9b58',
  red: '#d9534f',
} as const;

function StageVisual({ index }: { index: number }) {
  if (index === 0) return <InboxPaperPlaneIcon className="w-11 h-11" />;
  if (index === 1) return <ProcessIllustration variant="gears" className="w-11 h-11" />;
  if (index === 2) return <ProcessIllustration variant="checklist" className="w-11 h-11" />;
  return <SupportGuideIcon className="w-11 h-11" />;
}

function MotionPathPulse({
  pathD,
  tone,
  testId,
}: {
  pathD: string;
  tone: 'amber' | 'green' | 'red';
  testId?: string;
}) {
  return (
    <motion.g
      data-testid={testId}
      style={{
        offsetPath: `path("${pathD}")`,
        offsetRotate: '0deg',
      }}
      initial={{ offsetDistance: '0%', opacity: 0.4 }}
      animate={{ offsetDistance: ['0%', '100%'], opacity: [0.4, 1, 1, 0] }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        repeatDelay: 0.6,
        ease: PREMIUM_EASE,
      }}
    >
      <circle
        cx={0}
        cy={0}
        r={4.2}
        fill={PULSE_COLORS[tone]}
        stroke="#1c1a18"
        strokeWidth="1.5"
      />
    </motion.g>
  );
}

const EXCEPTION_DETOUR_PATH = 'M 10 8 C 16 30, 38 34, 60 32';

export function WorkflowDiagramSection({ embedded = false }: { embedded?: boolean }) {
  const [activeStage, setActiveStage] = useState(1);
  const [showException, setShowException] = useState(false);

  const current = STAGES[activeStage];

  return (
    <section aria-label="How every workflow runs" className={embedded ? '' : 'py-4 md:py-8'}>
      <div className={embedded ? '' : 'mx-auto max-w-[920px] px-5 sm:px-8'}>
        <div
          className={
            embedded
              ? 'rounded-[12px] bg-[#f7f7f7] border border-black/8 p-5 sm:p-6'
              : 'rounded-[12px] bg-[#fffffe] p-6 sm:p-8'
          }
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#b1b2b6]/35">
            <div>
              <h2 className="text-[clamp(1.45rem,2.4vw,1.85rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#1c1a18]">
                How a connected workflow runs
              </h2>
              <p className="mt-1 text-[14px] text-[#393430]">
                Select any step to inspect how requests move from inbox to sign-off.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowException((prev) => {
                  const next = !prev;
                  if (next) setActiveStage(2);
                  return next;
                });
              }}
              aria-pressed={showException}
              className={`h-9 px-3.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b7955] ${
                showException
                  ? 'bg-[#d9534f]/12 text-[#1c1a18] border border-[#d9534f]/45'
                  : 'bg-[#f8f6f0] text-[#393430] hover:text-[#1c1a18]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-[#d9534f]" aria-hidden="true" />
              <span>{showException ? 'Showing incomplete item' : 'Trace incomplete item'}</span>
            </button>
          </div>

          <div className="mt-6 relative">
            {/* Motion-path curved connector arcs above stages */}
            <svg
              viewBox="0 0 800 48"
              fill="none"
              aria-hidden="true"
              data-testid="workflow-top-connectors"
              className="hidden md:block w-full aspect-[800/48] mb-1 pointer-events-none overflow-visible"
            >
              {WORKFLOW_CONNECTOR_PATHS.map((connector) => {
                const state = getConnectorMotionState(
                  connector.id,
                  activeStage,
                  showException,
                );
                const strokeColor =
                  state.status === 'completed'
                    ? '#4d9b58'
                    : state.status === 'active'
                      ? '#9b7955'
                      : '#b1b2b6';

                return (
                  <g
                    key={connector.id}
                    opacity={state.status === 'bypassed' ? 0.4 : 1}
                  >
                    <path
                      d={connector.pathD}
                      stroke={strokeColor}
                      strokeWidth="1.9"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                    />
                    <path
                      d={connector.arrowD}
                      stroke={strokeColor}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {state.showPulse && (
                      <MotionPathPulse
                        key={`connector-pulse-${connector.id}-${activeStage}`}
                        pathD={connector.pathD}
                        tone={state.pulseTone}
                        testId="workflow-connector-pulse"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                const isBypassed = showException && idx === 3;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setShowException(false);
                      setActiveStage(idx);
                    }}
                    className={`text-left rounded-[10px] p-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b7955] ${
                      isActive
                        ? 'bg-[#f8f6f0] ring-1 ring-[#1c1a18]'
                        : isBypassed
                          ? 'bg-[#f8f6f0]/50 opacity-50'
                          : 'bg-[#f8f6f0]/75 hover:bg-[#f8f6f0]'
                    }`}
                  >
                    <StageVisual index={idx} />
                    <div className="mt-3 text-[11.5px] font-medium text-[#9b7955]">
                      {stage.systems}
                    </div>
                    <div className="mt-0.5 text-[15px] font-semibold text-[#1c1a18]">
                      {stage.title}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-[1.45] text-[#393430]">
                      {stage.caption}
                    </p>
                  </button>
                );
              })}
            </div>

            {showException ? (
              <div className="mt-4 flex flex-col sm:flex-row items-center gap-4 rounded-[10px] border border-[#d9534f]/40 bg-[#d9534f]/6 p-4">
                <svg
                  viewBox="0 0 72 44"
                  fill="none"
                  aria-hidden="true"
                  className="w-14 h-9 shrink-0 overflow-visible"
                >
                  <path
                    d={EXCEPTION_DETOUR_PATH}
                    stroke="#d9534f"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M53 26 L62 32 L54 38"
                    stroke="#d9534f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <MotionPathPulse
                    pathD={EXCEPTION_DETOUR_PATH}
                    tone="red"
                    testId="exception-detour-pulse"
                  />
                </svg>
                <p className="text-[13.5px] text-[#1c1a18]">
                  <strong className="font-semibold">Stopped at Step 3:</strong> Missing dates, unknown revisions, or unclear insurance route directly to manual review instead of sending automatically.
                </p>
              </div>
            ) : (
              <div className="mt-5 pt-4 border-t border-[#b1b2b6]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13.5px] text-[#393430]">
                <span>
                  <strong className="font-semibold text-[#1c1a18]">{current.title}:</strong>{' '}
                  {current.summary}
                </span>
                <span className="text-[12px] text-[#393430]/75 shrink-0">
                  {current.systems}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
