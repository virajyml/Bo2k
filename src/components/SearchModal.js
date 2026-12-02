/**
 * BO2K — Full-Screen Search Interface Component
 */

import { POPULAR_SEARCH_TOPICS, RECENT_SEARCH_HISTORY, CATEGORIES, searchBooks } from '../data/books.js';
import { ICONS } from './Navigation.js';
import { renderArchiveListItem } from './BookCard.js';

export function renderSearchModal(searchQuery = '', isOpen = false) {
  if (!isOpen) return '';

  const results = searchQuery.trim() ? searchBooks(searchQuery) : [];

  const recentChips = RECENT_SEARCH_HISTORY.map(item => `
    <button class="search-topic-chip" data-action="set-search-query" data-query="${escapeHtml(item)}">
      ${escapeHtml(item)}
    </button>
  `).join('');

  const categoryChips = CATEGORIES.filter(c => c !== 'All').map(cat => `
    <button class="search-topic-chip" data-action="set-search-query" data-query="${escapeHtml(cat)}">
      ${escapeHtml(cat)}
    </button>
  `).join('');

  const suggestedChips = POPULAR_SEARCH_TOPICS.map(topic => `
    <button class="search-topic-chip" data-action="set-search-query" data-query="${escapeHtml(topic)}">
      ${escapeHtml(topic)}
    </button>
  `).join('');

  let resultsSection = '';
  if (searchQuery.trim()) {
    if (results.length > 0) {
      const rows = results.map((book, idx) => renderArchiveListItem(book, idx)).join('');
      resultsSection = `
        <div class="search-section">
          <span class="search-section-label">Archive Matches (${results.length})</span>
          <div class="archive-list">
            ${rows}
          </div>
        </div>
      `;
    } else {
      resultsSection = `
        <div class="empty-state-box" style="margin-top: 1rem;">
          <h4 class="empty-state-title">No matching archive volumes</h4>
          <p class="empty-state-subtext">No entries match "${escapeHtml(searchQuery)}". Try searching by author, concept, or category.</p>
        </div>
      `;
    }
  }

  return `
    <div class="search-modal-backdrop" role="dialog" aria-modal="true" aria-label="Search BO2K Archive">
      <div class="search-modal-container">
        <div class="search-header-row">
          <input 
            type="search" 
            id="search-input-field" 
            class="search-input-field" 
            placeholder="Search books, authors, ideas..." 
            value="${escapeHtml(searchQuery)}"
            autocomplete="off"
            autofocus
          />
          <button class="search-close-btn" data-action="close-search" aria-label="Close search">
            Close
          </button>
        </div>

        ${searchQuery.trim() ? resultsSection : `
          <!-- Recent Searches -->
          <div class="search-section">
            <span class="search-section-label">Recent Searches</span>
            <div class="chip-cluster">
              ${recentChips}
            </div>
          </div>

          <!-- Popular Categories -->
          <div class="search-section">
            <span class="search-section-label">Popular Categories</span>
            <div class="chip-cluster">
              ${categoryChips}
            </div>
          </div>

          <!-- Suggested Topics -->
          <div class="search-section">
            <span class="search-section-label">Suggested Topics & Ideas</span>
            <div class="chip-cluster">
              ${suggestedChips}
            </div>
          </div>
        `}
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
