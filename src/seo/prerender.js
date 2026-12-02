/**
 * BO2K — Server-Side Pre-rendering & SEO Engine
 * Generates full, crawler-friendly HTML with rich JSON-LD structured data,
 * Open Graph / Twitter Card tags, and prerendered semantic article body.
 */

import { ARCHIVE_BOOKS, getBookById } from '../data/books.js';
import { renderEditorialReader } from '../components/EditorialReader.js';
import { renderTopNavigation, renderBottomNavigation } from '../components/Navigation.js';
import { renderMarqueeHero } from '../components/MarqueeHero.js';
import { renderBookGridCard } from '../components/BookCard.js';
import { renderAnimatedWaveFooter } from '../components/Footer.js';
import { renderTermsConditionsView, renderPrivacyPolicyView } from '../components/LegalViews.js';

const CANONICAL_ORIGIN = 'https://bo2k.live';

/**
 * Escapes HTML attributes & text
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Strips HTML tags for clean meta descriptions
 */
function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>?/gm, '').replace(/\s+/g, ' ').trim();
}

/**
 * Builds Organization JSON-LD
 */
function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'BO2K',
    'alternateName': 'BO2K Editorial Archive',
    'url': CANONICAL_ORIGIN,
    'logo': `${CANONICAL_ORIGIN}/assets/bo2k-logo-ink.png`,
    'description': 'BO2K is a free, modern digital reading platform designed for curious minds who want to understand landmark books through concise, chapter-based insights without cognitive weight.',
    'sameAs': [
      'https://www.instagram.com/viraj.yml'
    ]
  };
}

/**
 * Builds WebSite JSON-LD with SearchAction
 */
function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': 'BO2K — Books Without Weight',
    'url': CANONICAL_ORIGIN,
    'description': 'Free curated digital reading platform deconstructing foundational books into chapter-by-chapter architectures, key takeaways, and core mental models.',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': {
        '@type': 'EntryPoint',
        'urlTemplate': `${CANONICAL_ORIGIN}/explore?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

/**
 * Builds BreadcrumbList JSON-LD
 */
function getBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, idx) => ({
      '@type': 'ListItem',
      'position': idx + 1,
      'name': item.name,
      'item': item.url
    }))
  };
}

/**
 * Builds Book & Article / Guide JSON-LD for a specific volume
 */
function getBookJsonLd(book) {
  const url = `${CANONICAL_ORIGIN}/book/${book.id}`;
  const coverUrl = book.coverImage ? `${CANONICAL_ORIGIN}/${book.coverImage}` : `${CANONICAL_ORIGIN}/assets/covers/atomic-habits.png`;

  const oneSentence = book.content?.oneSentence || book.tagline || '';
  const description = book.shortDescription || `${book.title} summary, key concepts, and actionable insights.`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Book',
      '@id': `${url}#book`,
      'name': book.title,
      'author': {
        '@type': 'Person',
        'name': book.author
      },
      'genre': book.category,
      'image': coverUrl,
      'url': url,
      'description': description,
      'inLanguage': 'en',
      'isAccessibleForFree': true
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      'isPartOf': {
        '@type': 'WebSite',
        'name': 'BO2K',
        'url': CANONICAL_ORIGIN
      },
      'headline': `${book.title} by ${book.author} — Summary, Key Insights & Analysis`,
      'description': `Comprehensive chapter-by-chapter breakdown and core takeaways of ${book.title} by ${book.author}. ${oneSentence}`,
      'about': {
        '@id': `${url}#book`
      },
      'author': {
        '@type': 'Organization',
        'name': 'BO2K Editorial Staff',
        'url': CANONICAL_ORIGIN
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'BO2K',
        'logo': {
          '@type': 'ImageObject',
          'url': `${CANONICAL_ORIGIN}/assets/bo2k-logo-ink.png`
        }
      },
      'image': coverUrl,
      'mainEntityOfPage': url,
      'inLanguage': 'en',
      'isAccessibleForFree': true
    }
  ];
}

/**
 * Generates the full HTML for the Home View
 */
