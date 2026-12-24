import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { PRIVACY_UPDATED, privacySections } from '../content/privacy';

interface PrivacyOverlayProps {
  onClose: () => void;
}

export function PrivacyOverlay({ onClose }: PrivacyOverlayProps) {
  const sections = privacySections();

  return (
    <motion.div
      role="region"
      aria-label="Privacy notice"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-10 overflow-y-auto bg-black/96 px-5 pt-20 pb-24 text-white sm:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <header className="flex items-start justify-between gap-6 border-b border-white/15 pb-5 sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#d4944c]">
              Data Privacy Act of 2012 · Last updated {PRIVACY_UPDATED}
            </p>
            <h1 className="mt-2 text-[clamp(1.8rem,4vw,3rem)] font-medium leading-[1.03] tracking-[-0.045em]">
              Privacy notice
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy notice"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white/75 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="mt-6 space-y-8 text-[15px] leading-[1.65] text-white/80">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-[18px] font-medium tracking-[-0.01em] text-white">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-2">
                  {p}
                </p>
              ))}
              {section.list && (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-white/40">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.note && <p className="mt-2">{section.note}</p>}
            </section>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
