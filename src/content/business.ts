/**
 * Business details that only the owner can confirm.
 *
 * Anything left as an empty string is hidden on the site, so nothing here is
 * ever shown as a placeholder. Fill a value in and rebuild to switch it on.
 */

export interface OwnWorkItem {
  title: string;
  context: string;
  before: string;
  after: string;
  url: string;
}

export interface OwnAiProject {
  title: string;
  client: string;
  summary: string;
  result: string;
  url: string;
}

export const BUSINESS = {
  /** Booking page, e.g. a Calendly or Google Calendar appointment link. Shows a "Book a call" button. */
  bookingUrl: '',

  /** Starting price for a pilot, e.g. "₱25,000". Shown in Services and the cost FAQ. */
  pilotStartingPrice: '',
  /** Optional note after the price, e.g. "for one workflow, setup and four weeks of support". */
  pilotStartingPriceNote: '',

  /** Owner shown in the About section. Taken from devcad.tech; confirm before going live. */
  owner: {
    name: 'Justine Bautista',
    title: 'Civil engineer turned senior software developer',
    location: 'Based in the Philippines (GMT+8). Projects for teams in Australia, Japan and the UAE.',
    /** Self-hosted photo path under public/, e.g. "images/justine.webp". Hidden when empty. */
    photo: '',
    bio: [
      'I started in design engineering, modelling incinerator plants and checking clashes for Kawasaki projects. Writing VBA and AutoLISP to skip the boring parts turned into a career building CAD and BIM software for drafting and modelling teams.',
      'DevCad Solutions applies the same approach to office work: find the step people repeat, automate the routine part, and keep a person in charge of anything that goes out.',
    ],
    career: [
      { years: '2025–now', role: 'Senior Developer', org: 'Cracknell (landscape architecture)' },
      { years: '2022–2024', role: 'CAD Software Developer', org: 'Mechwest, Australia' },
      { years: '2021–2022', role: 'CAD Software Developer', org: 'T&G Corporation, Perth' },
      { years: '2019–2021', role: 'Assistant Design Engineer', org: 'Kawasaki Heavy Industries Design & Technical Service' },
      { years: '2018', role: 'B.S. Civil Engineering', org: 'FEU Institute of Technology' },
    ],
    links: [
      { label: 'devcad.tech', url: 'https://devcad.tech/about/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/engrjvb/' },
    ],
  },

  /** Real automation work from devcad.tech (not AI, but the same kind of before/after). */
  ownWork: [
    {
      title: 'Import Topo from CAD',
      context: 'Revit add-in, built at Cracknell',
      before: 'Points placed by hand in Revit, reading levels off contour drawings.',
      after: 'Contours in a linked DWG become a toposolid with the right elevations.',
      url: 'https://devcad.tech/work/case-studies/cracknell-import-topo-from-cad/',
    },
    {
      title: 'Detail Legend',
      context: 'Revit add-in, built at Cracknell',
      before: 'Legend views rebuilt and checked by hand across large drawing sets.',
      after: 'Legends are generated from the detail components in the model.',
      url: 'https://devcad.tech/work/case-studies/cracknell-detail-legend/',
    },
    {
      title: 'Revit PDF and DWG export via APS',
      context: 'Autodesk Platform Services workflow',
      before: 'Sheets published from a local Revit machine, one set at a time.',
      after: 'Models are translated in the cloud and drawings extracted in batches.',
      url: 'https://devcad.tech/work/case-studies/revit-pdf-dwg-exporter-via-aps/',
    },
  ] as OwnWorkItem[],

  /**
   * Your own AI workflow project, shown first in Case studies and About once
   * filled in. Leave `title` empty to hide it. Use real, checkable results only.
   */
  ownAiProject: {
    title: '',
    client: '',
    summary: '',
    result: '',
    url: '',
  } as OwnAiProject,

  /** Date the privacy notice last changed (YYYY-MM-DD). */
  privacyUpdated: '2026-12-24',
  /**
   * How long inquiries are kept when no project follows. Proposed default;
   * confirm or change before going live.
   */
  inquiryRetention: '2 years after our last exchange',
};

export const hasBooking = () => BUSINESS.bookingUrl.trim().length > 0;
export const hasStartingPrice = () => BUSINESS.pilotStartingPrice.trim().length > 0;
export const hasOwnAiProject = () => BUSINESS.ownAiProject.title.trim().length > 0;
