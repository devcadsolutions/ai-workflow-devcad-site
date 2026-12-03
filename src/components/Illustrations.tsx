export function WordmarkAsterisk({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`w-3.5 h-3.5 shrink-0 ${className}`}
    >
      <path
        d="M10 2.2V17.8M3.3 6.1L16.7 13.9M16.7 6.1L3.3 13.9"
        stroke="#9b7955"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InboxPaperPlaneIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M11 24.5C11 22.3 12.8 20.5 15 20.5H57C59.2 20.5 61 22.3 61 24.5V51.5C61 53.7 59.2 55.5 57 55.5H15C12.8 55.5 11 53.7 11 51.5V24.5Z"
        fill="#f2b938"
        stroke="#1c1a18"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 23L35.2 38.8C35.8 39.2 36.6 39.2 37.2 38.8L59.5 23"
        stroke="#1c1a18"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 13L59 17.5L51.5 29L44 13Z"
        fill="#eb7a34"
        stroke="#1c1a18"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SupportGuideIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 20.5C12 17.5 14.5 15 17.5 15H54.5C57.5 15 60 17.5 60 20.5V43.5C60 46.5 57.5 49 54.5 49H31L19.5 57.5V49H17.5C14.5 49 12 46.5 12 43.5V20.5Z"
        fill="#eb7a34"
        stroke="#1c1a18"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="49"
        cy="48"
        r="11"
        fill="#4d9b58"
        stroke="#1c1a18"
        strokeWidth="2.1"
      />
      <path
        d="M44.5 48.2L47.7 51.4L53.8 45.2"
        stroke="#fffffe"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 27.5H45M21 35H37"
        stroke="#1c1a18"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KnowledgeFolderIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M11 21C11 18.8 12.8 17 15 17H30L35 22.5H57C59.2 22.5 61 24.3 61 26.5V51.5C61 53.7 59.2 55.5 57 55.5H15C12.8 55.5 11 53.7 11 51.5V21Z"
        fill="#4d9b58"
        stroke="#1c1a18"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 14.5H48V34H22V14.5Z"
        fill="#fffffe"
        stroke="#1c1a18"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 21H42.5M27.5 26.5H38"
        stroke="#1c1a18"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M43 34V52L48.5 48.5L54 52V34H43Z"
        fill="#f2b938"
        stroke="#1c1a18"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InvoiceCheckIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M17 13H47L55 21V57L49 53L43 57L37 53L31 57L25 53L17 57V13Z"
        fill="#fffffe"
        stroke="#1c1a18"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M47 13V21H55" stroke="#1c1a18" strokeWidth="2.1" strokeLinejoin="round" />
      <path
        d="M25 27H45M25 35H41M25 43H35"
        stroke="#1c1a18"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="49" cy="46" r="10.5" fill="#f2b938" stroke="#1c1a18" strokeWidth="2.1" />
      <path
        d="M49 41.5V46.5M49 50.2H49.02"
        stroke="#1c1a18"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ReportingChartIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <rect
        x="12"
        y="16"
        width="48"
        height="40"
        rx="6"
        fill="#fffffe"
        stroke="#1c1a18"
        strokeWidth="2.1"
      />
      <rect x="20" y="36" width="8" height="13" rx="2" fill="#f2b938" stroke="#1c1a18" strokeWidth="1.9" />
      <rect x="32" y="29" width="8" height="20" rx="2" fill="#eb7a34" stroke="#1c1a18" strokeWidth="1.9" />
      <rect x="44" y="23" width="8" height="26" rx="2" fill="#4d9b58" stroke="#1c1a18" strokeWidth="1.9" />
      <path
        d="M18 30L32 23L48 19"
        stroke="#1c1a18"
        strokeWidth="1.8"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CalendarSlotIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <rect x="12" y="18" width="48" height="40" rx="6" fill="#fffffe" stroke="#1c1a18" strokeWidth="2.1" />
      <path
        d="M12 24C12 20.7 14.7 18 18 18H54C57.3 18 60 20.7 60 24V29H12V24Z"
        fill="#eb7a34"
        stroke="#1c1a18"
        strokeWidth="2.1"
      />
      <path d="M24 13V21M48 13V21" stroke="#1c1a18" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="20" y="36" width="12" height="10" rx="2" fill="#4d9b58" stroke="#1c1a18" strokeWidth="1.8" />
      <rect x="37" y="36" width="14" height="10" rx="2" fill="#f2b938" stroke="#1c1a18" strokeWidth="1.8" />
    </svg>
  );
}

export function ChecklistIntakeIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <rect x="16" y="13" width="40" height="46" rx="6" fill="#f2b938" stroke="#1c1a18" strokeWidth="2.1" />
      <rect x="27" y="10" width="18" height="7" rx="3" fill="#eb7a34" stroke="#1c1a18" strokeWidth="1.9" />
      <path
        d="M24 29L27 32L32 26.5M24 41L27 44L32 38.5"
        stroke="#1c1a18"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M37 29.5H47M37 41.5H47" stroke="#1c1a18" strokeWidth="2" strokeLinecap="round" />
      <circle cx="51" cy="50" r="8.5" fill="#d9534f" stroke="#1c1a18" strokeWidth="2" />
      <path d="M48 47L54 53M54 47L48 53" stroke="#fffffe" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BlueprintRollIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M15 22C15 18.7 17.7 16 21 16H55C58.3 16 61 18.7 61 22V48C61 51.3 58.3 54 55 54H21C17.7 54 15 51.3 15 48V22Z"
        fill="#4d9b58"
        stroke="#1c1a18"
        strokeWidth="2.1"
      />
      <rect x="23" y="24" width="28" height="22" rx="2" fill="#fffffe" stroke="#1c1a18" strokeWidth="1.9" />
      <path d="M29 31H45M29 37H39M37 24V46" stroke="#1c1a18" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="15" cy="22" r="5" fill="#f2b938" stroke="#1c1a18" strokeWidth="2" />
    </svg>
  );
}

