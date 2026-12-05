import { useRef } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { ContactSection } from './ContactSection';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

interface InquiryDrawerProps {
  contactEmail: string;
  prefilledUseCase: string;
  prefillNonce: number;
  onClose: () => void;
  onInquiryStarted: () => void;
  onInquirySubmitted: (useCase: string) => void;
}

export function InquiryDrawer({
  contactEmail,
  prefilledUseCase,
  prefillNonce,
  onClose,
  onInquiryStarted,
  onInquirySubmitted,
}: InquiryDrawerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogAccessibility(dialogRef, '#inquiry-name');

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Start a workflow pilot inquiry"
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
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.985 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[760px] max-h-[90vh] overflow-y-auto rounded-[18px] bg-[#fffffe] text-[#111111] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry form"
          className="sticky top-5 float-right mr-5 mt-5 z-20 min-w-11 min-h-11 w-11 h-11 rounded-full bg-[#111111] hover:bg-[#333333] text-white inline-flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <ContactSection
          embedded
          contactEmail={contactEmail}
          prefilledUseCase={prefilledUseCase}
          prefillNonce={prefillNonce}
          onInquiryStarted={onInquiryStarted}
          onInquirySubmitted={onInquirySubmitted}
        />
      </motion.div>
    </motion.div>
  );
}
