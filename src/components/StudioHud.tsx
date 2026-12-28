import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import type { ShowcaseItem } from '../content/showcaseItems';
import type { StudioOverlayMode } from '../three/ShowcaseCanvas';
import type { ProfileTab } from './ProfileOverlay';
import { hrefFor } from '../utils/routes';

/** Let ctrl/cmd/shift/middle clicks open the link normally; handle plain clicks in-app. */
function isPlainClick(e: React.MouseEvent): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

interface StudioHudProps {
  brandWordmark: string;
  overlayMode: StudioOverlayMode;
  profileTab: ProfileTab;
  activeWorkflow: ShowcaseItem;
  activeIndex: number;
  totalFeatured: number;
  onHomeClick: () => void;
  onOpenProfileTab: (tab: ProfileTab) => void;
  onModeSwitch: (mode: 'carousel' | 'full' | 'cases') => void;
  onInquiryToggle: () => void;
  onStepCarousel: (delta: number) => void;
  onInspectActive: () => void;
}

export function StudioHud({
  brandWordmark,
  overlayMode,
  profileTab,
  activeWorkflow,
  activeIndex,
  totalFeatured,
  onHomeClick,
  onOpenProfileTab,
  onModeSwitch,
  onInquiryToggle,
  onStepCarousel,
  onInspectActive,
}: StudioHudProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isFeatured = overlayMode === 'carousel';
  const isFull = overlayMode === 'full';
  const isCases = overlayMode === 'cases';
  const isProfile = overlayMode === 'profile';
  const isInquiry = overlayMode === 'inquiry';

  const navItems: Array<{
    key: string;
    label: string;
    href: string;
    active: boolean;
    onClick: () => void;
  }> = [
    {
      key: 'showcase',
      href: hrefFor('/'),
      label: 'Showcase',
      active: isFeatured,
      onClick: () => {
        setMobileMenuOpen(false);
        onHomeClick();
      },
    },
    {
      key: 'workflows',
      href: hrefFor('/workflows/'),
      label: 'Workflows',
      active: isFull,
      onClick: () => {
        setMobileMenuOpen(false);
        onModeSwitch('full');
      },
    },
    {
      key: 'case-studies',
      href: hrefFor('/case-studies/'),
      label: 'Case studies',
      active: isCases,
      onClick: () => {
        setMobileMenuOpen(false);
        onModeSwitch('cases');
      },
    },
    {
      key: 'profile',
      href: hrefFor('/profile/'),
      label: 'Profile',
      active: isProfile && (profileTab === 'overview' || profileTab === 'proof'),
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenProfileTab('overview');
      },
    },
    {
      key: 'about',
      href: hrefFor('/about/'),
      label: 'About',
      active: isProfile && profileTab === 'about',
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenProfileTab('about');
      },
    },
    {
      key: 'services',
      href: hrefFor('/services/'),
      label: 'Services',
      active: isProfile && profileTab === 'services',
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenProfileTab('services');
      },
    },
    {
      key: 'faq',
      href: hrefFor('/faq/'),
      label: 'FAQ',
      active: isProfile && profileTab === 'faq',
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenProfileTab('faq');
      },
    },
  ];

  return (
    <>
      {/* Persistent Top Header Bar (3-zone Top Bar Contract) */}
      <header className="fixed top-0 inset-x-0 z-20 h-14 px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-8 bg-black/92 border-b border-white/12 select-none">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href={hrefFor('/')}
          onClick={(e) => {
            if (!isPlainClick(e)) return;
            e.preventDefault();
            setMobileMenuOpen(false);
            onHomeClick();
          }}
          className="min-h-11 px-1 sm:px-2 inline-flex items-center text-[10px] sm:text-[13px] font-medium uppercase tracking-[0.07em] text-white hover:text-white/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {brandWordmark}
        </a>

        {/* Zone 2: Concise Single-Line Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => {
                if (!isPlainClick(e)) return;
                e.preventDefault();
                item.onClick();
              }}
              aria-current={item.active ? 'page' : undefined}
              className={`text-[12px] font-medium tracking-[0.02em] pb-0.5 border-b transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                item.active
                  ? 'text-white border-white/85'
                  : 'text-white/60 border-transparent hover:text-white hover:border-white/30'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu toggle) */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onInquiryToggle();
            }}
            aria-expanded={isInquiry}
            className="min-h-11 px-2 sm:px-4 py-1.5 rounded-[4px] bg-white text-[#111111] hover:bg-white/90 text-[12px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isInquiry ? 'Close' : 'Discuss workflow'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white/80 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Compact Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="fixed top-14 inset-x-0 z-20 lg:hidden bg-black/95 border-b border-white/12 px-5 py-3 flex flex-wrap items-center gap-x-5 gap-y-2.5"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => {
                if (!isPlainClick(e)) return;
                e.preventDefault();
                item.onClick();
              }}
              aria-current={item.active ? 'page' : undefined}
              className={`min-h-11 px-2 text-[12px] font-medium py-2 border-b transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                item.active
                  ? 'text-white border-white/85'
                  : 'text-white/65 border-transparent hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Quiet Bottom Carousel Dock */}
      <div className="fixed bottom-0 inset-x-0 z-20 pointer-events-none px-5 py-4 sm:px-8 sm:py-6 flex items-center justify-between select-none">
        {/* Bottom-Left Mode Switch: CASES / WORKFLOWS (Desktop) */}
        {!isCases && (
        <div
          role="group"
          aria-label="View mode"
          className="hidden lg:inline-flex items-center gap-2 pointer-events-auto text-[11px] font-medium uppercase tracking-[0.06em]"
        >
          <button
            type="button"
            onClick={() => onModeSwitch('carousel')}
            aria-pressed={isFeatured}
            className={`transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              isFeatured ? 'text-white' : 'text-[#777777] hover:text-white/80'
            }`}
          >
            CASES
          </button>
          <span className="text-[#555555]" aria-hidden="true">
            /
          </span>
          <button
            type="button"
            onClick={() => onModeSwitch('full')}
            aria-pressed={isFull}
            className={`transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              isFull ? 'text-white' : 'text-[#777777] hover:text-white/80'
            }`}
          >
            WORKFLOWS
          </button>
        </div>
        )}

        {/* Bottom-Center Quiet Active Strip (Desktop Carousel only) */}
        {isFeatured ? (
          <div className="hidden lg:flex items-center gap-4 pointer-events-auto text-[11px] font-mono uppercase tracking-[0.06em] text-white/70">
            <button
              type="button"
              onClick={() => onStepCarousel(-1)}
              aria-label="Previous case study"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-white/65 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <span className="tabular-nums text-white/90 whitespace-nowrap">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalFeatured).padStart(2, '0')}
            </span>
            <span className="text-white/35" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={onInspectActive}
              className="inline-flex items-center gap-1.5 text-white hover:text-white/75 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>{activeWorkflow.sampleBusiness}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onStepCarousel(1)}
              aria-label="Next case study"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-white/65 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="hidden lg:block" />
        )}

        {/* Bottom-Right Subtle Scroll Cue (Desktop Carousel only) */}
        <div className="hidden lg:block text-[10px] font-mono uppercase tracking-[0.07em] text-white/40 whitespace-nowrap">
          {isFeatured ? 'SCROLL OR DRAG' : ''}
        </div>

        {/* Mobile Compact Carousel Bar */}
        {isFeatured && (
          <div className="w-full flex lg:hidden items-center justify-between gap-2 pointer-events-auto text-[11px] font-mono uppercase tracking-[0.04em] text-white/85">
            <button
              type="button"
              onClick={() => onStepCarousel(-1)}
              aria-label="Previous case study mobile"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-white/70 hover:text-white shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onInspectActive}
              className="min-h-11 max-w-[58vw] px-3 py-1.5 border border-white/25 bg-black/80 text-white whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View case · {activeWorkflow.sampleBusiness}
            </button>
            <button
              type="button"
              onClick={() => onStepCarousel(1)}
              aria-label="Next case study mobile"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-white/70 hover:text-white shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
