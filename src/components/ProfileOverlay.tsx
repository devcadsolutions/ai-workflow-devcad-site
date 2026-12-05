import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { SiteContent } from '../cms/types';

export type ProfileTab = 'overview' | 'services' | 'proof' | 'faq';

interface ProfileOverlayProps {
  content: SiteContent;
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
  onStartPilot: () => void;
  onOpenFullIndex: () => void;
  onClose: () => void;
}

export function ProfileOverlay({
  content,
  activeTab,
  onTabChange,
  onStartPilot,
  onOpenFullIndex,
  onClose,
}: ProfileOverlayProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(content.faqs[0]?.id ?? null);

  return (
    <motion.div
      role="region"
      aria-label="DevCad Solutions profile and process"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8, pointerEvents: 'none' }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-10 flex flex-col items-center justify-start px-6 pt-20 pb-20 overflow-y-auto sm:justify-center sm:pt-24 max-sm:bg-black/85"
    >
      <div className="w-full max-w-[540px] text-center text-white">
        {/* Minimal Profile Switch Tabs */}
        <div
          role="tablist"
          aria-label="Profile sections"
          className="mb-6 inline-flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] font-mono uppercase tracking-[0.08em]"
        >
          {(
            [
              ['overview', 'Overview'],
              ['services', 'Services'],
              ['proof', 'AEC Scope'],
              ['faq', 'FAQ'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeTab === key}
              onClick={() => onTabChange(key)}
              className={`min-h-11 px-2 transition-colors pb-1 border-b focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                activeTab === key
                  ? 'text-white border-white/80'
                  : 'text-white/45 border-transparent hover:text-white/80'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-5">
            <p className="text-[17px] sm:text-[19px] leading-[1.58] font-normal text-white/92">
              {content.brandName} connects your inbox, calendar, and spreadsheets so AI drafts routine quotes, patient triage, and admin checks—while your team approves every send.
            </p>
            <p className="text-[12px] font-mono uppercase tracking-[0.08em] text-white/50">
              {content.hero.availabilityLabel} · 4-GATE HUMAN APPROVAL
            </p>
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left border-t border-white/15">
              {content.processSteps.map((step) => (
                <div key={step._id} className="pt-3">
                  <div className="text-[10px] font-mono text-[#d4944c]">
                    {step.stepNumber}
                  </div>
                  <div className="mt-1 text-[13px] font-medium text-white">
                    {step.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-4 text-left">
            {content.services.map((srv) => (
              <div
                key={srv._id}
                className="border-b border-white/12 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#d4944c] mr-2">
                    {srv.order}
                  </span>
                  <span className="text-[15px] font-medium text-white">
                    {srv.title}
                  </span>
                </div>
                <p className="text-[13px] text-white/65 sm:max-w-[300px] sm:text-right">
                  {srv.whatClientGets}
                </p>
              </div>
            ))}
            <p className="pt-2 text-center text-[11px] font-mono uppercase tracking-[0.06em] text-white/45">
              {content.systemsEvaluated.slice(0, 4).join(' · ')}
            </p>
          </div>
        )}

        {activeTab === 'proof' && (
          <div className="space-y-4 text-left">
            <p className="text-[14px] leading-[1.55] text-white/85 text-center">
              {content.proofDeliverable.subtitle}
            </p>
            <div className="border-t border-white/15 pt-3 space-y-2.5">
              {content.proofDeliverable.scopeRows.map((row) => (
                <div
                  key={row.item}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-[13px]"
                >
                  <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#d4944c]">
                    {row.item}
                  </span>
                  <span className="sm:col-span-9 text-white/80">
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-center text-[11px] text-white/45">
              {content.proofDeliverable.disclaimer}
            </p>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="space-y-2 text-left max-h-[300px] overflow-y-auto pr-1">
            {content.faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq._id} className="border-b border-white/15 pb-2.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full min-h-11 px-2 flex items-center justify-between gap-3 py-1 text-left text-[14px] font-medium text-white hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-white/55 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-white/70">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Minimal Editorial Action Links (ref-jesper-profile.png) */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-[11px] font-medium uppercase tracking-[0.07em]">
          <button
            type="button"
            onClick={onStartPilot}
            className="min-h-11 px-2 inline-flex items-center text-white hover:text-[#d4944c] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            START PILOT
          </button>
          <button
            type="button"
            onClick={onOpenFullIndex}
            className="min-h-11 px-2 inline-flex items-center text-white/70 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ALL WORKFLOWS
          </button>
          <a
            href={`mailto:${content.contactEmail}`}
            className="min-h-11 px-2 inline-flex items-center text-white/70 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            EMAIL
          </a>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 px-2 inline-flex items-center text-white/50 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            BACK
          </button>
        </div>
      </div>
    </motion.div>
  );
}
