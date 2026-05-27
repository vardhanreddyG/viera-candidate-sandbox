const CTA_LABELS = {
  offer_founder_sprint: 'Apply for Founder Sprint',
  offer_webinar_system: 'Claim your seat',
  offer_retention_stack: 'See how it works',
};

const offers = [
  {
    id: 'offer_founder_sprint',
    name: 'Founder Sprint',
    angle: 'Premium positioning for service founders',
    audience: 'Service businesses',
  },
  {
    id: 'offer_webinar_system',
    name: 'Webinar System',
    angle: 'Convert webinar registrants into buyers',
    audience: 'Coaches and consultants',
  },
  {
    id: 'offer_retention_stack',
    name: 'Retention Stack',
    angle: 'Turn existing customers into repeat buyers',
    audience: 'Membership and education brands',
  },
];

const pages = [
  {
    id: 'page_founder_lp_01',
    offerId: 'offer_founder_sprint',
    name: 'Founder Sprint Landing Page',
    pageType: 'landing',
    promptNotes: 'Premium, direct-response tone with strong authority.',
    html: buildLandingPageHtml({
      offerId: 'offer_founder_sprint',
      offerName: 'Founder Sprint',
      audience: 'Service founders',
      angle: 'Turn scattered expertise into a premium advisory offer',
      notes: 'Premium, direct-response tone with strong authority.',
    }),
    updatedAt: '2026-05-20T09:15:00.000Z',
  },
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildLandingPageHtml({ offerId, offerName, audience, angle, notes }) {
  const safeOffer = escapeHtml(offerName);
  const safeAudience = escapeHtml(audience);
  const safeAudienceLower = escapeHtml(audience.charAt(0).toLowerCase() + audience.slice(1));
  const safeAngle = escapeHtml(angle);
  const safeNotes = escapeHtml(notes || 'Direct, confident, conversion-focused.');
  const cta = escapeHtml(CTA_LABELS[offerId] || 'Get started');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeOffer}</title>
    <style>
      body { margin: 0; font-family: Georgia, serif; background: #f7f4ee; color: #18181b; }
      .hero { padding: 72px 24px 48px; background: linear-gradient(135deg, #20132f, #43235d); color: white; }
      .wrap { max-width: 980px; margin: 0 auto; }
      .eyebrow { display: inline-block; margin-bottom: 16px; padding: 8px 14px; border-radius: 999px; background: rgba(255,255,255,0.12); font: 600 12px/1 system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; }
      h1 { font-size: 56px; line-height: 1.05; margin: 0 0 16px; }
      p.lead { max-width: 680px; font: 400 20px/1.6 system-ui, sans-serif; color: rgba(255,255,255,0.84); }
      .cta { display: inline-block; margin-top: 28px; padding: 14px 22px; border-radius: 999px; background: #f7b955; color: #25172d; text-decoration: none; font: 700 15px/1 system-ui, sans-serif; }
      .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; padding: 42px 24px; }
      .card { background: white; border: 1px solid #eadfce; border-radius: 22px; padding: 24px; box-shadow: 0 20px 40px rgba(32, 19, 47, 0.08); }
      .card h3 { margin-top: 0; font-size: 22px; }
      .section { padding: 0 24px 48px; }
      .section h2 { font-size: 34px; margin-bottom: 12px; }
      .section li { font: 400 18px/1.7 system-ui, sans-serif; color: #334155; }
      .section ul { padding-left: 1.4em; margin: 0; }
      .section li { margin-bottom: 10px; }
      @media (max-width: 860px) { h1 { font-size: 40px; } .grid { grid-template-columns: 1fr; } }
    </style>
  </head>
  <body>
    <section class="hero">
      <div class="wrap">
        <div class="eyebrow">${safeOffer}</div>
        <h1>${safeAngle}</h1>
        <p class="lead">Built for ${safeAudienceLower} who want to close more from the same attention — without rebuilding everything from scratch.</p>
        <a class="cta" href="#apply">${cta}</a>
      </div>
    </section>
    <section class="grid wrap">
      <div class="card">
        <h3>The approach</h3>
        <p>${safeAngle}. Copy, structure, and CTA are built around this single idea — nothing dilutes it.</p>
      </div>
      <div class="card">
        <h3>Built for ${safeAudience}</h3>
        <p>For ${safeAudienceLower} ready to stop losing prospects to friction, unclear positioning, and weak calls to action.</p>
      </div>
      <div class="card">
        <h3>One clear ask</h3>
        <p>${safeNotes}</p>
        <p>Every section earns the next click.</p>
      </div>
    </section>
    <section class="section wrap">
      <h2>Why this page works</h2>
      <ul>
        <li>One positioning angle, held throughout: ${safeAngle}</li>
        <li>Written specifically for ${safeAudienceLower} — not a generic business audience</li>
        <li>Execution direction: <strong>${safeNotes}</strong></li>
      </ul>
    </section>
  </body>
</html>`;
}

export function listOffers() {
  return clone(offers);
}

export function listPages({ offerId } = {}) {
  const summaries = pages
    .filter((page) => !offerId || page.offerId === offerId)
    .map(({ id, offerId: currentOfferId, name, pageType, promptNotes, updatedAt }) => ({
      id,
      offerId: currentOfferId,
      name,
      pageType,
      promptNotes,
      updatedAt,
    }))
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));

  return clone(summaries);
}

export function getPage(pageId) {
  const page = pages.find((item) => item.id === pageId);
  return page ? clone(page) : null;
}

export function generateDraft(offerId, { pageType, notes }) {
  const offer = offers.find((item) => item.id === offerId);
  if (!offer) return null;

  return {
    id: `draft_${offerId}_${Date.now()}`,
    offerId,
    name: `${offer.name} Landing Page`,
    pageType: pageType || 'landing',
    promptNotes: notes || '',
    html: buildLandingPageHtml({
      offerId,
      offerName: offer.name,
      audience: offer.audience,
      angle: offer.angle,
      notes,
    }),
    updatedAt: new Date().toISOString(),
  };
}

export function savePage(pageId, body) {
  const html = typeof body?.html === 'string' ? body.html : null;
  const promptNotes = typeof body?.promptNotes === 'string' ? body.promptNotes : '';

  if (!html) return { error: 'invalid_html' };

  const existing = pages.find((item) => item.id === pageId);
  if (existing) {
    existing.html = html;
    existing.promptNotes = promptNotes;
    existing.updatedAt = new Date().toISOString();
    return { page: clone(existing) };
  }

  const offerId = String(pageId || '').replace(/^draft_/, '').replace(/_\d+$/, '');
  const offer = offers.find((item) => item.id === offerId);
  if (!offer) return { error: 'offer_not_found' };

  const created = {
    id: pageId,
    offerId,
    name: `${offer.name} Landing Page`,
    pageType: 'landing',
    promptNotes,
    html,
    updatedAt: new Date().toISOString(),
  };
  pages.push(created);
  return { page: clone(created) };
}
