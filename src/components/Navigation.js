/**
 * BO2K — Navigation Components (Top Masthead & Mobile Bottom Dock)
 */

export const ICONS = {
  explore: `
    <svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path>
      <path d="M6 6h10"></path>
      <path d="M6 10h10"></path>
    </svg>
  `,
  search: `
    <svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="7"></circle>
      <path d="m21 21-4.35-4.35"></path>
    </svg>
  `,
  library: `
    <svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
    </svg>
  `,
  profile: `
    <svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="8" r="4"></circle>
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"></path>
    </svg>
  `,
  arrowRight: `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  `,
  arrowLeft: `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  `,
  close: `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  `,
  bookmark: `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
    </svg>
  `,
  bookmarkFilled: `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
    </svg>
  `
};

export function renderTopNavigation(currentView) {
  return `
    <header class="top-header">
      <div class="header-inner">
        <a href="/" class="brand-wordmark" data-action="nav-home" aria-label="BO2K — Books Without Weight Home">
          <img src="assets/bo2k-mark-ink.png" alt="BO2K" class="brand-logo-img" />
          <span class="brand-tag-micro">EDITORIAL ARCHIVE</span>
        </a>

        <div class="header-actions">
          <ul class="desktop-nav-links">
            <li>
              <a href="/" class="desktop-nav-link ${currentView === 'home' ? 'active' : ''}" data-action="nav-home">
                Index
              </a>
            </li>
            <li>
              <a href="/explore" class="desktop-nav-link ${currentView === 'explore' ? 'active' : ''}" data-action="nav-explore">
                Explore
              </a>
            </li>
            <li>
              <button class="desktop-nav-link ${currentView === 'library' ? 'active' : ''}" data-action="nav-library">
                Library
              </button>
            </li>
            <li>
              <button class="desktop-nav-link ${currentView === 'profile' ? 'active' : ''}" data-action="nav-profile">
                Profile
              </button>
            </li>
            <li>
              <button class="desktop-nav-link" data-action="open-how-it-works">
                Philosophy
              </button>
            </li>
          </ul>

          <button class="header-search-btn" data-action="open-search" aria-label="Search Books and Archives">
            ${ICONS.search}
            <span class="search-hint">Search archive</span>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function renderBottomNavigation(currentView) {
  // Mobile dock with Explore, Search, Library, Profile
  return `
    <nav class="mobile-bottom-nav" aria-label="Mobile Primary Navigation">
      <a href="/explore" class="bottom-nav-item ${currentView === 'explore' || currentView === 'home' ? 'active' : ''}" data-action="nav-explore">
        ${ICONS.explore}
        <span class="bottom-nav-label">Explore</span>
      </a>

      <button class="bottom-nav-item" data-action="open-search">
        ${ICONS.search}
        <span class="bottom-nav-label">Search</span>
      </button>

      <button class="bottom-nav-item ${currentView === 'library' ? 'active' : ''}" data-action="nav-library">
        ${ICONS.library}
        <span class="bottom-nav-label">Library</span>
      </button>

      <button class="bottom-nav-item ${currentView === 'profile' ? 'active' : ''}" data-action="nav-profile">
        ${ICONS.profile}
        <span class="bottom-nav-label">Profile</span>
      </button>
    </nav>
  `;
}
