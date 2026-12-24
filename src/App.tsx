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
            <div className="sr-only" aria-live="polite">
              <h1>Practical AI workflows that keep people in control</h1>
              {activeWorkflow && (
                <p>{activeWorkflow.sampleBusiness}: {joinSentences(activeWorkflow.title, activeWorkflow.plainOutcome)}</p>
              )}
            </div>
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
