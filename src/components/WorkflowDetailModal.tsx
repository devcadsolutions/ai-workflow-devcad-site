import { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { DemoScenarioDocument, UseCaseDocument } from '../cms/types';
import {
  calculateMonthlyHoursSaved,
  mapUseCaseToDemoTab,
} from '../utils/workflowLogic';
import { WorkflowDiagramSection } from './WorkflowDiagramSection';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

interface WorkflowDetailModalProps {
  workflow: UseCaseDocument;
  scenarios: DemoScenarioDocument[];
  onClose: () => void;
  onDiscuss: (workflowLabel: string) => void;
}

export function WorkflowDetailModal({
  workflow,
  scenarios,
  onClose,
  onDiscuss,
}: WorkflowDetailModalProps) {
  const [monthlyVolume, setMonthlyVolume] = useState(workflow.defaultMonthlyVolume);
  const [minutesSaved, setMinutesSaved] = useState(workflow.defaultMinutesSaved);
  const [showHumanGate, setShowHumanGate] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogAccessibility(dialogRef);

  const matchedScenario = useMemo(() => {
    const mappedId = mapUseCaseToDemoTab(workflow.id);
    return (
      scenarios.find((s) => s.id === mappedId) ||
      scenarios[0]
    );
  }, [scenarios, workflow.id]);

  const estimatedHours = calculateMonthlyHoursSaved(monthlyVolume, minutesSaved);

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${workflow.sampleBusiness} workflow detail`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6 bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.985 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[1160px] max-h-[90vh] overflow-y-auto rounded-[18px] bg-[#fffffe] text-[#111111] shadow-2xl"
      >
        {/* Top-Right Circular Close Button (ref-jesper-detail2.png) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail sheet"
          className="sticky top-5 float-right mr-5 mt-5 z-20 min-w-11 min-h-11 w-11 h-11 rounded-full bg-[#111111] hover:bg-[#333333] text-white inline-flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Editorial Summary + Specs + Estimator */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#6b6661]">
                {workflow.category} · {workflow.sampleBusiness}
              </div>
              <h2 className="mt-2 text-[30px] sm:text-[36px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
                {workflow.title}
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.55] text-[#393430]">
                {workflow.plainOutcome}
              </p>
            </div>

            {/* Circular Arrow + Discuss Action Row (matches ref-jesper-detail2.png) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onDiscuss(workflow.title)}
                className="inline-flex items-center gap-2.5 group text-[14px] font-medium text-[#111111] hover:text-[#333333] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <span className="w-8 h-8 rounded-full bg-[#111111] text-white inline-flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="underline decoration-black/25 underline-offset-4 group-hover:decoration-black">
                  Discuss this workflow
                </span>
              </button>

              <span className="px-2.5 py-1 rounded-full bg-[#f1f1ef] text-[11px] font-mono uppercase tracking-[0.05em] text-[#555555]">
                PILOT READY
              </span>
            </div>

            {/* Structured Specs */}
            <dl className="pt-4 border-t border-black/10 space-y-2.5 text-[13px]">
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.05em] text-[#777777]">
                  Input
                </dt>
                <dd className="col-span-8 text-[#111111]">{workflow.whatGoesIn}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.05em] text-[#777777]">
                  AI draft
                </dt>
                <dd className="col-span-8 text-[#111111]">{workflow.whatAiHelpsWith}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.05em] text-[#777777]">
                  Team control
                </dt>
                <dd className="col-span-8 font-medium text-[#111111]">{workflow.whatTeamControls}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.05em] text-[#777777]">
                  Measure
                </dt>
                <dd className="col-span-8 text-[#393430]">{workflow.whatToMeasure}</dd>
              </div>
            </dl>

            {/* Interactive Pilot Hours Saved Calculator */}
            <div className="rounded-[12px] bg-[#f7f7f7] p-4 space-y-3.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#666666]">
                  Pilot time estimate
                </span>
                <span className="text-[22px] font-semibold tracking-[-0.02em] text-[#111111] tabular-nums">
                  {estimatedHours} hrs / mo
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[12px] text-[#393430]">
                    <label htmlFor="detail-volume">Monthly requests</label>
                    <span className="font-mono tabular-nums">{monthlyVolume}</span>
                  </div>
                  <input
                    id="detail-volume"
                    type="range"
                    min={20}
                    max={500}
                    step={10}
                    value={monthlyVolume}
                    onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                    className="mt-1 w-full accent-[#111111]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[12px] text-[#393430]">
                    <label htmlFor="detail-mins">Minutes saved per item</label>
                    <span className="font-mono tabular-nums">{minutesSaved} min</span>
                  </div>
                  <input
                    id="detail-mins"
                    type="range"
                    min={2}
                    max={30}
                    step={1}
                    value={minutesSaved}
                    onChange={(e) => setMinutesSaved(Number(e.target.value))}
                    className="mt-1 w-full accent-[#111111]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Sample Request Simulation + Animated Motion-Path Diagram */}
          <div className="lg:col-span-7 space-y-4">
            {/* Visual Panel 1: Live Sample Message -> Extracted Data -> AI Draft */}
            <div className="rounded-[14px] bg-[#141416] text-white p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/12">
                <span className="text-[11px] font-mono uppercase tracking-[0.07em] text-white/60">
                  {matchedScenario.sourceChannel} · {matchedScenario.receivedTime}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.06em] text-[#e09f5a]">
                  {matchedScenario.reviewStatusLabel}
                </span>
              </div>

              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.06em] text-white/45">
                  Incoming message ({matchedScenario.senderLabel})
                </div>
                <p className="mt-1 text-[14px] leading-[1.48] text-white/92">
                  {matchedScenario.id === workflow.id || workflow.id === 'dental-clinic'
                    ? matchedScenario.sampleInput
                    : workflow.samplePreviewInput}
                </p>
              </div>

              {/* Extracted Structured Fields */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {matchedScenario.extractedFields.map((field) => (
                  <div
                    key={field.label}
                    className="rounded-[8px] bg-white/6 border border-white/10 px-2.5 py-1.5"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-[0.05em] text-white/45">
                      {field.label}
                    </div>
                    <div className="mt-0.5 text-[12px] font-medium text-white">
                      {field.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Prepared Draft + Team Sign-Off */}
              <div className="rounded-[10px] bg-white/6 border border-white/12 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.06em] text-white/60">
                    Prepared draft for team sign-off
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHumanGate((prev) => !prev)}
                    className="text-[10.5px] font-mono uppercase tracking-[0.05em] text-[#e09f5a] hover:text-white transition-colors"
                  >
                    {showHumanGate ? 'Hide rule check' : 'Why staff review?'}
                  </button>
                </div>
                <p className="text-[13.5px] leading-[1.48] text-white/90">
                  {matchedScenario.draftReply}
                </p>
                {matchedScenario.sourceCitation && (
                  <div className="text-[11px] text-white/55">
                    {matchedScenario.sourceCitation}
                  </div>
                )}
                {showHumanGate && (
                  <div className="pt-2 border-t border-white/12 flex items-start gap-2 text-[12px] text-white/80">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#4d9b58] mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-white">{matchedScenario.nextStep}</strong>{' '}
                      {matchedScenario.humanReason}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Visual Panel 2: Interactive 4-Stage Motion-Path Workflow Diagram */}
            <WorkflowDiagramSection embedded />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
