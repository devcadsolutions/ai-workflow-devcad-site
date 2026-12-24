/**
 * Privacy notice for ai.devcad.tech, written for the Philippine Data Privacy
 * Act of 2012 (RA 10173) and its IRR (Rule VIII, s. 34: right to be informed).
 *
 * The text follows the build settings, so it only mentions the form service
 * or analytics when they are switched on. Used by the in-app overlay and the
 * pre-rendered /privacy/ page.
 */
import { BUSINESS } from './business';
import { CONTACT_EMAIL, FORM_ENDPOINT, PLAUSIBLE_DOMAIN } from '../utils/env';

export interface PrivacySection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** Shown after the list. */
  note?: string;
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[m - 1]} ${y}`;
}

export const PRIVACY_UPDATED = formatDate(BUSINESS.privacyUpdated);

export function privacySections(): PrivacySection[] {
  const email = CONTACT_EMAIL;
  const usesFormService = FORM_ENDPOINT.length > 0;
  const formHost = (() => {
    try {
      return usesFormService ? new URL(FORM_ENDPOINT).hostname.replace(/^www\./, '') : '';
    } catch {
      return 'a third-party form service';
    }
  })();
  const usesAnalytics = PLAUSIBLE_DOMAIN.length > 0;

  const recipients = [
    `Our email provider, which stores the messages we send and receive.`,
    ...(usesFormService
      ? [`${formHost}, the form service that delivers the contact form to our inbox. It may store your submission on servers outside the Philippines.`]
      : []),
    ...(usesAnalytics
      ? ['Plausible Analytics, which counts page visits without cookies and without storing your IP address. Its servers are in the European Union.']
      : []),
    'Our web host, which keeps standard server logs (IP address, browser, page requested, time) for security and troubleshooting.',
    'Google Fonts, which serves the typefaces on this site and receives your IP address when your browser loads them.',
    'If you become a client, the tools we agree to connect for your workflow, as set out in the pilot scope.',
  ];

  return [
    {
      heading: 'Who we are',
      paragraphs: [
        `This site is run by ${BUSINESS.owner.name}, doing business as DevCad Solutions, based in the Philippines. We are the personal information controller for the details you share here.`,
        `For any privacy question or request, email ${email} with "Privacy" in the subject line. ${BUSINESS.owner.name} acts as our data protection officer.`,
      ],
    },
    {
      heading: 'What we collect',
      list: [
        'What you type into the contact form: your name, work email, and optionally your company, the tools you use, how often the task happens, the workflow you pick and your description of it.',
        'Anything you send us by email, including attachments.',
        usesAnalytics
          ? 'Anonymous visit statistics: pages viewed, referring site, country, device type and which buttons were used. These cannot identify you.'
          : 'We do not run analytics or advertising trackers on this site.',
        'Server logs kept by our host, as described below.',
      ],
      note: 'Please do not send passwords, customer records, health information or other confidential documents through the form. We do not need them to reply to an inquiry.',
    },
    {
      heading: 'Why we use it, and on what basis',
      list: [
        'To reply to your inquiry and prepare a pilot outline or quote. This is processing you request before we enter a contract (RA 10173, s. 12(b)).',
        'To keep records of our conversations and agreements, and to meet tax and legal obligations (s. 12(c)).',
        'To keep the site secure and working, and, where analytics is on, to understand which pages are useful. This is our legitimate interest (s. 12(f)), and it uses no personal profiles.',
      ],
      note: 'We do not sell your information, use it for advertising, or make automated decisions about you. We will only send you marketing emails if you ask for them.',
    },
    {
      heading: 'How we collect and handle it',
      paragraphs: [
        usesFormService
          ? `When you press Send, the form is delivered to our inbox through ${formHost}. If you choose to email us instead, it goes straight to our inbox.`
          : 'The contact form does not send anything by itself. It opens a draft in your own email app, and nothing reaches us until you press Send there.',
        'A person reads every inquiry. Access is limited to the people who need it to reply.',
      ],
    },
    {
      heading: 'Who we share it with',
      paragraphs: ['We only share what is needed with these service providers, who process it on our behalf:'],
      list: recipients,
    },
    {
      heading: 'How long we keep it',
      list: [
        `Inquiries that do not lead to a project: ${BUSINESS.inquiryRetention}, then deleted.`,
        'Client project records: for as long as the contract requires, and then as long as Philippine tax rules require us to keep business records.',
        'Server logs: kept by our host for a short period for security, then deleted.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: ['Under the Data Privacy Act you have the right to:'],
      list: [
        'be informed about how your personal data is processed;',
        'access the personal data we hold about you;',
        'object to processing, and withdraw consent where we rely on it;',
        'have inaccurate data corrected;',
        'have your data suspended, withdrawn, blocked, removed or destroyed where the law allows;',
        'receive your data in a portable electronic format;',
        'be compensated for damage caused by inaccurate or unlawfully used data; and',
        'file a complaint with the National Privacy Commission (privacy.gov.ph).',
      ],
    },
    {
      heading: 'How to make a request',
      paragraphs: [
        `Email ${email} with "Privacy" in the subject and tell us what you would like us to do. We may ask you to confirm your identity first. We will reply within 15 days. If you are not satisfied with our reply, you can contact the National Privacy Commission at privacy.gov.ph.`,
      ],
    },
    {
      heading: 'Changes to this notice',
      paragraphs: [
        `We will update this page if the way we handle your information changes. Last updated ${PRIVACY_UPDATED}.`,
      ],
    },
  ];
}
