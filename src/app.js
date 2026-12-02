/**
 * BO2K — Application Orchestrator & View Controller
 * Two-Volume Curated Library: Atomic Habits & Mindset
 */

import { store } from './state/store.js';
import { ARCHIVE_BOOKS, CATEGORIES, getBookById, getFeaturedBook, filterBooksByCategory } from './data/books.js';
import { renderTopNavigation, renderBottomNavigation, ICONS } from './components/Navigation.js';
import { renderBookGridCard, renderFeaturedBook, renderArchiveListItem, escapeHtml } from './components/BookCard.js';
import { renderBookCover } from './components/BookCover.js';
import { renderEditorialReader } from './components/EditorialReader.js';
import { renderSearchModal } from './components/SearchModal.js';
import { renderEmptyState } from './components/EmptyState.js';
import { renderHowItWorksModal } from './components/HowItWorksModal.js';
import { renderMarqueeHero } from './components/MarqueeHero.js';
import { renderAnimatedWaveFooter, FOOTER_ICONS, initBeamWordmarkFooter } from './components/Footer.js';
import { triggerBookOpenTransition } from './components/BookOpenTransition.js';
import { renderTermsConditionsView, renderPrivacyPolicyView } from './components/LegalViews.js';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('bo2k_theme') || 'paper';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const isPrerendered = document.getElementById('app')?.getAttribute('data-prerendered') === 'true';

  initRoute(isPrerendered);
  window.addEventListener('hashchange', () => initRoute(false));
  window.addEventListener('popstate', () => initRoute(false));
  bindGlobalEvents();
  bindScrollProgress();
  store.subscribe(renderApp);

  if (!isPrerendered) {
    // Client-only: render immediately
    renderApp(store.getState());
  } else {
    // Prerendered HTML: initialize dynamic footer sizing & event listeners immediately
    initBeamWordmarkFooter();
  }
});

/**
 * Unified route initializer — supports both clean path URLs and legacy hash URLs.
 * When `skipRender` is true (prerendered pages), it initializes state without
 * triggering a full re-render (to avoid destroying server HTML).
 */