export function prerenderHome() {
  const title = 'BO2K — Great books. Without the weight. | Free Landmark Book Summaries';
  const description = 'BO2K is a free, quiet digital sanctuary that deconstructs 47+ landmark books into concise, chapter-by-chapter insights, core mental models, and actionable takeaways.';
  const canonicalUrl = `${CANONICAL_ORIGIN}/`;

  const jsonLd = [
    getOrganizationJsonLd(),
    getWebSiteJsonLd()
  ];

  const mainContent = `
    <div class="view-container">
      ${renderMarqueeHero(ARCHIVE_BOOKS)}

      <hr class="section-divider" />

      <section style="margin: 4rem 0;">
        <div style="max-width: 720px; margin: 0 auto; text-align: center; display: flex; flex-direction: column; gap: 1.25rem;">
          <span class="meta-label">THE ARCHIVE MANIFESTO</span>
          <h2 style="font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: 400; line-height: 1.3;">
            “This feels like a place where books actually belong.”
          </h2>
          <p style="font-size: 1rem; line-height: 1.8; color: var(--text-secondary);">
            BO2K is completely free and built for readers who reverence profound thinking but refuse to be burdened by the physical or cognitive weight of unfinished books. We hand-curate the world’s most foundational works, distilling them one by one into pure conceptual clarity.
          </p>
        </div>
      </section>

      <section style="margin: 4rem 0;">
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2rem;">
          <div>
            <span class="meta-label">CURATED COLLECTION</span>
            <h2 style="font-size: 1.85rem;">Available Volumes (${ARCHIVE_BOOKS.length})</h2>
          </div>
          <a href="/explore" class="btn-ghost" data-action="nav-explore">
            <span>View All</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>

        <section class="book-grid">
          ${ARCHIVE_BOOKS.map((b, idx) => renderBookGridCard(b, idx)).join('')}
        </section>
      </section>
    </div>
  `;

  const topImages = ARCHIVE_BOOKS.slice(0, 4)
    .filter(b => b.coverImage)
    .map(b => `<link rel="preload" as="image" href="/${b.coverImage}" fetchpriority="high" />`)
    .join('\n  ');

  return renderDocument({
    title,
    description,
    canonicalUrl,
    ogType: 'website',
    ogImage: `${CANONICAL_ORIGIN}/assets/bo2k-logo-badge.png`,
    jsonLd,
    mainContent,
    currentView: 'home',
    extraHead: topImages
  });
}

/**
 * Generates the full HTML for the Explore / Library View
 */
export function prerenderExplore() {
  const title = `Curated Library Collection (${ARCHIVE_BOOKS.length} Landmark Books) — BO2K`;
  const description = `Explore BO2K’s complete free collection of ${ARCHIVE_BOOKS.length} foundational books across Psychology, Self Growth, Money, Philosophy, and Classics. Chapter-by-chapter breakdowns without the weight.`;
  const canonicalUrl = `${CANONICAL_ORIGIN}/explore`;

  const breadcrumbs = [
    { name: 'Home', url: `${CANONICAL_ORIGIN}/` },
    { name: 'Library Collection', url: canonicalUrl }
  ];

  const jsonLd = [
    getOrganizationJsonLd(),
    getBreadcrumbJsonLd(breadcrumbs)
  ];

  const categoryPillsHtml = [
    'All',
    '🔥 Viral & Trending',
    'Drama & Dark Classics',
    'Must-Have Classics',
    'Money & Ambition',
    'Psychology & Mindset',
    'Philosophy'
  ].map(cat => `
    <li>
      <button class="category-pill-compact ${cat === 'All' ? 'active' : ''}" data-action="filter-category" data-category="${cat}">
        ${cat}
      </button>
    </li>
  `).join('');

  const mainContent = `
    <div class="view-container">
      <header class="library-header-compact">
        <h1 class="library-title-main">Curated Library</h1>
        <p class="library-sub-compact">Explore ${ARCHIVE_BOOKS.length} landmark books, ideas and foundational insights — 100% free.</p>

        <div class="library-search-compact-wrap">
          <svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            id="explore-search-input"
            class="library-search-compact-input"
            placeholder="Search books, authors, concepts..."
            autocomplete="off"
            aria-label="Search books"
          />
        </div>
      </header>

      <nav class="categories-compact-bar" aria-label="Book Categories">
        <ul class="categories-compact-list">
          ${categoryPillsHtml}
        </ul>
      </nav>

      <section class="book-grid">
        ${ARCHIVE_BOOKS.map((b, idx) => renderBookGridCard(b, idx)).join('')}
      </section>
    </div>
  `;

  return renderDocument({
    title,
    description,
    canonicalUrl,
    ogType: 'website',
    ogImage: `${CANONICAL_ORIGIN}/assets/bo2k-logo-badge.png`,
    jsonLd,
    mainContent,
    currentView: 'explore'
  });
}

/**
 * Generates the full HTML for the Terms of Service View
 */
export function prerenderTerms() {
  const title = 'Terms & Conditions of Service — BO2K Editorial Archive';
  const description = 'Terms and Conditions of Service for BO2K. Independent educational commentary, transformative fair use principles, non-affiliation disclaimers, and limitation of liability.';
  const canonicalUrl = `${CANONICAL_ORIGIN}/terms`;

  const breadcrumbs = [
    { name: 'Home', url: `${CANONICAL_ORIGIN}/` },
    { name: 'Terms & Conditions', url: canonicalUrl }
  ];

  const jsonLd = [
    getOrganizationJsonLd(),
    getBreadcrumbJsonLd(breadcrumbs)
  ];

  const mainContent = renderTermsConditionsView();

  return renderDocument({
    title,
    description,
    canonicalUrl,
    ogType: 'website',
    ogImage: `${CANONICAL_ORIGIN}/assets/bo2k-logo-badge.png`,
    jsonLd,
    mainContent,
    currentView: 'terms'
  });
}

/**
 * Generates the full HTML for the Privacy Policy View
 */
