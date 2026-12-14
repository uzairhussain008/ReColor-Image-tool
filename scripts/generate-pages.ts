import fs from 'node:fs';
import path from 'node:path';
import { ALL_SUBPAGES, TOOL_PAGES, TRUST_PAGES, SITE_ORIGIN, ToolOrTrustPage } from '../src/data/pages';

const TODAY = '2026-11-27';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildBreadcrumbJsonLd(page: ToolOrTrustPage): string {
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_ORIGIN}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.breadcrumbName,
          item: page.canonical,
        },
      ],
    },
    null,
    2
  );
}

function buildFaqJsonLd(page: ToolOrTrustPage): string | null {
  if (!page.faqs || page.faqs.length === 0) return null;
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    null,
    2
  );
}

function renderSubpageHtml(page: ToolOrTrustPage): string {
  const breadcrumbLd = buildBreadcrumbJsonLd(page);
  const faqLd = buildFaqJsonLd(page);

  const relatedPages = (page.relatedPaths || [])
    .map((p) => ALL_SUBPAGES.find((item) => item.path === p))
    .filter((item): item is ToolOrTrustPage => Boolean(item));

  const stepsHtml =
    page.steps && page.steps.length > 0
      ? `
        <section class="pg-card">
          <h2>Step-by-Step Guide</h2>
          <div class="pg-grid">
            ${page.steps
              .map(
                (s) => `
              <div class="pg-subcard">
                <h3>${escapeHtml(s.title)}</h3>
                <p>${escapeHtml(s.description)}</p>
              </div>`
              )
              .join('')}
          </div>
        </section>`
      : '';

  const tipsHtml =
    page.tips && page.tips.length > 0
      ? `
        <section class="pg-card">
          <h2>Practical Tips for Cleaner Results</h2>
          <div class="pg-grid">
            ${page.tips
              .map(
                (t) => `
              <div class="pg-subcard">
                <h3>${escapeHtml(t.title)}</h3>
                <p>${escapeHtml(t.description)}</p>
              </div>`
              )
              .join('')}
          </div>
        </section>`
      : '';

  const faqsHtml =
    page.faqs && page.faqs.length > 0
      ? `
        <section class="pg-card">
          <h2>Frequently Asked Questions</h2>
          <div class="pg-stack">
            ${page.faqs
              .map(
                (f) => `
              <div class="pg-subcard">
                <h3>${escapeHtml(f.question)}</h3>
                <p>${escapeHtml(f.answer)}</p>
              </div>`
              )
              .join('')}
          </div>
        </section>`
      : '';

  const sectionsHtml =
    page.sections && page.sections.length > 0
      ? page.sections
          .map(
            (sec) => `
        <section class="pg-card">
          <h2>${escapeHtml(sec.heading)}</h2>
          ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n          ')}
        </section>`
          )
          .join('')
      : '';

  const relatedHtml =
    relatedPages.length > 0
      ? `
        <section class="pg-related">
          <h2>${page.kind === 'tool' ? 'Related Tools' : 'Related Pages'}</h2>
          <div class="pg-grid">
            ${relatedPages
              .map(
                (rel) => `
              <div class="pg-card">
                <a class="pg-link" href="${escapeHtml(rel.path)}"><strong>${escapeHtml(rel.anchorLabel || rel.breadcrumbName)}</strong></a>
                <p>${escapeHtml(rel.description)}</p>
              </div>`
              )
              .join('')}${
                page.kind === 'tool'
                  ? `
              <div class="pg-card">
                <a class="pg-link" href="/"><strong>Recolor image online free</strong></a>
                <p>Return to the main browser workspace with presets, sliders, duotone, and brush tools.</p>
              </div>`
                  : ''
              }
          </div>
        </section>`
      : '';

  return `<!doctype html>
<html lang="en">
  <head>
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-W6BS9ZGB');</script>
    <!-- End Google Tag Manager -->
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="title" content="${escapeHtml(page.title)}" />
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="author" content="ReColor Image" />
    <meta name="robots" content="index, follow" />
    <meta name="google-site-verification" content="HXrzPrp6HDfzVRJFkBHW92hF-fEMq2hDAu4m3TFKTHk" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/favicon.svg" />
    <link rel="canonical" href="${escapeHtml(page.canonical)}" />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${escapeHtml(page.canonical)}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:image" content="${SITE_ORIGIN}/samples/cobalt-trench-coat.webp" />
    <meta property="og:site_name" content="ReColor Image" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${escapeHtml(page.canonical)}" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${SITE_ORIGIN}/samples/cobalt-trench-coat.webp" />

    <script type="application/ld+json">
${breadcrumbLd}
    </script>${
      faqLd
        ? `
    <script type="application/ld+json">
${faqLd}
    </script>`
        : ''
    }
    <style>
      body { margin: 0; background: #fafafa; color: #171717; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; -webkit-font-smoothing: antialiased; }
      .pg-nav { background: #fff; border-bottom: 1px solid #e5e5e5; padding: 0 16px; }
      .pg-nav-inner { max-width: 1280px; margin: 0 auto; height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
      .pg-brand { font-weight: 800; font-size: 18px; text-decoration: none; color: #171717; }
      .pg-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 13px; }
      .pg-links a { color: #525252; text-decoration: none; font-weight: 500; }
      .pg-main { max-width: 896px; margin: 0 auto; padding: 40px 16px; }
      .pg-main h1 { font-size: clamp(26px, 4vw, 36px); font-weight: 800; line-height: 1.15; margin: 12px 0 16px; }
      .pg-main h2 { font-size: 20px; font-weight: 800; margin: 0 0 12px; }
      .pg-main h3 { font-size: 15px; font-weight: 700; margin: 0 0 6px; }
      .pg-main p { font-size: 14px; line-height: 1.65; color: #525252; margin: 0 0 12px; }
      .pg-cta { display: inline-block; padding: 10px 18px; background: #171717; color: #fff; text-decoration: none; border-radius: 10px; font-size: 13px; font-weight: 600; margin: 8px 0 24px; }
      .pg-card { background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; padding: 24px; margin-bottom: 24px; }
      .pg-subcard { background: #fafafa; border: 1px solid #e5e5e5; border-radius: 12px; padding: 16px; }
      .pg-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
      .pg-stack { display: grid; gap: 12px; }
      .pg-link { display: block; text-decoration: none; color: inherit; }
      .pg-footer { background: #fff; border-top: 1px solid #e5e5e5; padding: 32px 16px; font-size: 12px; color: #525252; }
      .pg-footer-inner { max-width: 1280px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; }
      .pg-footer a { color: #525252; text-decoration: none; margin-right: 12px; }
    </style>
  </head>
  <body class="bg-neutral-50 text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W6BS9ZGB"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->
    <div id="root">
      <header class="pg-nav">
        <div class="pg-nav-inner">
          <a class="pg-brand" href="/">ReColor Image</a>
          <nav class="pg-links" aria-label="Main navigation">
            <a href="/">Home</a>
            ${TOOL_PAGES.map((t) => `<a href="${escapeHtml(t.path)}">${escapeHtml(t.navLabel)}</a>`).join('\n            ')}
            ${TRUST_PAGES.map((t) => `<a href="${escapeHtml(t.path)}">${escapeHtml(t.navLabel)}</a>`).join('\n            ')}
          </nav>
        </div>
      </header>
      <main class="pg-main">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>${escapeHtml(page.breadcrumbName)}</span></nav>
        <h1>${escapeHtml(page.h1)}</h1>
        ${page.lastUpdated ? `<p><strong>Last updated:</strong> ${escapeHtml(page.lastUpdated)}</p>` : ''}
        ${page.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n        ')}
        <div>
          <a class="pg-cta" href="/#editor">${escapeHtml(page.ctaLabel || 'Open ReColor Image Editor')}</a>
          ${page.contactEmail ? ` <a href="mailto:${escapeHtml(page.contactEmail)}">${escapeHtml(page.contactEmail)}</a>` : ''}
        </div>
        ${stepsHtml}
        ${tipsHtml}
        ${faqsHtml}
        ${sectionsHtml}
        ${relatedHtml}
      </main>
      <footer class="pg-footer">
        <div class="pg-footer-inner">
          <div>© 2026 ReColor Image</div>
          <div>
            <a href="/">Home</a>
            ${ALL_SUBPAGES.map((p) => `<a href="${escapeHtml(p.path)}">${escapeHtml(p.navLabel)}</a>`).join('\n            ')}
          </div>
        </div>
      </footer>
    </div>
    <script type="module" src="/src/pageEntry.tsx"></script>
  </body>
</html>
`;
}

function main() {
  const rootDir = process.cwd();

  for (const page of ALL_SUBPAGES) {
    const dir = path.join(rootDir, page.slug);
    fs.mkdirSync(dir, { recursive: true });
    const filePath = path.join(dir, 'index.html');
    fs.writeFileSync(filePath, renderSubpageHtml(page), 'utf8');
    console.log(`Generated ${page.slug}/index.html`);
  }

  // Update public/sitemap.xml with Home + all 8 pages
  const UPDATED_2026_12_14 = new Set([
    `${SITE_ORIGIN}/`,
    ...TOOL_PAGES.map((p) => p.canonical),
  ]);

  const urls = [
    { loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' },
    ...TOOL_PAGES.map((p) => ({ loc: p.canonical, changefreq: 'monthly', priority: '0.8' })),
    ...TRUST_PAGES.map((p) => ({ loc: p.canonical, changefreq: 'monthly', priority: '0.5' })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${UPDATED_2026_12_14.has(u.loc) ? '2026-12-14' : TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemap, 'utf8');
  console.log('Updated public/sitemap.xml with 9 URLs');
}

main();
