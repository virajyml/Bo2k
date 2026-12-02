/**
 * BO2K — How BO2K Works Editorial Modal
 */

import { ICONS } from './Navigation.js';

export function renderHowItWorksModal(isOpen = false) {
  if (!isOpen) return '';

  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="How BO2K Works">
      <div class="modal-sheet">
        <div class="modal-header">
          <div>
            <span class="meta-label">PHILOSOPHY & METHODOLOGY</span>
            <h2 style="font-size: 1.75rem; margin-top: 0.25rem;">How BO2K Works</h2>
          </div>
          <button class="btn-ghost" data-action="close-how-it-works" aria-label="Close modal">
            ${ICONS.close}
          </button>
        </div>

        <div class="modal-brand-seal">
          <img src="assets/bo2k-logo-ink.png" alt="BO2K — Books Without Weight" class="modal-brand-logo-img" />
        </div>

        <div style="display: flex; flex-direction: column; gap: 2rem;">
          <p style="font-size: 1rem; line-height: 1.7; color: var(--text-secondary);">
            BO2K is built for readers who reverence profound thinking but refuse to be burdened by the physical or cognitive weight of unfinished books. We deconstruct significant works into rigorous, chapter-by-chapter architectures.
          </p>

          <!-- Principle 1 -->
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <div style="display: flex; align-items: baseline; gap: 0.75rem;">
              <span style="font-family: var(--font-sans); font-size: 0.75rem; font-weight: 700; color: var(--accent-leather);">01</span>
              <h3 style="font-size: 1.25rem;">The Architecture of Distillation</h3>
            </div>
            <p style="font-size: 0.875rem; line-height: 1.65; color: var(--text-muted); padding-left: 1.5rem;">
              We discard illustrative filler, repetitive anecdotes, and padding. What remains is pure conceptual structure: foundational logic, underlying mechanisms, and operational truth.
            </p>
          </div>

          <!-- Principle 2 -->
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <div style="display: flex; align-items: baseline; gap: 0.75rem;">
              <span style="font-family: var(--font-sans); font-size: 0.75rem; font-weight: 700; color: var(--accent-leather);">02</span>
              <h3 style="font-size: 1.25rem;">The Four Pillars</h3>
            </div>
            <div style="padding-left: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.875rem; color: var(--text-muted);">
              <div><strong style="color: var(--text-primary); font-family: var(--font-sans); font-size: 0.75rem; letter-spacing: 0.08em;">THE IDEA</strong> — The primary paradigm without excess.</div>
              <div><strong style="color: var(--text-primary); font-family: var(--font-sans); font-size: 0.75rem; letter-spacing: 0.08em;">WHY IT MATTERS</strong> — The historical and existential weight.</div>
              <div><strong style="color: var(--text-primary); font-family: var(--font-sans); font-size: 0.75rem; letter-spacing: 0.08em;">KEY TAKEAWAY</strong> — The operational rule to internalize.</div>
              <div><strong style="color: var(--text-primary); font-family: var(--font-sans); font-size: 0.75rem; letter-spacing: 0.08em;">REMEMBER THIS</strong> — One singular, memorable anchor aphorism.</div>
            </div>
          </div>

          <!-- Principle 3 -->
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <div style="display: flex; align-items: baseline; gap: 0.75rem;">
              <span style="font-family: var(--font-sans); font-size: 0.75rem; font-weight: 700; color: var(--accent-leather);">03</span>
              <h3 style="font-size: 1.25rem;">Quiet, Deliberate Immersion</h3>
            </div>
            <p style="font-size: 0.875rem; line-height: 1.65; color: var(--text-muted); padding-left: 1.5rem;">
              No gamification rings, no loud streaks, no social pressure. A tactile space that honors your attention and treats books with the dignity of an enduring archive.
            </p>
          </div>

          <div style="margin-top: 1rem; border-top: 1px solid var(--border-subtle); padding-top: 1.5rem; display: flex; justify-content: flex-end;">
            <button class="btn-primary" data-action="close-how-it-works">
              Enter The Archive
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}
