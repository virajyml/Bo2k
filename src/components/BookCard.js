/**
 * BO2K — BookCard & Editorial Archive Showcase Components
 */

import { renderBookCover } from './BookCover.js';
import { ICONS } from './Navigation.js';

/**
 * Clean, compact, modern book grid card
 * Structure: Cover -> Book name -> Author
 */
export function renderBookGridCard(book, index = 0) {
  if (!book) return '';

  const title = book.title || 'Book';
  const author = book.author || 'Author';
  const coverImg = book.coverImage || 'https://i.postimg.cc/sgZ9M3rr/image.png';
  const isEager = index < 8;
  const isPriority = index < 4;

  return `
    <a href="/book/${book.id}" class="book-grid-card" data-action="open-book" data-book-id="${book.id}" aria-label="${escapeHtml(title)} by ${escapeHtml(author)}">
      <div class="book-grid-cover-wrap">
        <div class="book-spine-crease" aria-hidden="true"></div>
        <img 
          src="${coverImg}" 
          alt="${escapeHtml(title)} cover" 
          class="book-grid-cover-img" 
          width="200"
          height="300"
          loading="${isEager ? 'eager' : 'lazy'}" 
          decoding="async"
          ${isPriority ? 'fetchpriority="high"' : ''}
        />
        <div class="book-page-edge" aria-hidden="true"></div>
        <div class="book-shelf-sheen" aria-hidden="true"></div>
      </div>
      <div class="book-grid-info">
        <h3 class="book-grid-title">${escapeHtml(title)}</h3>
        <span class="book-grid-author">${escapeHtml(author)}</span>
      </div>
    </a>
  `;
}

export function renderFeaturedBook(book) {
  if (!book) return '';

  const title = book.title || 'Atomic Habits';
  const author = book.author || 'James Clear';
  const cta = book.ctaLabel || 'Read Summary';

  return `
    <article class="featured-magazine-box" data-book-id="${book.id}">
      <div class="featured-cover-wrap">
        ${renderBookCover(book, 'standard')}
      </div>

      <div class="featured-info">
        <div class="featured-badge">
          <span>FEATURED / AVAILABLE BOOK</span>
        </div>

        <div class="featured-cat-meta">
          <span>${escapeHtml(book.category)}</span>
          <span>•</span>
          <span>${escapeHtml(book.metadata || 'Practical Psychology')}</span>
          <span>•</span>
          <span>${escapeHtml(book.estimatedReadingTime || '16 min read')}</span>
        </div>

        <h3 class="featured-title">${escapeHtml(title)}</h3>
        <p class="featured-author">By ${escapeHtml(author)}</p>
        <p class="featured-desc">${escapeHtml(book.shortDescription)}</p>

        <div class="featured-actions">
          <button class="btn-primary" data-action="open-book" data-book-id="${book.id}">
            ${escapeHtml(cta)}
            ${ICONS.arrowRight}
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderArchiveListItem(book, index) {
  const displayIndex = String(index + 1).padStart(2, '0');
  const title = book.title || 'Book';
  const author = book.author || 'Author';

  return `
    <div class="archive-row-item" data-action="open-book" data-book-id="${book.id}" role="button" tabindex="0" aria-label="Open ${escapeHtml(title)}">
      <div class="archive-index-num">${displayIndex}</div>
      ${renderBookCover(book, 'thumb')}

      <div class="archive-main-info">
        <h4 class="archive-row-title">${escapeHtml(title)}</h4>
        <span class="archive-row-subtitle">${escapeHtml(book.tagline || '')}</span>
      </div>

      <div class="archive-author-col">
        ${escapeHtml(author)}
      </div>

      <div class="archive-meta-col">
        <span>${escapeHtml(book.category)}</span>
        <span>${escapeHtml(book.estimatedReadingTime || '')}</span>
      </div>

      <div class="archive-open-arrow">
        ${ICONS.arrowRight}
      </div>
    </div>
  `;
}

export function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
