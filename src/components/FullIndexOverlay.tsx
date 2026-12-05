import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import type { UseCaseDocument, WorkflowCategory } from '../cms/types';

interface FullIndexOverlayProps {
  useCases: UseCaseDocument[];
  onSelectWorkflow: (item: UseCaseDocument) => void;
}

const CATEGORIES: WorkflowCategory[] = [
  'All',
  'Dental & Clinics',
  'Sales & Ops',
  'Support & Docs',
  'Finance & Admin',
  'CAD / AEC',
];

export function FullIndexOverlay({
  useCases,
  onSelectWorkflow,
}: FullIndexOverlayProps) {
  const [category, setCategory] = useState<WorkflowCategory>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visible = useMemo(() => {
    if (category === 'All') return useCases;
    return useCases.filter((u) => u.category === category);
  }, [useCases, category]);

  const previewItem = useMemo(() => {
    if (hoveredId) {
      const match = visible.find((u) => u.id === hoveredId);
      if (match) return match;
    }
    return visible[0] ?? null;
  }, [visible, hoveredId]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 0.18 }}
      role="region"
      aria-label="Workflow index"
      className="fixed inset-0 z-10 flex flex-col items-center justify-start px-6 pt-20 pb-24 overflow-y-auto lg:justify-center lg:py-24"
    >
      <h1 className="sr-only">All practical AI workflows</h1>
      {/* Subtle Category Track */}
      <div
        role="group"
        aria-label="Filter workflow index by business type"
        className="mb-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-mono uppercase tracking-[0.08em] sm:mb-8 sm:gap-x-5 sm:gap-y-2"
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat)}
              className={`min-h-11 px-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                active
                  ? 'text-white underline decoration-white/60 underline-offset-4'
                  : 'text-white/45 hover:text-white/85'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Centered Typographic Index (ref-jesper-full2.png aesthetic) */}
      <div className="max-w-[920px] flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-center sm:gap-x-8 sm:gap-y-5">
        {visible.map((item) => {
          const isDimmed = hoveredId !== null && hoveredId !== item.id;
          return (
            <button
              key={item._id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(item.id)}
              onClick={() => onSelectWorkflow(item)}
              className={`group min-h-11 py-1 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                isDimmed ? 'opacity-35' : 'opacity-100'
              }`}
            >
              <span className="block text-[22px] sm:text-[28px] md:text-[32px] font-medium tracking-[-0.02em] text-white group-hover:translate-y-[-2px] transition-transform">
                {item.sampleBusiness}
              </span>
              <span className="block text-[11px] font-mono uppercase tracking-[0.06em] text-white/50 group-hover:text-white/80">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Preview Strip */}
      {previewItem && (
        <div className="mt-10 max-w-[540px] text-center">
          <p className="text-[13px] text-white/75 leading-[1.5]">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/45 mr-2">
              {previewItem.whatGoesIn} →
            </span>
            {previewItem.plainOutcome}
          </p>
        </div>
      )}
    </motion.div>
  );
}
