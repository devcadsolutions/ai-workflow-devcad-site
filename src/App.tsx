import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { SEED_SITE_CONTENT } from './cms/seedData';
import type { SiteContent, UseCaseDocument } from './cms/types';
import { wrapCarouselIndex } from './utils/workflowLogic';
import { trackWorkflowEvent } from './utils/analytics';
import type { StudioOverlayMode } from './three/ShowcaseCanvas';

// three.js is the largest dependency; load it in its own chunk so the header,
// text and navigation appear before the 3D showcase is ready.
const ShowcaseCanvas = lazy(() =>
  import('./three/ShowcaseCanvas').then((m) => ({ default: m.ShowcaseCanvas })),
);
import { StudioHud } from './components/StudioHud';
import { ProfileOverlay, type ProfileTab } from './components/ProfileOverlay';
import { FullIndexOverlay } from './components/FullIndexOverlay';
import { WorkflowDetailModal } from './components/WorkflowDetailModal';
import { InquiryDrawer } from './components/InquiryDrawer';
import { CaseStudiesOverlay } from './components/CaseStudiesOverlay';
import { PrivacyOverlay } from './components/PrivacyOverlay';
import { CASE_STUDIES } from './content/caseStudies';
import { CASE_STUDY_SHOWCASE_ITEMS, type ShowcaseItem } from './content/showcaseItems';
import { SITE_URL, hrefFor, routeForState, routeFromPathname, type SiteRoute } from './utils/routes';

const INITIAL_ROUTE: SiteRoute =
  typeof window === 'undefined' ? routeFromPathname('/') : routeFromPathname(window.location.pathname);

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Join a title and a sentence without doubling the full stop. */
function joinSentences(a: string, b: string): string {
  return /[.!?]$/.test(a.trim()) ? `${a.trim()} ${b}` : `${a.trim()}. ${b}`;
}

