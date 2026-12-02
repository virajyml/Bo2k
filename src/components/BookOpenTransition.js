/**
 * BO2K — 3D Book Opening Transition Component
 * 
 * Creates an authentic, tactile 3D experience of picking up a physical book
 * from a library bookshelf and opening its hardcover and parchment pages.
 */

import { getBookById, ARCHIVE_BOOKS } from '../data/books.js';
import { escapeHtml } from './BookCard.js';

let isTransitioning = false;

/**
 * Triggers the 3D book opening animation sequence
 * @param {string} bookId 
 * @param {Function} onComplete Callback when the book has fully opened
 */
export function triggerBookOpenTransition(bookId, onComplete) {
  if (isTransitioning) return;

  const book = getBookById(bookId);
  if (!book) {
    if (onComplete) onComplete();
    return;
  }

  // Check user preference for reduced motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (onComplete) onComplete();
    return;
  }

  isTransitioning = true;

  // Determine book index in archive for volume numbering
  const bookIndex = ARCHIVE_BOOKS.findIndex(b => b.id === book.id);
  const volNumber = String(bookIndex >= 0 ? bookIndex + 1 : 1).padStart(2, '0');

  // Extract core opening thesis or tagline
  const thesis = book.content?.oneSentence || book.tagline || book.shortDescription || 'Read without the weight.';
  const coverImg = book.coverImage || 'assets/covers/atomic-habits.png';
  const category = book.category || 'Curated Volume';

  // Create or retrieve overlay container
  let overlay = document.getElementById('bo2k-book-open-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'bo2k-book-open-overlay';
    document.body.appendChild(overlay);
  }

  overlay.className = 'book-open-stage-backdrop';
  overlay.innerHTML = `
    <div class="book-open-spotlight" aria-hidden="true"></div>

    <div class="book-open-viewport">
      <!-- 3D Realistic Book Assembly -->
      <div class="book-3d-assembly" id="book-3d-assembly" aria-label="Opening ${escapeHtml(book.title)}">
        
        <!-- Physical Spine Hinge -->
        <div class="book-3d-spine" aria-hidden="true">
          <span class="book-3d-spine-text">BO2K · VOL. ${volNumber}</span>
        </div>

        <!-- Back Cover (Base) -->
        <div class="book-3d-back-cover" aria-hidden="true"></div>

        <!-- Right Page Block (The Static Facing Page) -->
        <div class="book-3d-page-block">
          <div class="book-3d-page-texture"></div>
          <div class="book-3d-page-content">
            <div class="page-meta-header">
              <span class="page-archive-tag">BO2K DIGITAL ARCHIVE</span>
              <span class="page-vol-tag">VOL. ${volNumber}</span>
            </div>

            <div class="page-title-block">
              <span class="page-category-pill">${escapeHtml(category)}</span>
              <h2 class="page-book-title">${escapeHtml(book.title)}</h2>
              <p class="page-book-author">By ${escapeHtml(book.author)}</p>
            </div>

            <div class="page-divider-flourish" aria-hidden="true">
              <span>❦</span>
            </div>

            <div class="page-thesis-box">
              <span class="page-thesis-label">THE OPENING THESIS</span>
              <p class="page-thesis-quote">“${escapeHtml(thesis)}”</p>
            </div>

            <div class="page-entering-hint">
              <span class="entering-indicator-dot"></span>
              <span>Opening Chapter 1: The Dilemma...</span>
            </div>
          </div>
          <div class="page-gutter-shadow" aria-hidden="true"></div>
          <div class="page-deckle-edge" aria-hidden="true"></div>
        </div>

        <!-- Middle Parchment Page (Flutters open as the cover swings) -->
        <div class="book-3d-turning-leaf" aria-hidden="true">
          <div class="turning-leaf-front">
            <div class="leaf-etching"></div>
          </div>
          <div class="turning-leaf-back">
            <div class="leaf-etching"></div>
          </div>
        </div>

        <!-- 3D Hardcover (Swings open on spine hinge) -->
        <div class="book-3d-front-cover">
          <!-- Outside: The Book Cover Image -->
          <div class="cover-face-front">
            <div class="cover-crease-shadow" aria-hidden="true"></div>
            <img src="${coverImg}" alt="${escapeHtml(book.title)} Cover" class="cover-face-img" />
            <div class="cover-sheen-layer" aria-hidden="true"></div>
          </div>

          <!-- Inside: Vintage Archival Endpaper & Bookplate -->
          <div class="cover-face-inside" aria-hidden="true">
            <div class="endpaper-pattern"></div>
            <div class="ex-libris-bookplate">
              <div class="bookplate-border">
                <span class="bookplate-header">EX LIBRIS</span>
                <span class="bookplate-brand">BO2K</span>
                <span class="bookplate-sub">EDITORIAL ARCHIVE</span>
                <span class="bookplate-motto">“Great books. Without the weight.”</span>
              </div>
            </div>
            <div class="inside-crease-shadow"></div>
          </div>
        </div>

      </div>
    </div>

    <!-- Quick Skip Cue -->
    <div class="book-open-skip-cue" aria-hidden="true">
      <span>Tap anywhere to skip</span>
    </div>
  `;

  // Force reflow and start animations
  requestAnimationFrame(() => {
    overlay.classList.add('is-active');
  });

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;

    // Fade out overlay gracefully
    overlay.classList.add('is-dissolving');

    setTimeout(() => {
      if (overlay.parentNode) {
        overlay.classList.remove('is-active', 'is-dissolving');
        overlay.innerHTML = '';
      }
      isTransitioning = false;
      document.removeEventListener('keydown', onKeyDown);
      overlay.removeEventListener('click', onOverlayClick);
    }, 280);

    if (onComplete) {
      onComplete();
    }
  };

  // Keyboard shortcut (Escape or Space to skip immediately)
  const onKeyDown = (e) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      finish();
    }
  };
  document.addEventListener('keydown', onKeyDown);

  // Click anywhere to skip
  const onOverlayClick = () => {
    finish();
  };
  overlay.addEventListener('click', onOverlayClick);

  // Auto-finish after the opening animation completes (950ms)
  setTimeout(() => {
    finish();
  }, 920);
}