export function DentalClinicIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M23 14C17.5 14 14 18.5 14 24.5C14 31.5 17 37.5 19.5 46.5C20.8 51.2 22.5 57 25.8 57C28.7 57 30.2 49.5 32.5 44.5C33.8 41.8 38.2 41.8 39.5 44.5C41.8 49.5 43.3 57 46.2 57C49.5 57 51.2 51.2 52.5 46.5C55 37.5 58 31.5 58 24.5C58 18.5 54.5 14 49 14C44.5 14 41.5 16.5 36 16.5C30.5 16.5 27.5 14 23 14Z"
        fill="#fffffe"
        stroke="#1c1a18"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M25 23V32M20.5 27.5H29.5"
        stroke="#eb7a34"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="52" cy="48" r="10.5" fill="#4d9b58" stroke="#1c1a18" strokeWidth="2.1" />
      <path
        d="M47.8 48.2L50.8 51.2L56.5 45.2"
        stroke="#fffffe"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProcessIllustration({
  variant,
  className = 'w-12 h-12',
}: {
  variant: 'calendar' | 'checklist' | 'gears' | 'rocket';
  className?: string;
}) {
  if (variant === 'calendar') {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
        <rect x="10" y="15" width="44" height="39" rx="5" fill="#fffffe" stroke="#1c1a18" strokeWidth="2" />
        <path d="M10 25H54" stroke="#1c1a18" strokeWidth="2" />
        <path
          d="M10 20C10 17.2 12.2 15 15 15H49C51.8 15 54 17.2 54 20V25H10V20Z"
          fill="#eb7a34"
          stroke="#1c1a18"
          strokeWidth="2"
        />
        <path d="M21 10.5V17.5M43 10.5V17.5" stroke="#1c1a18" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="32" cy="39" r="6" fill="#f2b938" stroke="#1c1a18" strokeWidth="1.8" />
      </svg>
    );
  }

  if (variant === 'checklist') {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
        <rect x="13" y="10" width="38" height="44" rx="5" fill="#f2b938" stroke="#1c1a18" strokeWidth="2" />
        <path
          d="M23 23.5L26 26.5L31.5 21M23 34.5L26 37.5L31.5 32"
          stroke="#1c1a18"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M36 24H44M36 35H44M23 44H42" stroke="#1c1a18" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'gears') {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
        <circle cx="27" cy="34" r="14" fill="#4d9b58" stroke="#1c1a18" strokeWidth="2" />
        <path d="M27 20V24M27 44V48M13 34H17M37 34H41" stroke="#1c1a18" strokeWidth="2" strokeLinecap="round" />
        <circle cx="27" cy="34" r="5" fill="#fffffe" stroke="#1c1a18" strokeWidth="2" />
        <circle cx="44" cy="21" r="9.5" fill="#eb7a34" stroke="#1c1a18" strokeWidth="2" />
        <path d="M44 11.5V14.5M44 27.5V30.5M34.5 21H37.5M50.5 21H53.5" stroke="#1c1a18" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="44" cy="21" r="3.5" fill="#fffffe" stroke="#1c1a18" strokeWidth="1.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 10C39 18 42 27 42 38H22C22 27 25 18 32 10Z"
        fill="#eb7a34"
        stroke="#1c1a18"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M22 33L14 40L22 41M42 33L50 40L42 41"
        fill="#d9534f"
        stroke="#1c1a18"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="25" r="4" fill="#f2b938" stroke="#1c1a18" strokeWidth="1.8" />
      <path
        d="M28 43C28 47 30 51 32 54C34 51 36 47 36 43"
        fill="#f2b938"
        stroke="#1c1a18"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DashedConnectorArrow({
  direction = 'right',
}: {
  direction?: 'right' | 'left';
}) {
  const pathD =
    direction === 'right'
      ? 'M22 6 C 56 18, 58 44, 36 64'
      : 'M58 6 C 24 18, 22 44, 44 64';

  const arrowHeadD =
    direction === 'right'
      ? 'M31 58 L35.5 65 L43.5 62'
      : 'M49 58 L44.5 65 L36.5 62';

  return (
    <div
      aria-hidden="true"
      className="hidden md:flex justify-center py-4 select-none pointer-events-none"
    >
      <svg viewBox="0 0 80 72" fill="none" className="w-16 h-[68px] overflow-visible">
        <path
          d={pathD}
          stroke="#9b7955"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="5 5"
          opacity={0.7}
        />
        <path
          d={arrowHeadD}
          stroke="#9b7955"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.7}
        />
      </svg>
    </div>
  );
}