export default function App() {
  const [content, setContent] = useState<SiteContent>(SEED_SITE_CONTENT);
  const [overlayMode, setOverlayMode] = useState<StudioOverlayMode>(INITIAL_ROUTE.mode);
  const [profileTab, setProfileTab] = useState<ProfileTab>(INITIAL_ROUTE.profileTab ?? 'overview');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [selectedWorkflow, setSelectedWorkflow] = useState<UseCaseDocument | null>(null);
  const [prefilledUseCase, setPrefilledUseCase] = useState('');
  const [prefillNonce, setPrefillNonce] = useState(0);

  useEffect(() => {
    if (import.meta.env.VITE_STATIC_SITE === 'true') return;
    let active = true;
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { content?: SiteContent } | null) => {
        if (active && data?.content) {
          setContent(data.content);
        }
      })
      .catch(() => {
        // Seed data remains active when offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Keep the address bar, title and meta tags in step with the open section,
  // so every section can be linked, shared and indexed.
  useEffect(() => {
    const route = routeForState(overlayMode, profileTab);
    const href = hrefFor(route.path);
    if (window.location.pathname !== href) {
      window.history.pushState({ path: route.path }, '', href + window.location.search);
    }
    document.title = route.title;
    setMeta('meta[name="description"]', 'content', route.description);
    setMeta('link[rel="canonical"]', 'href', SITE_URL + route.path);
    setMeta('meta[property="og:url"]', 'content', SITE_URL + route.path);
    setMeta('meta[property="og:title"]', 'content', route.title);
    setMeta('meta[property="og:description"]', 'content', route.description);
  }, [overlayMode, profileTab]);

  // Browser back / forward buttons move between sections.
  useEffect(() => {
    const onPopState = () => {
      const route = routeFromPathname(window.location.pathname);
      setSelectedWorkflow(null);
      if (route.profileTab) setProfileTab(route.profileTab);
      setOverlayMode(route.mode);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const featuredItems = CASE_STUDY_SHOWCASE_ITEMS;

  const activeWorkflow = featuredItems[wrapCarouselIndex(activeIndex, featuredItems.length)] || featuredItems[0];

  const handleOpenWorkflowDetail = useCallback((item: UseCaseDocument) => {
    setSelectedWorkflow(item);
    setOverlayMode('detail');
    trackWorkflowEvent('use_case_selected', item.id);
    trackWorkflowEvent('demo_opened', item.id);
  }, []);

  const handleOpenShowcaseItem = useCallback((item: ShowcaseItem) => {
    if (item.caseStudy) {
      const index = CASE_STUDIES.findIndex((study) => study.id === item.caseStudy?.id);
      const selectedIndex = index < 0 ? 0 : index;
      setActiveIndex(selectedIndex);
      setSelectedCaseIndex(selectedIndex);
      setSelectedWorkflow(null);
      setOverlayMode('cases');
      return;
    }
    handleOpenWorkflowDetail(item);
  }, [handleOpenWorkflowDetail]);

  const handleStepCarousel = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => wrapCarouselIndex(prev + delta, featuredItems.length));
    },
    [featuredItems.length],
  );

  const handleDiscussWorkflow = useCallback((workflowLabel: string) => {
    setSelectedWorkflow(null);
    setPrefilledUseCase(workflowLabel);
    setPrefillNonce((n) => n + 1);
    setOverlayMode('inquiry');
    trackWorkflowEvent('use_case_selected', workflowLabel);
  }, []);

  // Keyboard navigation across 3D showcase & overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') {
        if (e.key === 'Escape') {
          setOverlayMode('carousel');
          setSelectedWorkflow(null);
        }
        return;
      }

      if (e.key === 'Escape') {
        if (overlayMode !== 'carousel') {
          setOverlayMode('carousel');
          setSelectedWorkflow(null);
        }
        return;
      }

      if (overlayMode === 'carousel') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleStepCarousel(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handleStepCarousel(-1);
        } else if (e.key === 'Enter') {
          const isButton = targetTag === 'BUTTON' || targetTag === 'A';
          if (!isButton && activeWorkflow) {
            e.preventDefault();
            handleOpenShowcaseItem(activeWorkflow);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overlayMode, activeWorkflow, handleStepCarousel, handleOpenShowcaseItem]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-studio-mode={overlayMode}
        className="relative w-screen h-screen bg-black text-white overflow-hidden"
      >
        <Suspense fallback={null}>
          <ShowcaseCanvas
            items={featuredItems}
            activeIndex={activeIndex}
            overlayMode={overlayMode}
            onActiveIndexChange={setActiveIndex}
            onSelectWorkflow={handleOpenShowcaseItem}
          />
        </Suspense>

        <StudioHud
          brandWordmark={content.brandName}
          overlayMode={overlayMode}
          profileTab={profileTab}
          activeWorkflow={activeWorkflow}
          activeIndex={activeIndex}
          totalFeatured={featuredItems.length}
          onHomeClick={() => {
            setSelectedWorkflow(null);
            setOverlayMode('carousel');
          }}
          onOpenProfileTab={(tab) => {
            setSelectedWorkflow(null);
            setProfileTab(tab);
            setOverlayMode('profile');
          }}
          onModeSwitch={(mode) => {
            setSelectedWorkflow(null);
            if (mode === 'cases') {
              setSelectedCaseIndex(wrapCarouselIndex(activeIndex, featuredItems.length));
            }
            setOverlayMode(mode);
          }}
          onInquiryToggle={() => {
            if (overlayMode !== 'inquiry') trackWorkflowEvent('cta_clicked', 'header_discuss');
            setSelectedWorkflow(null);
            setOverlayMode((prev) => (prev === 'inquiry' ? 'carousel' : 'inquiry'));
          }}
          onStepCarousel={handleStepCarousel}
          onInspectActive={() => {
            if (activeWorkflow) handleOpenShowcaseItem(activeWorkflow);
          }}
        />

        <main>
          {overlayMode === 'carousel' && (
            <>
              {/* Visible value proposition and next step above the 3D cards. */}
              <section
                aria-labelledby="hero-title"
                className="pointer-events-none fixed inset-x-0 top-[72px] z-10 px-5 text-center sm:top-[78px] [@media(min-width:640px)_and_(max-height:820px)]:top-[64px]"
              >
                <h1
                  id="hero-title"
                  className="mx-auto max-w-3xl text-[clamp(1.35rem,2.6vw,2.15rem)] [@media(min-width:640px)_and_(max-height:820px)]:text-[1.5rem] font-medium leading-[1.1] tracking-[-0.035em] text-white"
                >
                  Practical AI workflows that keep people in control
                </h1>
                <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-[1.5] text-white/65 sm:text-[14px] [@media(min-width:640px)_and_(max-height:820px)]:hidden">
                  AI drafts the routine quotes, replies and admin checks. Your team approves every send.
                </p>
                <div className="pointer-events-auto mt-3 [@media(min-width:640px)_and_(max-height:820px)]:mt-1 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      trackWorkflowEvent('cta_clicked', 'hero_discuss');
                      setOverlayMode('inquiry');
                    }}
                    className="min-h-11 px-4 rounded-[4px] bg-white text-[13px] font-medium text-[#111111] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Tell us what slows your team down
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      trackWorkflowEvent('cta_clicked', 'hero_cases');
                      setSelectedCaseIndex(0);
                      setOverlayMode('cases');
                    }}
                    className="min-h-11 px-1 text-[13px] text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    See {featuredItems.length} reported results
                  </button>
                </div>
              </section>
              <div className="sr-only" aria-live="polite">
                {activeWorkflow && (
                  <p>{activeWorkflow.sampleBusiness}: {joinSentences(activeWorkflow.title, activeWorkflow.plainOutcome)}</p>
                )}
              </div>
            </>
          )}
          <AnimatePresence mode="wait">
            {overlayMode === 'profile' && (
              <ProfileOverlay
                key="profile-overlay"
                content={content}
                activeTab={profileTab}
                onTabChange={setProfileTab}
                onStartPilot={() => setOverlayMode('inquiry')}
                onOpenFullIndex={() => setOverlayMode('full')}
                onClose={() => setOverlayMode('carousel')}
              />
            )}

            {overlayMode === 'full' && (
              <FullIndexOverlay
                key="full-overlay"
                useCases={content.useCases}
                onSelectWorkflow={handleOpenWorkflowDetail}
              />
            )}

            {overlayMode === 'privacy' && (
              <PrivacyOverlay key="privacy-overlay" onClose={() => setOverlayMode('carousel')} />
            )}

            {overlayMode === 'cases' && (
              <CaseStudiesOverlay
                key="case-studies-overlay"
                initialIndex={selectedCaseIndex}
                onClose={() => setOverlayMode('carousel')}
                onDiscuss={handleDiscussWorkflow}
              />
            )}

            {overlayMode === 'detail' && selectedWorkflow && (
              <WorkflowDetailModal
                key={`detail-${selectedWorkflow.id}`}
                workflow={selectedWorkflow}
                scenarios={content.demoScenarios}
                onClose={() => {
                  setSelectedWorkflow(null);
                  setOverlayMode('carousel');
                }}
                onDiscuss={handleDiscussWorkflow}
              />
            )}

            {overlayMode === 'inquiry' && (
              <InquiryDrawer
                key="inquiry-drawer"
                contactEmail={content.contactEmail}
                prefilledUseCase={prefilledUseCase}
                prefillNonce={prefillNonce}
                onClose={() => setOverlayMode('carousel')}
                onInquiryStarted={() => trackWorkflowEvent('inquiry_started')}
                onInquirySubmitted={(useCase) =>
                  trackWorkflowEvent('inquiry_submitted', useCase)
                }
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
