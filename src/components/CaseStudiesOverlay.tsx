import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { CASE_STUDIES, caseImageSmall } from '../content/caseStudies';
import { BUSINESS, hasOwnAiProject } from '../content/business';

interface CaseStudiesOverlayProps {
  initialIndex: number;
  onDiscuss: (useCase: string) => void;
  onClose: () => void;
}

export function CaseStudiesOverlay({ initialIndex, onDiscuss, onClose }: CaseStudiesOverlayProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const activeCase = CASE_STUDIES[activeIndex];

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollRef.current?.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [activeIndex]);

  const selectCase = (index: number, moveFocus = false) => {
    const nextIndex = (index + CASE_STUDIES.length) % CASE_STUDIES.length;
    setActiveIndex(nextIndex);
    if (moveFocus) {
      requestAnimationFrame(() => document.getElementById(`case-tab-${nextIndex}`)?.focus());
    }
  };

  return (
    <motion.div
      ref={scrollRef}
      role="region"
      aria-label="AI workflow case studies"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-10 overflow-y-auto bg-black/96 px-5 pt-20 pb-24 text-white sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <header className="flex items-start justify-between gap-6 border-b border-white/15 pb-5 sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#d4944c]">Evidence library · 10 examples</p>
            <h1 className="mt-2 max-w-3xl text-[clamp(1.8rem,4vw,3.2rem)] font-medium leading-[1.03] tracking-[-0.045em]">
              The workflow is real. So are the caveats.
            </h1>
          </div>
          <div className="flex shrink-0 items-start">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case studies"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/75 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {hasOwnAiProject() && (
          <section aria-label="Our own project" className="mt-5 border border-[#d4944c]/40 bg-[#d4944c]/[0.06] p-5 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#d4944c]">
              Our own project{BUSINESS.ownAiProject.client ? ` · ${BUSINESS.ownAiProject.client}` : ''}
            </p>
            <h2 className="mt-1 text-[clamp(1.2rem,2.4vw,1.6rem)] font-medium tracking-[-0.03em]">{BUSINESS.ownAiProject.title}</h2>
            <p className="mt-2 max-w-3xl text-[14px] leading-[1.6] text-white/75">{BUSINESS.ownAiProject.summary}</p>
            {BUSINESS.ownAiProject.result && <p className="mt-2 text-[14px] text-white">{BUSINESS.ownAiProject.result}</p>}
            {BUSINESS.ownAiProject.url && (
              <a href={BUSINESS.ownAiProject.url} target="_blank" rel="noopener" className="mt-2 inline-block text-[13px] text-white/75 underline underline-offset-4 hover:text-white">
                Read more
              </a>
            )}
          </section>
        )}

        <div
          role="tablist"
          aria-label="Choose a case study"
          className="mt-4 flex overflow-x-auto border-b border-white/15 scrollbar-thin"
        >
          {CASE_STUDIES.map((study, index) => (
            <button
              key={study.id}
              id={`case-tab-${index}`}
              type="button"
              role="tab"
              aria-controls="case-study-panel"
              aria-selected={index === activeIndex}
              tabIndex={index === activeIndex ? 0 : -1}
              onClick={() => selectCase(index)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight') {
                  event.preventDefault();
                  selectCase(activeIndex + 1, true);
                } else if (event.key === 'ArrowLeft') {
                  event.preventDefault();
                  selectCase(activeIndex - 1, true);
                } else if (event.key === 'Home') {
                  event.preventDefault();
                  selectCase(0, true);
                } else if (event.key === 'End') {
                  event.preventDefault();
                  selectCase(CASE_STUDIES.length - 1, true);
                }
              }}
              className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                index === activeIndex
                  ? 'border-[#d4944c] text-white'
                  : 'border-transparent text-white/50 hover:text-white/85'
              }`}
            >
              <span className="font-mono tabular-nums text-white/40">{String(index + 1).padStart(2, '0')}</span>
              <span>{study.short}</span>
            </button>
          ))}
        </div>

        <article
          id="case-study-panel"
          role="tabpanel"
          aria-labelledby={`case-tab-${activeIndex}`}
          className="pt-5"
        >
          <figure className="relative isolate aspect-[1.95/1] min-h-[300px] overflow-hidden bg-[#171717] max-sm:aspect-[1/1.05]">
            <img
              src={activeCase.image}
              srcSet={`${caseImageSmall(activeCase.image)} 800w, ${activeCase.image} 1600w`}
              sizes="(max-width: 1024px) 92vw, 1152px"
              alt={activeCase.imageAlt}
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 z-0 h-full w-full object-cover"
              onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
            />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/50 to-black/5 max-sm:bg-gradient-to-t max-sm:from-black/85 max-sm:via-black/35 max-sm:to-black/5" />
            <figcaption className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-8 md:p-10">
              <p className="text-[11px] text-white/75">{activeCase.category}</p>
              <h2 className="mt-2 max-w-3xl text-[clamp(1.55rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                {activeCase.headline}
              </h2>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {activeCase.before && (
                  <>
                    <span className="text-[clamp(1.15rem,2.5vw,1.8rem)] tracking-[-0.03em] text-white/70">{activeCase.before}</span>
                    <span aria-hidden="true" className="text-xl text-[#d4944c]">→</span>
                  </>
                )}
                <strong className="text-[clamp(2.25rem,7vw,4.75rem)] font-semibold leading-none tracking-[-0.065em] tabular-nums">
                  {activeCase.after}
                </strong>
                <span className="text-[12px] text-white/75">{activeCase.unit}</span>
              </div>
              <p className="mt-2 max-w-2xl text-[11px] leading-[1.45] text-white/70">{activeCase.metricNote}</p>
            </figcaption>
          </figure>

          <div className="flex flex-col gap-1 py-2 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <span>Illustrative image; not the business pictured. {activeCase.imageCredit}.</span>
            <a
              href={activeCase.imageSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Image source <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <section aria-label="Customer pain and potential value" className="grid border-y border-white/15 md:grid-cols-2">
            <div className="py-5 md:pr-8 md:py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#d4944c]">{activeCase.painLabel || 'Customer pain'}</p>
              <h3 className="mt-2 max-w-xl text-[clamp(1.15rem,2.4vw,1.8rem)] font-medium leading-[1.12] tracking-[-0.025em]">{activeCase.pain}</h3>
            </div>
            <div className="border-t border-white/15 py-5 md:border-l md:border-t-0 md:py-6 md:pl-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#d4944c]">What you could get</p>
              <h3 className="mt-2 max-w-xl text-[clamp(1.15rem,2.4vw,1.8rem)] font-medium leading-[1.12] tracking-[-0.025em]">{activeCase.summaryTitle}</h3>
              <p className="mt-3 max-w-2xl text-[13px] leading-[1.6] text-white/65">{activeCase.takeaway}</p>
            </div>
          </section>

          <section aria-label="A practical first test" className="flex flex-wrap items-center justify-between gap-5 border-b border-white/15 py-5">
            <div className="max-w-3xl">
              <h3 className="text-[12px] font-semibold">Your first test</h3>
              <p className="mt-2 text-[12px] leading-[1.6] text-white/65">{activeCase.firstTest}</p>
            </div>
            <button
              type="button"
              onClick={() => onDiscuss(activeCase.pilotUseCase)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center bg-white px-5 text-[12px] font-medium text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Discuss a similar workflow
            </button>
          </section>

          <details className="border-b border-white/15">
            <summary className="flex cursor-pointer list-inside items-center justify-between gap-4 py-4 text-[12px] font-medium text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              How it worked, sources &amp; caveats
              <span aria-hidden="true" className="text-lg font-light text-[#d4944c]">+</span>
            </summary>
            <div className="border-t border-white/10 pb-5 pt-4">
              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <h3 className="text-[11px] font-semibold">Background</h3>
                  <p className="mt-2 text-[11px] leading-[1.6] text-white/60">{activeCase.summary}</p>
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold">Workflow</h3>
                  <p className="mt-2 text-[11px] leading-[1.6] text-white/60">{activeCase.workflow}</p>
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold">Reported outcome</h3>
                  <p className="mt-2 text-[11px] leading-[1.6] text-white/60">{activeCase.reportedOutcome}</p>
                </div>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[11px] font-medium text-white/80">{activeCase.evidence}</p>
                <p className="mt-1 max-w-4xl text-[11px] leading-[1.55] text-white/55">{activeCase.caveat}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px]">
                  {activeCase.sources.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/80 underline underline-offset-3 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {source.label} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </details>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous case study"
                onClick={() => selectCase(activeIndex - 1)}
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/75 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span aria-live="polite" className="min-w-12 text-center font-mono text-[10px] tabular-nums text-white/55">
                {String(activeIndex + 1).padStart(2, '0')} / {String(CASE_STUDIES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Next case study"
                onClick={() => selectCase(activeIndex + 1)}
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/75 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </motion.div>
  );
}
