/**
 * URL routes for each section of the site.
 *
 * Every section (workflows, case studies, profile tabs, contact) has its own
 * path so it can be linked, shared, indexed and pre-rendered. The same table
 * is used by the browser app (src/App.tsx) and by the build-time pre-render
 * script (scripts/prerender.ts), so keep it free of browser-only APIs.
 */

export type RouteMode = 'carousel' | 'full' | 'cases' | 'profile' | 'inquiry' | 'privacy';
export type RouteProfileTab = 'overview' | 'about' | 'services' | 'faq';

export interface SiteRoute {
  /** Path without the deploy base, always starting and ending with "/". */
  path: string;
  mode: RouteMode;
  profileTab?: RouteProfileTab;
  title: string;
  description: string;
}

export const SITE_URL = 'https://ai.devcad.tech';
const BRAND = 'DevCAD Solutions';

export const SITE_ROUTES: readonly SiteRoute[] = [
  {
    path: '/',
    mode: 'carousel',
    title: `AI Workflows & Case Studies | ${BRAND}`,
    description:
      'Explore practical AI workflows and evidence-aware business case studies. See what changed, what was reported, and what to measure in a pilot.',
  },
  {
    path: '/workflows/',
    mode: 'full',
    title: `Practical AI Workflows for Small Businesses | ${BRAND}`,
    description:
      'AI workflows for sales inquiries, dental intake, support, internal knowledge, invoice matching, reporting, dispatch, onboarding and AEC project coordination, with a human approval step.',
  },
  {
    path: '/case-studies/',
    mode: 'cases',
    title: `AI Case Studies: What Changed and What to Measure | ${BRAND}`,
    description:
      'Ten publicly reported AI workflow examples, with the reported numbers, the caveats, and the first metrics to track in your own pilot.',
  },
  {
    path: '/profile/',
    mode: 'profile',
    profileTab: 'overview',
    title: `How It Works: AI Workflow Pilots With Human Approval | ${BRAND}`,
    description:
      'DevCad Solutions connects your inbox, calendar and spreadsheets so AI drafts routine work while your team approves every send.',
  },
  {
    path: '/about/',
    mode: 'profile',
    profileTab: 'about',
    title: `About Justine Bautista, DevCad Solutions`,
    description:
      'Civil engineer turned senior software developer, building CAD, BIM and AI workflow automation for teams in the Philippines, Australia, Japan and the UAE.',
  },
  {
    path: '/services/',
    mode: 'profile',
    profileTab: 'services',
    title: `Services: Workflow Assessment, Pilot and Rollout | ${BRAND}`,
    description:
      'Workflow assessment, a one-workflow pilot with a human review step, and production rollout with training and support.',
  },
  {
    path: '/faq/',
    mode: 'profile',
    profileTab: 'faq',
    title: `FAQ: AI Workflow Pilots | ${BRAND}`,
    description:
      'Answers on tools, wrong AI answers, starting with one department, data handling and setup cost.',
  },
  {
    path: '/contact/',
    mode: 'inquiry',
    title: `Discuss an AI Workflow Pilot | ${BRAND}`,
    description:
      'Tell us which task takes your team too much time and which tools you use. We will reply with a pilot outline.',
  },
  {
    path: '/privacy/',
    mode: 'privacy',
    title: `Privacy Notice | ${BRAND}`,
    description:
      'How DevCad Solutions collects, uses and protects the details you share on this site, and your rights under the Philippine Data Privacy Act of 2012.',
  },
];

const HOME = SITE_ROUTES[0];

/** Deploy base from Vite ("/" in production, "/repo/" on GitHub Pages). */
export function basePath(): string {
  const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';
  return base.endsWith('/') ? base : `${base}/`;
}

/** Full browser path for a route path, including the deploy base. */
export function hrefFor(path: string): string {
  return basePath() + path.replace(/^\//, '');
}

/** Find the route for a browser pathname (with or without base / trailing slash). */
export function routeFromPathname(pathname: string): SiteRoute {
  const base = basePath();
  let p = pathname.startsWith(base) ? `/${pathname.slice(base.length)}` : pathname;
  p = p.replace(/index\.html$/, '');
  if (!p.endsWith('/')) p += '/';
  return SITE_ROUTES.find((r) => r.path === p) ?? HOME;
}

/** Route that matches the current app state (detail views map to their list). */
export function routeForState(mode: string, profileTab: string): SiteRoute {
  if (mode === 'detail') return SITE_ROUTES.find((r) => r.mode === 'full') ?? HOME;
  if (mode === 'profile') {
    const tab = profileTab === 'proof' ? 'overview' : profileTab;
    return SITE_ROUTES.find((r) => r.mode === 'profile' && r.profileTab === tab) ?? HOME;
  }
  return SITE_ROUTES.find((r) => r.mode === mode) ?? HOME;
}
