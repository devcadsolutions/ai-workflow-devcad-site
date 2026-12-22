import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { SEED_SITE_CONTENT } from './src/cms/seedData';
import {
  cleanText,
  isAllowlistedEvent,
  validateInquiryInput,
  type InquiryFormPayload,
} from './src/utils/workflowLogic';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// In-memory store with duplicate submission protection & rate limiting
const recentSubmissions = new Map<string, number>();
const storedInquiries: Array<{
  referenceId: string;
  receivedAt: string;
  useCase: string;
  name: string;
  email: string;
  company: string;
  toolsUsed: string;
  frequency: string;
  workflowDescription: string;
}> = [];
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

const SANITY_PROJECT_ID_PATTERN = /^[a-z0-9-]+$/;

async function fetchSanityContentIfConfigured() {
  const projectId = (process.env.SANITY_PROJECT_ID || '').trim();
  const dataset = (process.env.SANITY_DATASET || 'production').trim();
  const apiVersion = (process.env.SANITY_API_VERSION || '2025-02-01').trim();

  if (!projectId || !SANITY_PROJECT_ID_PATTERN.test(projectId) || !SANITY_PROJECT_ID_PATTERN.test(dataset)) {
    return { source: 'seed' as const, content: SEED_SITE_CONTENT };
  }

  try {
    const query = encodeURIComponent(
      `{
        "useCases": *[_type == "useCase"] | order(launchFeatured desc, _createdAt asc),
        "demoScenarios": *[_type == "demoScenario"] | order(_createdAt asc),
        "services": *[_type == "serviceOffer"] | order(order asc),
        "faqs": *[_type == "faqItem"] | order(_createdAt asc)
      }`
    );
    const url = `https://${projectId}.apicdn.sanity.io/v${encodeURIComponent(apiVersion)}/data/query/${dataset}?query=${query}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(3500) });

    if (!response.ok) {
      return { source: 'seed' as const, content: SEED_SITE_CONTENT };
    }

    const json = (await response.json()) as { result?: Record<string, unknown[]> };
    const result = json.result;
    if (!result) {
      return { source: 'seed' as const, content: SEED_SITE_CONTENT };
    }

    return {
      source: 'sanity' as const,
      content: {
        ...SEED_SITE_CONTENT,
        useCases:
          Array.isArray(result.useCases) && result.useCases.length > 0
            ? (result.useCases as typeof SEED_SITE_CONTENT.useCases)
            : SEED_SITE_CONTENT.useCases,
        demoScenarios:
          Array.isArray(result.demoScenarios) && result.demoScenarios.length > 0
            ? (result.demoScenarios as typeof SEED_SITE_CONTENT.demoScenarios)
            : SEED_SITE_CONTENT.demoScenarios,
        services:
          Array.isArray(result.services) && result.services.length > 0
            ? (result.services as typeof SEED_SITE_CONTENT.services)
            : SEED_SITE_CONTENT.services,
        faqs:
          Array.isArray(result.faqs) && result.faqs.length > 0
            ? (result.faqs as typeof SEED_SITE_CONTENT.faqs)
            : SEED_SITE_CONTENT.faqs,
      },
    };
  } catch {
    return { source: 'seed' as const, content: SEED_SITE_CONTENT };
  }
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(clientKey);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (bucket.count >= 12) {
    return false;
  }
  bucket.count += 1;
  return true;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/content', async (_req, res) => {
    const payload = await fetchSanityContentIfConfigured();
    res.json(payload);
  });

  app.post('/api/inquiries', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      return res.status(429).json({
        ok: false,
        error: 'Too many submissions in a short window. Wait one minute and send your workflow details again.',
      });
    }

    const body = (req.body || {}) as Partial<InquiryFormPayload>;

    // Spam honeypot check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Submission could not be verified. Clear hidden fields and try again.',
      });
    }

    const validation = validateInquiryInput(body);
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields before sending.',
        fieldErrors: validation.errors,
      });
    }

    // Duplicate-submit guard using submissionId or content fingerprint within 10 minutes
    const now = Date.now();
    for (const [key, timestamp] of recentSubmissions.entries()) {
      if (now - timestamp > 10 * 60_000) {
        recentSubmissions.delete(key);
      }
    }

    const submissionId = cleanText(body.submissionId, 64);
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${validation.sanitized.email.toLowerCase()}::${validation.sanitized.workflowDescription}`)
      .digest('hex');

    if ((submissionId && recentSubmissions.has(submissionId)) || recentSubmissions.has(fingerprint)) {
      return res.status(409).json({
        ok: false,
        error: 'We already received this workflow inquiry. Refresh the page if you need to submit a different workflow.',
      });
    }

    if (submissionId) {
      recentSubmissions.set(submissionId, now);
    }
    recentSubmissions.set(fingerprint, now);

    const referenceId = `DCS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    storedInquiries.push({
      referenceId,
      receivedAt,
      ...validation.sanitized,
    });

    // Keep bounded in memory
    if (storedInquiries.length > 200) {
      storedInquiries.shift();
    }

    return res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      summary: {
        useCase: validation.sanitized.useCase || 'General workflow',
        hasTools: Boolean(validation.sanitized.toolsUsed),
      },
    });
  });

  app.post('/api/events', (req, res) => {
    const body = (req.body || {}) as { event?: unknown; category?: unknown };
    const eventName = cleanText(body.event, 48);
    const category = cleanText(body.category, 64);

    if (!isAllowlistedEvent(eventName)) {
      return res.status(400).json({ ok: false });
    }

    // Intentionally stores/accepts only allowlisted event + non-PII category
    return res.status(202).json({ ok: true, event: eventName, category });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DevCad Solutions server running at http://localhost:${PORT}`);
  });
}

startServer();