function initRoute(skipRender = false) {
  const pathname = window.location.pathname;
  const hash = window.location.hash.replace(/^#\/?/, '');

  let view = null;
  let bookId = null;

  // 1. Try clean pathname routes first
  if (pathname === '/' || pathname === '') {
    view = 'home';
  } else if (pathname === '/explore') {
    view = 'explore';
  } else if (pathname === '/profile' || pathname === '/sanctuary') {
    view = 'profile';
  } else if (pathname === '/library') {
    view = 'library';
  } else if (pathname === '/terms' || pathname === '/terms-and-conditions') {
    view = 'terms';
  } else if (pathname === '/privacy' || pathname === '/privacy-policy') {
    view = 'privacy';
  } else {
    const bookMatch = pathname.match(/^\/book\/([a-zA-Z0-9_-]+)$/);
    if (bookMatch) {
      view = 'reader';
      bookId = bookMatch[1];
    }
  }

  // 2. If pathname didn't match a known route, fall back to hash routing
  if (!view && hash) {
    const parts = hash.split('/');
    const hashView = parts[0];
    bookId = parts[1] || null;

    if (hashView === 'search') {
      view = 'explore';
      // Redirect hash URL to clean URL
      window.history.replaceState(null, '', '/explore');
      // Will open search after navigateTo
    } else if (hashView === 'philosophy' || hashView === 'how-it-works') {
      view = 'home';
      window.history.replaceState(null, '', '/');
    } else if (hashView === 'terms' || hashView === 'terms-and-conditions') {
      view = 'terms';
      window.history.replaceState(null, '', '/terms');
    } else if (hashView === 'privacy' || hashView === 'privacy-policy') {
      view = 'privacy';
      window.history.replaceState(null, '', '/privacy');
    } else if (hashView === 'reader' || hashView === 'book') {
      view = 'reader';
      if (bookId) window.history.replaceState(null, '', `/book/${bookId}`);
    } else if (hashView === 'home') {
      view = 'home';
      window.history.replaceState(null, '', '/');
    } else if (hashView === 'explore') {
      view = 'explore';
      window.history.replaceState(null, '', '/explore');
    } else if (['library', 'profile'].includes(hashView)) {
      view = hashView;
    } else {
      view = 'home';
    }
  }

  // 3. Default fallback
  if (!view) view = 'home';
  if (!bookId) bookId = ARCHIVE_BOOKS[0]?.id || null;

  if (skipRender) {
    // Set state silently — don't push history, don't re-render
    store.setState({
      currentView: view,
      activeBookId: bookId,
      activeChapterIndex: 0,
      isSearchOpen: false,
      isHowItWorksOpen: false
    }, false);
  } else {
    store.navigateTo(view, bookId, 0);
  }

  // Handle hash-specific modals
  if (hash === 'search') store.openSearch();
  if (hash === 'philosophy' || hash === 'how-it-works') store.openHowItWorks();
}

function bindScrollProgress() {
  window.addEventListener('scroll', () => {
    const atomicBar = document.getElementById('atomic-reading-progress');
    const mindsetBar = document.getElementById('mindset-reading-progress');
    const editorialBar = document.getElementById('editorial-reading-progress');
    const progressBar = atomicBar || mindsetBar || editorialBar;
    if (progressBar) {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${percent}%`;
    }
  }, { passive: true });
}

function renderApp(state) {
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const { currentView, activeBookId, selectedCategory, searchQuery, isSearchOpen, isHowItWorksOpen, savedBookIds } = state;
  const activeBook = getBookById(activeBookId) || ARCHIVE_BOOKS[0];

  const activeInputId = document.activeElement ? document.activeElement.id : null;
  const cursorStart = (activeInputId && document.activeElement.selectionStart !== undefined) ? document.activeElement.selectionStart : null;
  const cursorEnd = (activeInputId && document.activeElement.selectionEnd !== undefined) ? document.activeElement.selectionEnd : null;

  let mainViewHtml = '';

  switch (currentView) {
    case 'home':
      mainViewHtml = renderHomeView();
      break;
    case 'explore':
      mainViewHtml = renderExploreView(selectedCategory, searchQuery);
      break;
    case 'book':
    case 'reader':
      mainViewHtml = renderEditorialReader(activeBook, store.isBookSaved(activeBook.id));
      break;
    case 'library':
      mainViewHtml = renderLibraryView(savedBookIds);
      break;
    case 'profile':
      mainViewHtml = renderProfileView(state);
      break;
    case 'terms':
      mainViewHtml = renderTermsConditionsView();
      break;
    case 'privacy':
      mainViewHtml = renderPrivacyPolicyView();
      break;
    default:
      mainViewHtml = renderHomeView();
  }

  appRoot.innerHTML = `
    <div class="app-shell">
      ${renderTopNavigation(currentView)}
      <main id="main-content" role="main">
        ${mainViewHtml}
      </main>
      ${renderAnimatedWaveFooter()}
      ${renderBottomNavigation(currentView)}
    </div>

    <!-- Modals & Overlays -->
    ${renderSearchModal(searchQuery, isSearchOpen)}
    ${renderHowItWorksModal(isHowItWorksOpen)}
  `;

  // Initialize Beam Wordmark Footer physics, dynamic sizing, and observers
  initBeamWordmarkFooter();

  // Focus search if open or preserve inline search focus
  if (isSearchOpen) {
    const searchInput = document.getElementById('search-input-field');
    if (searchInput) {
      searchInput.focus();
      const len = searchInput.value.length;
      searchInput.setSelectionRange(len, len);
    }
  } else if (activeInputId === 'explore-search-input') {
    const exploreInput = document.getElementById('explore-search-input');
    if (exploreInput) {
      exploreInput.focus();
      if (cursorStart !== null && cursorEnd !== null) {
        exploreInput.setSelectionRange(cursorStart, cursorEnd);
      }
    }
  }

  updatePageMeta(currentView, activeBook);
}

function updatePageMeta(currentView, activeBook) {
  let title = 'BO2K — Great books. Without the weight.';
  if (currentView === 'explore') title = 'Library Collection — BO2K';
  if ((currentView === 'book' || currentView === 'reader') && activeBook) {
    title = `${activeBook.title} by ${activeBook.author} — BO2K`;
  }
  if (currentView === 'library') title = 'Your Library Shelf — BO2K';
  if (currentView === 'profile') title = 'Reader Sanctuary — BO2K';
  if (currentView === 'terms') title = 'Terms & Conditions of Service — BO2K';
  if (currentView === 'privacy') title = 'Privacy Policy — BO2K';
  document.title = title;
}

/* ==========================================================================
   VIEW RENDERERS
   ========================================================================== */

function renderHomeView() {
  const books = ARCHIVE_BOOKS;
  const featured = books.find(b => b.id === 'mindset') || books[0];

  return `
    <div class="view-container">
      <!-- ANIMATED MARQUEE HERO (21st.dev Adapted) -->
      ${renderMarqueeHero(books)}

      <hr class="section-divider" />

      <!-- EDITORIAL PHILOSOPHY STRIP -->
      <section style="margin: 4rem 0;">
        <div style="max-width: 720px; margin: 0 auto; text-align: center; display: flex; flex-direction: column; gap: 1.25rem;">
          <span class="meta-label">THE ARCHIVE MANIFESTO</span>
          <h2 style="font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: 400; line-height: 1.3;">
            “This feels like a place where books actually belong.”
          </h2>
          <p style="font-size: 1rem; line-height: 1.8; color: var(--text-secondary);">
            We are hand-curating the world’s most foundational books, distilling them one by one. No artificial summaries, no algorithmic clutter. Pure conceptual clarity.
          </p>
        </div>
      </section>

      <!-- CURATED BOOK GRID -->
      <section style="margin: 4rem 0;">
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2rem;">
          <div>
            <span class="meta-label">CURATED COLLECTION</span>
            <h2 style="font-size: 1.85rem;">Available Volumes</h2>
          </div>
          <button class="btn-ghost" data-action="nav-explore">
            <span>View All</span>
            ${ICONS.arrowRight}
          </button>
        </div>

        <section class="book-grid">
          ${books.map((b, idx) => renderBookGridCard(b, idx)).join('')}
        </section>
      </section>
    </div>
  `;
}

function renderExploreView(selectedCategory = 'All', searchQuery = '') {
  let books = filterBooksByCategory(selectedCategory);
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    books = books.filter(b =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      (b.metadata && b.metadata.toLowerCase().includes(q))
    );
  }

  const categoryPillsHtml = CATEGORIES.map(cat => {
    const isActive = cat.toLowerCase() === (selectedCategory || 'All').toLowerCase();
    return `
      <li>
        <button class="category-pill-compact ${isActive ? 'active' : ''}" data-action="filter-category" data-category="${cat}">
          ${cat}
        </button>
      </li>
    `;
  }).join('');

  return `
    <div class="view-container">
      <!-- Minimal Compact Library Header -->
      <header class="library-header-compact">
        <h1 class="library-title-main">Library</h1>
        <p class="library-sub-compact">Explore books, ideas and stories.</p>

        <div class="library-search-compact-wrap">
          ${ICONS.search}
          <input
            type="text"
            id="explore-search-input"
            class="library-search-compact-input"
            placeholder="Search books..."
            value="${escapeHtml(searchQuery || '')}"
            autocomplete="off"
            aria-label="Search books"
          />
        </div>
      </header>

      <!-- Compact Category Filters (Horizontal scrolling) -->
      <nav class="categories-compact-bar" aria-label="Book Categories">
        <ul class="categories-compact-list">
          ${categoryPillsHtml}
        </ul>
      </nav>

      <!-- Clean Compact Book Grid (2 books/row on mobile) -->
      ${books.length > 0 ? `
        <section class="book-grid">
          ${books.map((b, idx) => renderBookGridCard(b, idx)).join('')}
        </section>
      ` : `
        <div class="empty-library-notice">
          <h3 class="empty-library-notice-title">No books found</h3>
          <p class="empty-library-notice-sub">
            ${searchQuery ? `No titles matching "${escapeHtml(searchQuery)}".` : `No books in ${escapeHtml(selectedCategory)} yet.`}
          </p>
          <button class="category-pill-compact active" data-action="filter-category" data-category="All" style="margin-top: 0.5rem;">
            View All Books
          </button>
        </div>
      `}
    </div>
  `;
}

function renderLibraryView(savedBookIds) {
  const savedBooks = savedBookIds.map(id => getBookById(id)).filter(Boolean);

  return `
    <div class="view-container">
      <header style="margin-bottom: 2rem;">
        <span class="meta-label">SAVED ARCHIVE</span>
        <h1 style="font-size: clamp(2.25rem, 5vw, 3.25rem); margin-top: 0.35rem;">Your Shelf</h1>
        <p style="font-size: 0.9375rem; color: var(--text-muted); margin-top: 0.5rem;">
          Volumes you have saved for repeated contemplation and study.
        </p>
      </header>

      ${savedBooks.length > 0 ? `
        <section class="book-grid">
          ${savedBooks.map((b, idx) => renderBookGridCard(b, idx)).join('')}
        </section>
      ` : renderEmptyState({
        title: 'Your shelf is waiting.',
        subtext: 'Save books from the library to access them here directly.',
        actionLabel: 'Explore Library',
        action: 'nav-explore'
      })}
    </div>
  `;
}

function renderProfileView(state) {
  const savedCount = state.savedBookIds.length;
  const profile = state.profile || {
    name: 'Curious Scholar',
    theme: 'paper',
    fontSize: 'standard',
    readingGoal: 5
  };

  // Initials for avatar
  const initials = (profile.name || 'Curious Scholar')
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'CS';

  // Saved books details
  const savedBooks = state.savedBookIds
    .map(id => getBookById(id))
    .filter(Boolean);

  const estimatedReadingMinutes = savedBooks.reduce((sum, b) => {
    const mins = parseInt(b.estimatedReadingTime, 10) || 12;
    return sum + mins;
  }, 0) || (savedCount > 0 ? savedCount * 12 : 0);

  const goal = profile.readingGoal || 5;
  const progressPercent = Math.min(100, Math.round((savedCount / goal) * 100));

  return `
    <div class="view-container profile-sanctuary-wrap">
      <!-- 1. Editorial Identity Card -->
      <div class="profile-hero-card">
        <div class="profile-hero-top">
          <div class="profile-avatar-box" aria-hidden="true">${initials}</div>

          <div class="profile-details">
            <div class="profile-eyebrow-row">
              <span class="meta-label">READER SANCTUARY</span>
              <span class="profile-badge-patron">✦ Archive Patron · 2026</span>
              <span class="profile-badge-patron" style="color: #2E7D32; background: rgba(46, 125, 50, 0.08); border-color: rgba(46, 125, 50, 0.2);">● 100% On-Device Private</span>
            </div>

            <div style="display: flex; align-items: baseline; gap: 0.75rem; flex-wrap: wrap;">
              <h1 class="profile-name-heading">${escapeHtml(profile.name)}</h1>
              <button class="profile-btn-chip" data-action="edit-reader-name" title="Rename your reader moniker" style="padding: 0.25rem 0.65rem; font-size: 0.72rem;">
                ✏️ Edit Name
              </button>
            </div>

            <p class="profile-mantra-text">
              “In an era of endless algorithmic noise, reading deeply without the weight is a quiet act of intellectual rebellion.”
            </p>
          </div>
        </div>

        <div class="profile-hero-actions">
          <button class="profile-btn-chip" data-action="nav-library">
            📚 Jump to My Shelf (${savedCount})
          </button>
          <button class="profile-btn-chip" data-action="export-shelf">
            📥 Export My Reading Data
          </button>
          <button class="profile-btn-chip" data-action="open-how-it-works">
            ✨ Editorial Methodology
          </button>
        </div>
      </div>

      <!-- 2. Reading Momentum & Stats Grid -->
      <div class="profile-stats-grid">
        <div class="profile-metric-card">
          <span class="profile-metric-label">Saved to Shelf</span>
          <div class="profile-metric-number">${savedCount}</div>
          <p class="profile-metric-subtext">Curated volumes preserved in your personal collection.</p>
          <button class="profile-metric-link" data-action="nav-library">Open Personal Shelf →</button>
        </div>

        <div class="profile-metric-card">
          <span class="profile-metric-label">Curated Masterworks</span>
          <div class="profile-metric-number">${ARCHIVE_BOOKS.length}</div>
          <p class="profile-metric-subtext">Foundational volumes fully unlocked in the archive.</p>
          <button class="profile-metric-link" data-action="nav-explore">Explore All 47 Volumes →</button>
        </div>

        <div class="profile-metric-card">
          <span class="profile-metric-label">Deep Reading Invested</span>
          <div class="profile-metric-number">${estimatedReadingMinutes} <span style="font-size: 1.15rem; font-weight: 500;">min</span></div>
          <p class="profile-metric-subtext">High-leverage conceptual knowledge absorbed without filler.</p>
        </div>

        <div class="profile-metric-card">
          <span class="profile-metric-label">Knowledge Domains</span>
          <div class="profile-metric-number">5</div>
          <p class="profile-metric-subtext">Wealth, Mindset, Dark Classics, Literature, and Focus.</p>
        </div>
      </div>

      <!-- 3. Reading Studio Atmosphere Settings -->
      <div class="profile-panel">
        <div class="profile-panel-header">
          <h2 class="profile-panel-title">Reading Atmosphere & Lighting</h2>
          <p class="profile-panel-desc">Tailor the visual surface and contrast to match your room lighting and reading comfort.</p>
        </div>

        <div class="profile-theme-grid">
          <button class="profile-theme-item ${profile.theme === 'paper' ? 'active' : ''}" data-action="set-theme" data-theme="paper">
            <div class="profile-swatch swatch-paper">Aa</div>
            <div class="profile-theme-meta">
              <strong>Warm Paper ${profile.theme === 'paper' ? '✓' : ''}</strong>
              <p>Classic warm ivory bookcloth for daylight reading.</p>
            </div>
          </button>

          <button class="profile-theme-item ${profile.theme === 'sepia' ? 'active' : ''}" data-action="set-theme" data-theme="sepia">
            <div class="profile-swatch swatch-sepia">Aa</div>
            <div class="profile-theme-meta">
              <strong>Vintage Sepia ${profile.theme === 'sepia' ? '✓' : ''}</strong>
              <p>Gentle amber parchment tone for evening comfort.</p>
            </div>
          </button>

          <button class="profile-theme-item ${profile.theme === 'midnight' ? 'active' : ''}" data-action="set-theme" data-theme="midnight">
            <div class="profile-swatch swatch-midnight">Aa</div>
            <div class="profile-theme-meta">
              <strong>Midnight Obsidian ${profile.theme === 'midnight' ? '✓' : ''}</strong>
              <p>OLED true dark contrast for distraction-free night focus.</p>
            </div>
          </button>
        </div>
      </div>

      <!-- 4. Typography Scale Preferences -->
      <div class="profile-panel">
        <div class="profile-panel-header">
          <h2 class="profile-panel-title">Editorial Typography Scale</h2>
          <p class="profile-panel-desc">Select comfortable text scaling for chapter reading and conceptual analysis.</p>
        </div>

        <div class="profile-typography-row">
          <button class="profile-font-btn ${profile.fontSize === 'compact' ? 'active' : ''}" data-action="set-font-size" data-size="compact">
            Compact (15px)
          </button>
          <button class="profile-font-btn ${profile.fontSize === 'standard' ? 'active' : ''}" data-action="set-font-size" data-size="standard">
            Standard (16px)
          </button>
          <button class="profile-font-btn ${profile.fontSize === 'generous' ? 'active' : ''}" data-action="set-font-size" data-size="generous">
            Generous (18px)
          </button>
        </div>
      </div>

      <!-- 5. Monthly Reading Commitment & Progress -->
      <div class="profile-goal-card">
        <div class="profile-goal-header">
          <div>
            <span class="meta-label">MONTHLY COMMITMENT</span>
            <h3 class="profile-goal-title">Reading Target: ${goal} Volumes / Month</h3>
          </div>
          <div class="profile-goal-controls">
            <span style="font-size: 0.8125rem; color: var(--text-muted); margin-right: 0.25rem;">Adjust Target:</span>
            <button class="goal-btn-step" data-action="adjust-goal" data-delta="-1" title="Decrease target" aria-label="Decrease target">−</button>
            <button class="goal-btn-step" data-action="adjust-goal" data-delta="1" title="Increase target" aria-label="Increase target">+</button>
          </div>
        </div>

        <div class="profile-progress-track">
          <div class="profile-progress-fill" style="width: ${progressPercent}%;"></div>
        </div>

        <div class="profile-goal-caption">
          <span><strong>${savedCount}</strong> of <strong>${goal}</strong> books preserved (${progressPercent}% completed)</span>
          <span>${savedCount >= goal ? '🎉 Target Achieved!' : `${goal - savedCount} more to reach target`}</span>
        </div>
      </div>

      <!-- 6. Active Shelf Quick Access -->
      <div class="profile-panel">
        <div class="profile-panel-header" style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.5rem;">
          <div>
            <h2 class="profile-panel-title">Active Shelf Quick Continue</h2>
            <p class="profile-panel-desc">Quickly resume reading your saved volumes.</p>
          </div>
          ${savedCount > 0 ? `
            <button class="btn-ghost" data-action="nav-library" style="padding: 0; font-size: 0.82rem;">
              View All on Shelf →
            </button>
          ` : ''}
        </div>

        ${savedCount > 0 ? `
          <div class="profile-shelf-strip">
            ${savedBooks.slice(0, 4).map(book => `
              <div class="profile-shelf-card">
                <img src="${book.coverImage}" alt="${escapeHtml(book.title)}" class="profile-shelf-thumb" />
                <div class="profile-shelf-info">
                  <span class="profile-shelf-title">${escapeHtml(book.title)}</span>
                  <span class="profile-shelf-author">${escapeHtml(book.author)}</span>
                  <button class="profile-shelf-btn" data-action="open-book" data-book-id="${book.id}">
                    Read Summary →
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div style="background: var(--bg-primary); border: 1px dashed var(--border-subtle); border-radius: 8px; padding: 2rem; text-align: center;">
            <p style="font-family: var(--font-serif); font-size: 1.15rem; color: var(--text-primary); margin-bottom: 0.5rem;">Your personal shelf is currently quiet.</p>
            <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1.25rem;">Explore our curated collection and bookmark books to continue reading from here.</p>
            <button class="btn-secondary" data-action="nav-explore">
              Explore 47 Landmark Volumes
            </button>
          </div>
        `}
      </div>

      <!-- 7. Data Sovereignty & Offline-First Privacy -->
      <div class="profile-privacy-box">
        <div class="privacy-info-block">
          <h3 class="privacy-title">
            <span>🔒</span>
            <span>100% Offline-First Privacy Guarantee</span>
          </h3>
          <p class="privacy-desc">
            All your saved books, preferences, and reading progress are stored strictly on this device in your browser's private storage. No remote servers track your reading velocity, and no advertisers have access to your thoughts.
          </p>
        </div>

        <div class="privacy-actions">
          <button class="profile-btn-chip" data-action="export-shelf">
            📥 Export Shelf (.json)
          </button>
          <button class="profile-btn-chip" data-action="clear-shelf-data" style="color: #C0392B; border-color: rgba(192, 57, 43, 0.3);">
            🗑️ Clear Saved Shelf
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   EVENT DELEGATION & ACTION HANDLERS
   ========================================================================== */

function bindGlobalEvents() {
  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.getAttribute('data-action');
    const bookId = actionEl.getAttribute('data-book-id');
    const category = actionEl.getAttribute('data-category');
    const query = actionEl.getAttribute('data-query');

    if (actionEl.tagName === 'A') {
      e.preventDefault();
    }

    switch (action) {
      case 'nav-home':
        store.navigateTo('home');
        break;
      case 'nav-explore':
        store.navigateTo('explore');
        break;
      case 'nav-library':
        store.navigateTo('library');
        break;
      case 'nav-profile':
        store.navigateTo('profile');
        break;
      case 'nav-terms':
        store.navigateTo('terms');
        break;
      case 'nav-privacy':
        store.navigateTo('privacy');
        break;
      case 'open-book':
      case 'start-reading':
        if (bookId) {
          const state = store.getState();
          if (state.isSearchOpen) store.closeSearch();
          if (state.isHowItWorksOpen) store.closeHowItWorks();

          triggerBookOpenTransition(bookId, () => {
            store.navigateTo('reader', bookId);
            window.scrollTo({ top: 0, behavior: 'instant' });
          });
        }
        break;
      case 'scroll-to-summary':
        const target = document.getElementById('reading-content-start');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      case 'filter-category':
        if (category) {
          store.setCategory(category);
        }
        break;
      case 'toggle-bookmark':
        if (bookId) {
          store.toggleBookmark(bookId);
        }
        break;
      case 'open-search':
        store.openSearch();
        break;
      case 'close-search':
        store.closeSearch();
        break;
      case 'set-search-query':
        if (query) {
          store.setSearchQuery(query);
          const searchInput = document.getElementById('search-input-field');
          if (searchInput) searchInput.value = query;
        }
        break;
      case 'open-how-it-works':
        store.openHowItWorks();
        break;
      case 'close-how-it-works':
        store.closeHowItWorks();
        break;
      case 'random-book': {
        const randomIndex = Math.floor(Math.random() * ARCHIVE_BOOKS.length);
        const randomBook = ARCHIVE_BOOKS[randomIndex];
        if (randomBook) {
          triggerBookOpenTransition(randomBook.id, () => {
            store.navigateTo('reader', randomBook.id, 0);
            window.scrollTo({ top: 0, behavior: 'instant' });
          });
        }
        break;
      }
      case 'toggle-check': {
        const isPressed = actionEl.getAttribute('aria-pressed') === 'true';
        actionEl.setAttribute('aria-pressed', String(!isPressed));
        actionEl.classList.toggle('is-checked');
        break;
      }
      case 'copy-email': {
        const email = actionEl.getAttribute('data-email') || 'bo2klive@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => {
            actionEl.classList.add('copied');
            actionEl.innerHTML = `<span style="font-weight:700;">✓ Copied!</span>`;
            setTimeout(() => {
              actionEl.classList.remove('copied');
              actionEl.innerHTML = `<span class="copy-icon-state">${FOOTER_ICONS.copy}</span><span class="copy-text">Copy</span>`;
            }, 2500);
          }).catch(() => {
            window.location.href = `mailto:${email}`;
          });
        } else {
          window.location.href = `mailto:${email}`;
        }
        break;
      }
      case 'set-theme': {
        const theme = actionEl.getAttribute('data-theme') || 'paper';
        store.setTheme(theme);
        break;
      }
      case 'set-font-size': {
        const size = actionEl.getAttribute('data-size') || 'standard';
        store.setFontSize(size);
        break;
      }
      case 'edit-reader-name': {
        const current = store.getState().profile?.name || 'Curious Scholar';
        const newName = window.prompt('Enter your preferred reader moniker / name:', current);
        if (newName !== null && newName.trim()) {
          store.setReaderName(newName);
        }
        break;
      }
      case 'adjust-goal': {
        const delta = parseInt(actionEl.getAttribute('data-delta') || '0', 10);
        store.adjustReadingGoal(delta);
        break;
      }
      case 'export-shelf': {
        store.exportShelfData();
        break;
      }
      case 'clear-shelf-data': {
        if (window.confirm('Clear all volumes from your saved reading shelf? Your bookmarks will be emptied on this browser.')) {
          store.clearSavedBooks();
        }
        break;
      }
      case 'scroll-top': {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      }
    }
  });

  // Search input live filtering
  document.addEventListener('input', (e) => {
    if (e.target.id === 'search-input-field' || e.target.id === 'explore-search-input') {
      store.setSearchQuery(e.target.value);
    }
  });

  // Footer Newsletter Form Submission
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'footer-newsletter-form') {
      e.preventDefault();
      const emailInput = document.getElementById('footer-email-input');
      const feedback = document.getElementById('footer-newsletter-feedback');
      const submitBtn = document.getElementById('footer-newsletter-btn');
      if (emailInput && feedback) {
        const email = emailInput.value.trim();
        if (email) {
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
          }
          feedback.style.display = 'block';
          feedback.style.color = '#2E7D32';
          feedback.innerHTML = `✓ Subscribed <em>${escapeHtml(email)}</em> to The Sunday Synthesis!`;
          emailInput.value = '';
          setTimeout(() => {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.style.opacity = '1';
            }
          }, 3500);
        }
      }
    }
  });

  // Keyboard Shortcuts (Escape to close modals)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const state = store.getState();
      if (state.isSearchOpen) store.closeSearch();
      if (state.isHowItWorksOpen) store.closeHowItWorks();
    }
    // Command/Ctrl + K to open search
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      store.openSearch();
    }
    // Enter or Space on focused book card
    if (e.key === 'Enter' || e.key === ' ') {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.getAttribute('data-action') === 'open-book') {
        const bId = activeEl.getAttribute('data-book-id');
        if (bId) {
          e.preventDefault();
          triggerBookOpenTransition(bId, () => {
            store.navigateTo('reader', bId);
            window.scrollTo({ top: 0, behavior: 'instant' });
          });
        }
      }
    }
  });
}