export function prerenderPrivacy() {
  const title = 'Privacy Policy & Data Transparency — BO2K Editorial Archive';
  const description = 'Privacy Policy for BO2K. Zero tracking, no user registration, client-side local storage only, no third-party ad pixels, and strict non-sale of personal data.';
  const canonicalUrl = `${CANONICAL_ORIGIN}/privacy`;

  const breadcrumbs = [
    { name: 'Home', url: `${CANONICAL_ORIGIN}/` },
    { name: 'Privacy Policy', url: canonicalUrl }
  ];

  const jsonLd = [
    getOrganizationJsonLd(),
    getBreadcrumbJsonLd(breadcrumbs)
  ];

  const mainContent = renderPrivacyPolicyView();

  return renderDocument({
    title,
    description,
    canonicalUrl,
    ogType: 'website',
    ogImage: `${CANONICAL_ORIGIN}/assets/bo2k-logo-badge.png`,
    jsonLd,
    mainContent,
    currentView: 'privacy'
  });
}

/**
 * Generates the full HTML for a specific Book Guide Page
 */
export function prerenderBook(bookId) {
  // getBookById falls back to ARCHIVE_BOOKS[0], so check for exact match
  const book = ARCHIVE_BOOKS.find(b => b.id === bookId);
  if (!book) return null;

  const title = `${book.title} Summary & Key Insights by ${book.author} — BO2K`;
  
  // High-clarity, unique meta description
  const oneSentence = book.content?.oneSentence || book.tagline || '';
  const metaDesc = `Free, concise chapter-by-chapter guide to ${book.title} by ${book.author}. ${oneSentence} Read key takeaways, mental models, and practical frameworks on BO2K.`.slice(0, 160);

  const canonicalUrl = `${CANONICAL_ORIGIN}/book/${book.id}`;
  const coverUrl = book.coverImage ? `${CANONICAL_ORIGIN}/${book.coverImage}` : `${CANONICAL_ORIGIN}/assets/covers/atomic-habits.png`;

  const breadcrumbs = [
    { name: 'Home', url: `${CANONICAL_ORIGIN}/` },
    { name: 'Library', url: `${CANONICAL_ORIGIN}/explore` },
    { name: book.category, url: `${CANONICAL_ORIGIN}/explore` },
    { name: book.title, url: canonicalUrl }
  ];

  const jsonLd = [
    ...getBookJsonLd(book),
    getBreadcrumbJsonLd(breadcrumbs)
  ];

  // Render the exact same reader UI that client uses
  const mainContent = renderEditorialReader(book, false);

  const extraHead = book.coverImage ? `<link rel="preload" as="image" href="/${book.coverImage}" fetchpriority="high" />` : '';

  return renderDocument({
    title,
    description: metaDesc,
    canonicalUrl,
    ogType: 'article',
    ogImage: coverUrl,
    jsonLd,
    mainContent,
    currentView: 'reader',
    activeBookId: book.id,
    extraHead
  });
}

/**
 * Core HTML Document Assembly
 */
function renderDocument({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage,
  jsonLd = [],
  mainContent,
  currentView = 'home',
  activeBookId = '',
  extraHead = ''
}) {
  const jsonLdScripts = jsonLd.map(item => `
  <script type="application/ld+json">
${JSON.stringify(item, null, 2)}
  </script>
  `).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <base href="/" />
  <title>${escapeHtml(title)}</title>
  
  <!-- Primary SEO Metadata -->
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />

  <!-- Verification Tags -->
  <meta name="google-site-verification" content="sICZ18d14-06Dvl2iDLe24gCaJkvXiIWra9kdALF1qY" />
  <meta name="theme-color" content="#F8F5EE" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />

  ${extraHead}

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${escapeHtml(ogImage)}" />
  <meta property="og:site_name" content="BO2K" />
  <meta property="og:locale" content="en_US" />

  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImage)}" />

  <!-- Favicon & Brand Icons -->
  <link rel="icon" type="image/x-icon" href="/favicon.ico" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png" />
  <link rel="manifest" href="/manifest.json" />

  <!-- Google Fonts Preconnect & Stylesheets -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&amp;family=Plus+Jakarta+Sans:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet" />

  <!-- Stylesheets -->
  <link rel="stylesheet" href="/styles/main.css" />
  <link rel="stylesheet" href="/styles/layout.css" />
  <link rel="stylesheet" href="/styles/components.css" />
  <link rel="stylesheet" href="/styles/reader-themes.css" />

  <!-- Schema.org Structured Data (JSON-LD) -->
${jsonLdScripts}
</head>
<body>
  <div id="app" data-prerendered="true" data-initial-view="${escapeHtml(currentView)}" data-initial-book="${escapeHtml(activeBookId)}">
    <div class="app-shell">
      ${renderTopNavigation(currentView)}
      <main id="main-content" role="main">
        ${mainContent}
      </main>
      ${renderAnimatedWaveFooter()}
      ${renderBottomNavigation(currentView)}
    </div>
  </div>

  <!-- Application Entrypoint -->
  <script type="module" src="/src/app.js"></script>
</body>
</html>
`;
}
