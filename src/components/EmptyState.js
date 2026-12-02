/**
 * BO2K — Architectural Empty State Component
 */

import { ICONS } from './Navigation.js';

export function renderEmptyState({
  title = 'Your library is waiting.',
  subtext = 'Books you save will appear here.',
  actionLabel = 'Explore Archive',
  action = 'nav-explore'
} = {}) {
  return `
    <div class="empty-state-box">
      <div class="empty-state-mark">
        ${ICONS.library}
      </div>
      <h3 class="empty-state-title">${title}</h3>
      <p class="empty-state-subtext">${subtext}</p>
      <button class="btn-secondary" data-action="${action}">
        ${actionLabel}
      </button>
    </div>
  `;
}
