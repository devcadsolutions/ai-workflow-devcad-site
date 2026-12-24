/**
 * Build-time pre-render for the static site.
 *
 * Run after `vite build` (see the `build:static` script). For every section in
 * src/utils/routes.ts it writes dist/<path>/index.html with:
 *   - the section's own <title>, description, canonical and Open Graph URL;
 *   - a plain-HTML version of the section's content inside #root, so search
 *     engines, link previews and visitors without JavaScript see real text.
 * React replaces that HTML as soon as the app starts.
 *
 * It also writes sitemap.xml, robots.txt and 404.html.
 *
 * Usage: tsx scripts/prerender.ts [distDir]
 */
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { SEED_SITE_CONTENT as content } from '../src/cms/seedData';
import { CASE_STUDIES } from '../src/content/caseStudies';
import { SITE_ROUTES, SITE_URL, type SiteRoute } from '../src/utils/routes';
import { BUSINESS, hasBooking, hasOwnAiProject, hasStartingPrice } from '../src/content/business';
import { PRIVACY_UPDATED, privacySections } from '../src/content/privacy';
import { withStartingPrice } from '../src/utils/pricing';

const distDir = path.resolve(process.argv[2] ?? 'dist');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
// Base the app was built with (e.g. "/" or "/repo/"), read from the asset URLs.
const base = (template.match(/src="([^"]*?)assets\//)?.[1] ?? '/').replace(/\/?$/, '/');
const link = (p: string) => base + p.replace(/^\//, '');

const esc = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const nav = `<nav aria-label="Primary navigation"><ul>${SITE_ROUTES.map(
  (r) => `<li><a href="${link(r.path)}">${esc(navLabel(r))}</a></li>`,
).join('')}</ul></nav>`;

function navLabel(r: SiteRoute): string {
  return (
    {
      '/': 'Showcase',
      '/workflows/': 'Workflows',
      '/case-studies/': 'Case studies',
      '/profile/': 'Profile',
      '/about/': 'About',
      '/services/': 'Services',
      '/faq/': 'FAQ',
      '/contact/': 'Discuss workflow',
      '/privacy/': 'Privacy',
    } as Record<string, string>
  )[r.path] ?? r.title;
}

const contactLine = `<p><a href="${link('/contact/')}">Discuss a workflow pilot</a>${
  hasBooking() ? `, <a href="${esc(BUSINESS.bookingUrl)}">book a call</a>,` : ''
} or email <a href="mailto:${esc(content.contactEmail)}">${esc(content.contactEmail)}</a>.</p>
<p><a href="${link('/privacy/')}">Privacy notice</a></p>`;

function caseStudiesHtml(limit?: number): string {
  return CASE_STUDIES.slice(0, limit)
    .map(
      (c) => `<article id="${esc(c.id)}">
<h3>${esc(c.headline)}</h3>
<p><strong>${esc(c.category)}</strong>. ${esc(c.pain)}</p>
<p>Reported: ${c.before ? `${esc(c.before)} → ` : ''}${esc(c.after)} ${esc(c.unit)}. ${esc(c.metricNote)}</p>
<p>How it worked: ${esc(c.workflow)}</p>
<p>Caveat: ${esc(c.caveat)}</p>
<p>Your first test: ${esc(c.firstTest)}</p>
<p>Sources: ${c.sources.map((s) => `<a href="${esc(s.url)}" rel="nofollow noopener">${esc(s.label)}</a>`).join(', ')}</p>
</article>`,
    )
    .join('\n');
}

function workflowsHtml(): string {
  return content.useCases
    .map(
      (u) => `<article id="${esc(u.id)}">
<h3>${esc(u.sampleBusiness)}: ${esc(u.title)}</h3>
<p>${esc(u.plainOutcome)}</p>
<ul><li>What goes in: ${esc(u.whatGoesIn)}</li><li>What AI helps with: ${esc(u.whatAiHelpsWith)}</li><li>What your team controls: ${esc(
        u.whatTeamControls,
      )}</li><li>What to measure: ${esc(u.whatToMeasure)}</li></ul>
</article>`,
    )
    .join('\n');
}

function servicesHtml(): string {
  return content.services
    .map((s) => `<article><h3>${esc(s.order)}. ${esc(s.title)}</h3><p>${esc(s.whatClientGets)}</p><p>${esc(s.whenToUseIt)}</p></article>`)
    .join('\n');
}

function faqAnswer(f: { id: string; answer: string }): string {
  return f.id === 'cost' ? withStartingPrice(f.answer) : f.answer;
}

function faqHtml(): string {
  return content.faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(faqAnswer(f))}</p>`).join('\n');
}

function priceHtml(): string {
  if (!hasStartingPrice()) return '';
  const note = BUSINESS.pilotStartingPriceNote ? ` ${esc(BUSINESS.pilotStartingPriceNote)}` : '';
  return `<p>Pilots start at <strong>${esc(BUSINESS.pilotStartingPrice)}</strong>${note}.</p>`;
}

function ownAiProjectHtml(): string {
  if (!hasOwnAiProject()) return '';
  const p = BUSINESS.ownAiProject;
  return `<section><h2>Our own project: ${esc(p.title)}</h2>${p.client ? `<p>${esc(p.client)}</p>` : ''}<p>${esc(p.summary)}</p>${
    p.result ? `<p>${esc(p.result)}</p>` : ''
  }${p.url ? `<p><a href="${esc(p.url)}">Read more</a></p>` : ''}</section>`;
}

function personHtml(): string {
  const o = BUSINESS.owner;
  const photo = o.photo ? `<img src="${link(o.photo)}" alt="Portrait of ${esc(o.name)}" width="120" height="120">` : '';
  return `${photo}<p><strong>${esc(o.name)}</strong>, ${esc(o.title)}. ${esc(o.location)}</p>
${o.bio.map((b) => `<p>${esc(b)}</p>`).join('')}
<ul>${o.career.map((c) => `<li>${esc(c.years)}: ${esc(c.role)}, ${esc(c.org)}</li>`).join('')}</ul>
${ownAiProjectHtml()}
<h2>From my own automation work</h2>
${BUSINESS.ownWork
  .map((w) => `<h3><a href="${esc(w.url)}">${esc(w.title)}</a></h3><p>${esc(w.context)}. Before: ${esc(w.before)} After: ${esc(w.after)}</p>`)
  .join('')}
<p>${o.links.map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join(' · ')}</p>`;
}

function privacyHtml(): string {
  return `<p>Data Privacy Act of 2012 · Last updated ${esc(PRIVACY_UPDATED)}</p>${privacySections()
    .map(
      (sec) =>
        `<h2>${esc(sec.heading)}</h2>${(sec.paragraphs ?? []).map((p) => `<p>${esc(p)}</p>`).join('')}${
          sec.list ? `<ul>${sec.list.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''
        }${sec.note ? `<p>${esc(sec.note)}</p>` : ''}`,
    )
    .join('\n')}`;
}

function aboutHtml(): string {
  const steps = content.processSteps
    .map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.description)}</li>`)
    .join('');
  return `<p>${esc(content.hero.subheadline)}</p><p>${esc(content.hero.availabilityLabel)}.</p><h2>How a pilot works</h2><ol>${steps}</ol>`;
}

function bodyFor(route: SiteRoute): string {
  switch (route.path) {
    case '/':
      return `<h1>Practical AI workflows that keep people in control</h1>
<p>${esc(content.hero.subheadline)}</p>
<h2>Case studies</h2>${caseStudiesHtml(3)}
<p><a href="${link('/case-studies/')}">See all ${CASE_STUDIES.length} case studies</a> · <a href="${link('/workflows/')}">Browse all workflows</a></p>`;
    case '/workflows/':
      return `<h1>Practical AI workflows</h1>${workflowsHtml()}`;
    case '/case-studies/':
      return `<h1>AI case studies: the workflow is real, so are the caveats</h1>
<p>${CASE_STUDIES.length} publicly reported examples, with what changed, what was reported, and what to measure in your own pilot.</p>${ownAiProjectHtml()}${caseStudiesHtml()}`;
    case '/profile/':
      return `<h1>How ${esc(content.brandName)} works</h1>${aboutHtml()}`;
    case '/about/':
      return `<h1>About ${esc(BUSINESS.owner.name)}</h1>${personHtml()}`;
    case '/services/':
      return `<h1>Services</h1>${servicesHtml()}${priceHtml()}`;
    case '/privacy/':
      return `<h1>Privacy notice</h1>${privacyHtml()}`;
    case '/faq/':
      return `<h1>Frequently asked questions</h1>${faqHtml()}`;
    case '/contact/':
      return `<h1>What task takes your team too much time?</h1>
<p>Tell us what happens today, what tools you use, and where work gets stuck.</p>`;
    default:
      return `<h1>${esc(route.title)}</h1>`;
  }
}

function jsonLd(route: SiteRoute): string {
  const data: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: content.brandName,
      url: `${SITE_URL}/`,
      email: content.contactEmail,
      description: SITE_ROUTES[0].description,
      image: `${SITE_URL}/og-image.jpg`,
      areaServed: 'Worldwide',
      address: { '@type': 'PostalAddress', addressCountry: 'PH' },
      founder: {
        '@type': 'Person',
        name: BUSINESS.owner.name,
        jobTitle: BUSINESS.owner.title,
        sameAs: BUSINESS.owner.links.map((l) => l.url),
      },
    },
  ];
  if (route.path === '/faq/') {
    data.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: faqAnswer(f) },
      })),
    });
  }
  return data
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
}

function setTag(html: string, re: RegExp, replacement: string): string {
  if (!re.test(html)) throw new Error(`prerender: template is missing ${re}`);
  return html.replace(re, replacement);
}

function render(route: SiteRoute, opts: { noindex?: boolean } = {}): string {
  const url = SITE_URL + route.path;
  let html = template;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`);
  html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  if (opts.noindex) html = html.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>');
  html = html.replace('</head>', `  ${jsonLd(route)}\n  </head>`);
  const body = `<div class="prerender">${nav}<main>${bodyFor(route)}${contactLine}</main></div>`;
  return setTag(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
}

let count = 0;
for (const route of SITE_ROUTES) {
  const out = path.join(distDir, route.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, render(route));
  count++;
}

fs.writeFileSync(
  path.join(distDir, '404.html'),
  render(
    { ...SITE_ROUTES[0], title: 'Page not found | DevCAD Solutions', description: 'This page does not exist.' },
    { noindex: true },
  ),
);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITE_ROUTES.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);

fs.writeFileSync(path.join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`prerender: wrote ${count} pages, 404.html, sitemap.xml and robots.txt to ${distDir}`);
