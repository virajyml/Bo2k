/**
 * BO2K — BookCover Component
 * Renders a tactile physical book cover supporting real cover images and editorial stylings.
 */

export function renderBookCover(book, variant = 'standard') {
  if (!book) return '';

  const cover = book.cover || {
    bg: '#F5F1E8',
    text: '#11110F',
    monogram: 'AH'
  };

  const title = book.title || book.titlePlaceholder || 'Book';
  const author = book.author || book.authorPlaceholder || 'Author';

  if (book.coverImage) {
    if (variant === 'thumb') {
      return `
        <div class="book-cover-image-thumb-wrapper" aria-hidden="true">
          <img src="${book.coverImage}" alt="${escapeHtml(title)}" class="book-cover-image-thumb" loading="lazy" />
        </div>
      `;
    }

    return `
      <div class="book-cover-image-frame" role="img" aria-label="Cover of ${escapeHtml(title)} by ${escapeHtml(author)}">
        <div class="book-cover-image-lighting"></div>
        <img src="${book.coverImage}" alt="${escapeHtml(title)}" class="book-cover-image-actual" />
      </div>
    `;
  }

  // Fallback programmatic cover if no image URL
  if (variant === 'thumb') {
    return `
      <div class="book-cover thumb" style="--cover-bg: ${cover.bg}; --cover-text: ${cover.text};" aria-hidden="true">
        <div class="cover-monogram">${cover.monogram || 'VOL'}</div>
        <div class="thumb-title-brief">${escapeHtml(title)}</div>
      </div>
    `;
  }

  return `
    <div class="book-cover" style="--cover-bg: ${cover.bg}; --cover-text: ${cover.text};" role="img" aria-label="Volume cover">
      <div class="cover-header">
        <span class="cover-monogram">${cover.monogram || 'BO2K'}</span>
        <span class="cover-cat-pill">${escapeHtml(book.category || 'General')}</span>
      </div>

      <div class="cover-body">
        <h4 class="cover-title-placeholder">${escapeHtml(title)}</h4>
        <div class="cover-subtitle-placeholder">${escapeHtml(book.subtitlePlaceholder || book.tagline || '')}</div>
      </div>

      <div class="cover-footer">
        <span class="cover-author-placeholder">${escapeHtml(author)}</span>
        <span class="cover-bo2k-mark">BO2K</span>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
