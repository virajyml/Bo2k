/**
 * BO2K — Animated Marquee Hero Component
 * 
 * Adapted from the 21st.dev AnimatedMarqueeHero specification:
 * - Centered editorial layout with tagline pill, tracking-tighter title, and action CTA
 * - Preserves BO2K's warm paper & ink aesthetic
 * - Continuous infinite marquee of real book covers with organic tilts
 * - Mobile-first smooth 60fps hardware-accelerated scrolling
 */

import { ICONS } from './Navigation.js';
import { escapeHtml } from './BookCard.js';

export function renderMarqueeHero(books) {
  // Select landmark volumes across genres for the marquee
  const preferredIds = [
    'good-to-great',
    'atomic-habits',
    'start-with-why',
    '1984',
    'essentialism',
    'the-psychology-of-money',
    'the-courage-to-be-disliked',
    'crime-and-punishment',
    'shoe-dog',
    'the-48-laws-of-power',
    'the-picture-of-dorian-gray',
    'sapiens',
    'the-great-gatsby',
    'meditations',
    'rich-dad-poor-dad',
    'mans-search-for-meaning',
    'the-almanack-of-naval-ravikant',
    'pride-and-prejudice',
    'frankenstein',
    'the-count-of-monte-cristo',
    'the-metamorphosis'
  ];

  let marqueeBooks = preferredIds
    .map(id => books.find(b => b.id === id))
    .filter(Boolean);

  if (marqueeBooks.length < 6) {
    marqueeBooks = books.slice(0, 10);
  }

  // Duplicate for a seamless infinite loop
  const duplicatedBooks = [...marqueeBooks, ...marqueeBooks];

  // Alternating organic tilt angles from 21st.dev template
  const tilts = [-2.5, 3.5, -2, 4, -3, 2.5, -1.5, 3, -3.5, 2];

  return `
    <section class="hero-marquee-section" aria-label="Welcome to BO2K">
      <!-- Continuous Moving Announcement Ticker on Top Side of Hero -->
      <aside class="hero-top-ticker" aria-label="Newly Added Books Announcement">
        <div class="hero-top-ticker-track">
          <!-- Sequence 1 -->
          <div class="hero-ticker-segment">
            <span class="hero-ticker-pill">✦ ADDED NEW BOOKS!</span>
            <span class="hero-ticker-label">5 Landmark Volumes in Business Ideas & Self-Help:</span>
            <a href="/book/good-to-great" class="hero-ticker-link" data-action="open-book" data-book-id="good-to-great">Good to Great</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/start-with-why" class="hero-ticker-link" data-action="open-book" data-book-id="start-with-why">Start with Why</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/essentialism" class="hero-ticker-link" data-action="open-book" data-book-id="essentialism">Essentialism</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/the-courage-to-be-disliked" class="hero-ticker-link" data-action="open-book" data-book-id="the-courage-to-be-disliked">The Courage to Be Disliked</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/shoe-dog" class="hero-ticker-link" data-action="open-book" data-book-id="shoe-dog">Shoe Dog</a>
            <span class="hero-ticker-spark">⚡</span>
            <span class="hero-ticker-note">Free Chapter-by-Chapter Master Insights</span>
            <a href="/explore" class="hero-ticker-cta" data-action="nav-explore">Explore Archive →</a>
          </div>
          <!-- Sequence 2 (Duplicated for seamless 60fps infinite marquee loop) -->
          <div class="hero-ticker-segment" aria-hidden="true">
            <span class="hero-ticker-pill">✦ ADDED NEW BOOKS!</span>
            <span class="hero-ticker-label">5 Landmark Volumes in Business Ideas & Self-Help:</span>
            <a href="/book/good-to-great" class="hero-ticker-link" data-action="open-book" data-book-id="good-to-great">Good to Great</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/start-with-why" class="hero-ticker-link" data-action="open-book" data-book-id="start-with-why">Start with Why</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/essentialism" class="hero-ticker-link" data-action="open-book" data-book-id="essentialism">Essentialism</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/the-courage-to-be-disliked" class="hero-ticker-link" data-action="open-book" data-book-id="the-courage-to-be-disliked">The Courage to Be Disliked</a>
            <span class="hero-ticker-dot">·</span>
            <a href="/book/shoe-dog" class="hero-ticker-link" data-action="open-book" data-book-id="shoe-dog">Shoe Dog</a>
            <span class="hero-ticker-spark">⚡</span>
            <span class="hero-ticker-note">Free Chapter-by-Chapter Master Insights</span>
            <a href="/explore" class="hero-ticker-cta" data-action="nav-explore">Explore Archive →</a>
          </div>
        </div>
      </aside>

      <!-- Centered Hero Text Content -->
      <div class="hero-marquee-content">
        <!-- Interactive Pill Badge -->
        <a href="/explore" class="hero-marquee-badge" data-action="nav-explore" title="Browse newly added books">
          <span class="hero-badge-dot pulse" aria-hidden="true"></span>
          <span class="hero-badge-text"><strong>Added New Books!</strong> Business Ideas & Self-Help</span>
          <span class="hero-badge-arrow">→</span>
        </a>

        <!-- Main Title -->
        <h1 class="hero-marquee-title">
          Great books.<br>
          Without the weight.
        </h1>

        <!-- Description -->
        <p class="hero-marquee-desc">
          BO2K helps you deeply understand landmark books through concise, chapter-by-chapter insights, core mental models, and actionable frameworks.
        </p>

        <!-- Call to Action Buttons -->
        <div class="hero-marquee-actions">
          <button class="btn-marquee-cta" data-action="nav-explore">
            <span>Explore Library (${books.length} Books)</span>
            ${ICONS.arrowRight}
          </button>
          <button class="btn-marquee-secondary" data-action="open-how-it-works">
            <span>How BO2K works</span>
          </button>
        </div>
      </div>

      <!-- Animated Book Covers Marquee (Mobile-Smooth & Infinite) -->
      <div class="hero-marquee-wrapper" aria-hidden="true">
        <div class="hero-marquee-track">
          ${duplicatedBooks.map((book, idx) => {
            const rot = tilts[idx % tilts.length];
            return `
              <a 
                href="/book/${book.id}"
                class="hero-marquee-item" 
                style="--card-tilt: ${rot}deg;"
                data-action="open-book"
                data-book-id="${book.id}"
                aria-label="Open ${escapeHtml(book.title)}"
              >
                <img 
                  src="${book.coverImage}" 
                  alt="${escapeHtml(book.title)} cover"
                  class="hero-marquee-img"
                  width="160"
                  height="240"
                  loading="eager"
                  decoding="async"
                  ${idx < 6 ? 'fetchpriority="high"' : ''}
                />
              </a>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}
