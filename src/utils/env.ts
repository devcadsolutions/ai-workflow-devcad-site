/**
 * Build-time settings read from Vite env vars (see .env.example).
 * Safe to import from Node scripts too, where import.meta.env is undefined.
 */
type EnvMap = Record<string, string | undefined>;
// Vite injects import.meta.env in the browser build. Node scripts (prerender,
// server) don't have it, so fall back to process.env there; those scripts load
// .env first with `import 'dotenv/config'`.
const nodeEnv: EnvMap | undefined =
  typeof process !== 'undefined' && process.env ? (process.env as EnvMap) : undefined;
const env: EnvMap = (import.meta as { env?: EnvMap }).env ?? nodeEnv ?? {};

const clean = (v: string | undefined) => (v ?? '').trim();

export const IS_STATIC_SITE = env.VITE_STATIC_SITE === 'true';

/** Public contact address shown on the site and used for mailto links. */
export const CONTACT_EMAIL = clean(env.VITE_CONTACT_EMAIL) || 'devcadsolutions@gmail.com';

/**
 * Optional form backend (e.g. a Formspree form URL). When set, the static site
 * posts inquiries there instead of opening the visitor's email app.
 */
export const FORM_ENDPOINT = clean(env.VITE_FORM_ENDPOINT);

/** Optional Plausible analytics domain, e.g. "ai.devcad.tech". */
export const PLAUSIBLE_DOMAIN = clean(env.VITE_PLAUSIBLE_DOMAIN);
/** Plausible script URL (override for self-hosted Plausible). */
export const PLAUSIBLE_SRC = clean(env.VITE_PLAUSIBLE_SRC) || 'https://plausible.io/js/script.js';
