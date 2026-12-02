/**
 * BO2K — Universal Editorial Book Reader Component
 * Renders in-depth, rich, multi-chapter reading experiences for landmark library books.
 * Fully supports all 14 architectural layers of book.content as well as legacy summary schemas.
 */

import { renderBookCover } from './BookCover.js';
import { ICONS } from './Navigation.js';
import { escapeHtml } from './BookCard.js';

export function renderEditorialReader(book, isSaved = false) {
  if (!book) return '';
  const c = book.content || {};
  const s = book.summary || {};
  const themeClass = `theme-${book.id}`;

  const oneSentence = c.oneSentence || s.oneSentence || '';
  const whyItMatters = c.whyItMatters || '';
  const whatYoullLearn = c.whatYoullLearn || [];
  const visualFramework = c.visualFramework || null;
  const in60Seconds = c.in60Seconds || [];
  const goldenRules = c.goldenRules || [];
  const mainSummary = c.mainSummary || [];
  const theInterestingPart = c.theInterestingPart || null;
  const thePlotTwist = c.thePlotTwist || null;
  const wildStory = c.wildStory || null;
  const rookieVsMaster = c.rookieVsMaster || null;
  const realLifeExamples = c.realLifeExamples || [];
  const howToUseThis = c.howToUseThis || [];
  const actionChecklist = c.actionChecklist || null;
  const quickRecap = c.quickRecap || [];
  const onlyHave2Minutes = c.onlyHave2Minutes || [];
  const whatToRemember = (c.whatToRemember && c.whatToRemember.length > 0) ? c.whatToRemember : (s.corePrinciples || []);
  const theBigIdea = c.theBigIdea || null;
  const finalMessage = s.finalBookMessage || null;

  return `
    <!-- Top Sticky Reading Progress Bar -->
    <div class="editorial-progress-bar-wrap" aria-hidden="true">
      <div id="editorial-reading-progress" class="editorial-progress-bar-fill"></div>
    </div>

    <div class="editorial-reading-page ${themeClass}">
      <!-- Minimal Editorial Top Bar -->
      <div class="view-container" style="padding-top: 1.25rem; padding-bottom: 0;">
        <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 1rem; border-bottom: 1px solid var(--reader-border, #E4DDCF);">
          <button class="btn-ghost" data-action="nav-explore">
            ${ICONS.arrowLeft}
            <span>Back to Library</span>
          </button>

          <button class="btn-bookmark ${isSaved ? 'saved' : ''}" data-action="toggle-bookmark" data-book-id="${book.id}" aria-label="Save ${escapeHtml(book.title)}">
            ${isSaved ? ICONS.bookmarkFilled : ICONS.bookmark}
          </button>
        </div>
      </div>

      <!-- BOOK HERO SECTION -->
      <header class="editorial-hero-wrapper">
        <div class="editorial-hero-cover-col">
          ${renderBookCover(book, 'standard')}
        </div>

        <div class="editorial-hero-details">
          <span class="editorial-hero-meta">${escapeHtml(book.metadata || book.category)}</span>
          <h1 class="editorial-hero-title">${escapeHtml(book.title)}</h1>
          <div class="editorial-hero-author">By ${escapeHtml(book.author)}</div>
          ${book.tagline ? `<p class="editorial-hero-tagline">${escapeHtml(book.tagline)}</p>` : ''}
          <p class="editorial-hero-desc">${escapeHtml(book.shortDescription || '')}</p>

          <div class="editorial-hero-actions">
            <button class="btn-primary" data-action="scroll-to-summary" style="background-color: var(--reader-accent, #11110F); color: #FFFFFF;">
              Start Reading
              ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </header>

      <!-- READING CONTAINER (390 × 844 Mobile Priority) -->
      <main id="reading-content-start" class="editorial-reading-container" role="article">

        <!-- 1. OPENING HOOK (If available) -->
        ${c.hook && c.hook.length > 0 ? `
          <section class="editorial-hook-box">
            <span class="editorial-hook-badge">THE DILEMMA</span>
            <div class="editorial-hook-body">
              ${c.hook.map(p => `<p class="editorial-lead-text">${escapeHtml(p)}</p>`).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 2. THE WHOLE BOOK IN ONE SENTENCE -->
        ${oneSentence ? `
          <section class="editorial-sentence-box">
            <span class="editorial-sentence-label">THE WHOLE BOOK IN ONE SENTENCE</span>
            <blockquote class="editorial-sentence-quote">
              “${escapeHtml(oneSentence)}”
            </blockquote>
          </section>
        ` : ''}

        <!-- 3. WHY THIS BOOK MATTERS TODAY -->
        ${whyItMatters ? `
          <section class="editorial-why-matters-box">
            <div class="editorial-callout-header">
              <span class="editorial-callout-badge">WHY IT MATTERS TODAY</span>
            </div>
            ${Array.isArray(whyItMatters) ? 
              whyItMatters.map(p => `<p class="editorial-body-text">${escapeHtml(p)}</p>`).join('') :
              `<p class="editorial-body-text">${escapeHtml(whyItMatters)}</p>`
            }
          </section>
        ` : ''}

        <!-- 4. WHAT YOU'LL LEARN -->
        ${whatYoullLearn && whatYoullLearn.length > 0 ? `
          <section class="editorial-learn-section">
            <span class="editorial-section-eyebrow">KEY TAKEAWAYS AT A GLANCE</span>
            <h3 class="editorial-subheading">What You Will Master</h3>
            <div class="editorial-learn-grid">
              ${whatYoullLearn.map(item => `
                <div class="editorial-learn-card">
                  <span class="editorial-learn-num">${escapeHtml(item.num || '')}</span>
                  <span class="editorial-learn-title">${escapeHtml(item.title || '')}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 4b. THE VISUAL BLUEPRINT FRAMEWORK -->
        ${visualFramework ? `
          <section class="editorial-visual-framework-box">
            <span class="editorial-framework-badge">⚡ ${escapeHtml(visualFramework.badge || 'THE OPERATIONAL BLUEPRINT')}</span>
            <h3 class="editorial-framework-title">${escapeHtml(visualFramework.title || '')}</h3>
            ${visualFramework.description ? `<p class="editorial-framework-desc">${escapeHtml(visualFramework.description)}</p>` : ''}
            <div class="editorial-framework-grid">
              ${(visualFramework.steps || []).map((step, idx) => `
                <div class="editorial-framework-card" ${step.accent ? `style="--step-accent: ${escapeHtml(step.accent)};"` : ''}>
                  <div class="framework-step-header">
                    <span class="framework-step-num">STAGE 0${idx + 1}</span>
                    ${step.tag ? `<span class="framework-step-tag">${escapeHtml(step.tag)}</span>` : ''}
                  </div>
                  <h4 class="framework-step-title">${escapeHtml(step.title || '')}</h4>
                  <p class="framework-step-desc">${escapeHtml(step.description || '')}</p>
                  ${step.takeaway ? `
                    <div class="framework-step-takeaway">
                      <strong>Key Rule:</strong> ${escapeHtml(step.takeaway)}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 5. IN 60 SECONDS (EXECUTIVE SUMMARY) -->
        ${in60Seconds && in60Seconds.length > 0 ? `
          <section class="editorial-fast-summary-box">
            <div class="editorial-fast-header">
              <span class="editorial-fast-badge">⚡ IN 60 SECONDS</span>
              <span class="editorial-fast-sub">The fast conceptual summary</span>
            </div>
            <ul class="editorial-fast-list">
              ${in60Seconds.map(bullet => `
                <li class="editorial-fast-item">
                  <span class="editorial-fast-dot" aria-hidden="true">•</span>
                  <span>${escapeHtml(bullet)}</span>
                </li>
              `).join('')}
            </ul>
          </section>
        ` : ''}

        <!-- 5b. THE GOLDEN TRUTH RIBBON -->
        ${goldenRules && goldenRules.length > 0 ? `
          <section class="editorial-golden-ribbon">
            <span class="golden-ribbon-badge">⚡ UNBREAKABLE LAWS OF NATURE</span>
            <div class="golden-ribbon-list">
              ${goldenRules.map(rule => `
                <div class="golden-rule-item">
                  <span class="golden-rule-spark">✦</span>
                  <p class="golden-rule-text">${escapeHtml(rule)}</p>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 6. DEEP CHAPTER & CONCEPT BREAKDOWNS -->
        ${mainSummary && mainSummary.length > 0 ? `
          <div class="editorial-chapters-wrapper">
            <div class="editorial-chapters-intro">
              <span class="editorial-section-eyebrow">DEEP CHAPTER ANALYSES</span>
              <h2 class="editorial-section-title">Core Principles & Concept Breakdowns</h2>
            </div>

            ${mainSummary.map((ch, idx) => `
              <section class="editorial-section">
                <span class="editorial-section-eyebrow">CHAPTER ${String(idx + 1).padStart(2, '0')}</span>
                <h3 class="editorial-section-title">${escapeHtml(ch.title || '')}</h3>

                ${Array.isArray(ch.paragraphs) ? 
                  ch.paragraphs.map(p => `<p class="editorial-body-text">${escapeHtml(p)}</p>`).join('') :
                  (ch.paragraphs ? `<p class="editorial-body-text">${escapeHtml(ch.paragraphs)}</p>` : '')
                }

                ${ch.bullets && ch.bullets.length > 0 ? `
                  <ul class="editorial-bullet-list">
                    ${ch.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
                  </ul>
                ` : ''}

                ${ch.interestingPart ? `
                  <div class="editorial-highlight-banner">
                    <strong>Key Insight:</strong> ${escapeHtml(ch.interestingPart)}
                  </div>
                ` : ''}

                ${ch.conceptBreakdown ? `
                  <div class="editorial-concept-card">
                    <div class="editorial-concept-header">
                      <span class="editorial-concept-badge">💡 CONCEPT BREAKDOWN</span>
                      <h4 class="editorial-concept-name">${escapeHtml(ch.conceptBreakdown.title || '')}</h4>
                    </div>

                    <div class="editorial-concept-grid">
                      ${ch.conceptBreakdown.whatIsIt ? `
                        <div class="editorial-concept-item">
                          <span class="editorial-concept-label">WHAT IS IT?</span>
                          <p>${escapeHtml(ch.conceptBreakdown.whatIsIt)}</p>
                        </div>
                      ` : ''}

                      ${ch.conceptBreakdown.whyItMatters ? `
                        <div class="editorial-concept-item">
                          <span class="editorial-concept-label">WHY IT MATTERS</span>
                          <p>${escapeHtml(ch.conceptBreakdown.whyItMatters)}</p>
                        </div>
                      ` : ''}

                      ${ch.conceptBreakdown.simpleExample ? `
                        <div class="editorial-concept-item full-width">
                          <span class="editorial-concept-label">REAL-WORLD ANALOGY / EXAMPLE</span>
                          <p>${escapeHtml(ch.conceptBreakdown.simpleExample)}</p>
                        </div>
                      ` : ''}

                      ${ch.conceptBreakdown.whatToRemember ? `
                        <div class="editorial-concept-item full-width takeaway">
                          <span class="editorial-concept-label">⚡ CORE TAKEAWAY</span>
                          <p><strong>${escapeHtml(ch.conceptBreakdown.whatToRemember)}</strong></p>
                        </div>
                      ` : ''}
                    </div>
                  </div>
                ` : ''}
              </section>
            `).join('')}
          </div>
        ` : ''}

        <!-- 6b. LEGACY SUMMARY CHAPTERS (Fallback if present) -->
        ${(!mainSummary || mainSummary.length === 0) && s.chapters && s.chapters.length > 0 ? `
          <div class="editorial-chapters-wrapper">
            ${s.chapters.map(ch => `
              <section class="editorial-section">
                <span class="editorial-section-eyebrow">${escapeHtml(ch.number || '')} — ${escapeHtml(ch.eyebrow || 'KEY CONCEPT')}</span>
                <h3 class="editorial-section-title">${escapeHtml(ch.title || '')}</h3>

                ${Array.isArray(ch.summary) ? 
                  ch.summary.map(p => `<p class="editorial-body-text">${escapeHtml(p)}</p>`).join('') :
                  `<p class="editorial-body-text">${escapeHtml(ch.summary || '')}</p>`
                }

                ${ch.mentalModel ? `
                  <div class="editorial-concept-card">
                    <div class="editorial-concept-header">
                      <span class="editorial-concept-badge">💡 MENTAL MODEL · ${escapeHtml(ch.mentalModel.name || 'CORE FRAMEWORK')}</span>
                      <h4 class="editorial-concept-name">${escapeHtml(ch.mentalModel.concept || '')}</h4>
                    </div>
                    ${ch.mentalModel.insight ? `
                      <p style="margin-top: 0.5rem; font-size: 0.9375rem;"><strong>Takeaway:</strong> ${escapeHtml(ch.mentalModel.insight)}</p>
                    ` : ''}
                  </div>
                ` : ''}
              </section>
            `).join('')}
          </div>
        ` : ''}

        <!-- 7. THE COUNTER-INTUITIVE TRUTH -->
        ${theInterestingPart ? `
          <section class="editorial-interesting-box">
            <span class="editorial-interesting-badge">🔥 THE CURIOUS TRUTH</span>
            <h3 class="editorial-interesting-title">${escapeHtml(theInterestingPart.title || '')}</h3>
            <p class="editorial-body-text">${escapeHtml(theInterestingPart.text || '')}</p>
          </section>
        ` : ''}

        <!-- 8. THE PLOT TWIST / DEEPER REALITY -->
        ${thePlotTwist ? `
          <section class="editorial-twist-box">
            <span class="editorial-twist-badge">${escapeHtml(thePlotTwist.badge || 'THE DEEPER REALITY')}</span>
            <h3 class="editorial-twist-title">${escapeHtml(thePlotTwist.title || '')}</h3>
            ${Array.isArray(thePlotTwist.explanation) ?
              thePlotTwist.explanation.map(p => `<p class="editorial-body-text">${escapeHtml(p)}</p>`).join('') :
              `<p class="editorial-body-text">${escapeHtml(thePlotTwist.explanation || '')}</p>`
            }
          </section>
        ` : ''}

        <!-- 8b. WILD REAL-WORLD STORY (HUMAN & UNFILTERED) -->
        ${wildStory ? `
          <section class="editorial-wild-story-box">
            <div class="wild-story-top-ribbon">
              <span class="wild-story-badge">🔥 ${escapeHtml(wildStory.badge || 'RAW UNFILTERED CASE STUDY')}</span>
              ${wildStory.protagonist ? `<span class="wild-story-person">${escapeHtml(wildStory.protagonist)}</span>` : ''}
            </div>
            <h3 class="wild-story-title">${escapeHtml(wildStory.title || '')}</h3>
            <div class="wild-story-body">
              ${Array.isArray(wildStory.paragraphs) ?
                wildStory.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('') :
                `<p>${escapeHtml(wildStory.paragraphs || wildStory.body || '')}</p>`
              }
            </div>
            ${wildStory.punchline ? `
              <div class="wild-story-punchline">
                <span class="punchline-label">THE RAW TRUTH:</span>
                <p>“${escapeHtml(wildStory.punchline)}”</p>
              </div>
            ` : ''}
          </section>
        ` : ''}

        <!-- 8c. ROOKIE TRAP VS MASTER MOVE -->
        ${rookieVsMaster && rookieVsMaster.pairs && rookieVsMaster.pairs.length > 0 ? `
          <section class="editorial-rookie-master-section">
            <div style="border-bottom: 2px solid var(--reader-border, #E4DDCF); padding-bottom: 0.75rem;">
              <span class="editorial-section-eyebrow">${escapeHtml(rookieVsMaster.eyebrow || 'TACTICAL REALITY CHECK')}</span>
              <h2 class="editorial-section-title" style="margin-bottom: 0.25rem;">${escapeHtml(rookieVsMaster.title || 'Amateur Mistake vs. Masterclass Move')}</h2>
              ${rookieVsMaster.subtitle ? `<p class="editorial-body-text" style="margin-bottom: 0; font-size: 0.95rem;">${escapeHtml(rookieVsMaster.subtitle)}</p>` : ''}
            </div>
            <div class="editorial-contrast-grid">
              ${rookieVsMaster.pairs.map(pair => `
                <div class="contrast-pair-card">
                  <div class="contrast-box rookie">
                    <span class="contrast-badge-pill rookie">⚠️ ${escapeHtml(pair.rookieBadge || 'THE ROOKIE TRAP')}</span>
                    <h4 class="contrast-title">${escapeHtml(pair.rookieTitle || '')}</h4>
                    <p class="contrast-desc">${escapeHtml(pair.rookieDesc || '')}</p>
                  </div>
                  <div class="contrast-box master">
                    <span class="contrast-badge-pill master">🏆 ${escapeHtml(pair.masterBadge || 'THE MASTER MOVE')}</span>
                    <h4 class="contrast-title">${escapeHtml(pair.masterTitle || '')}</h4>
                    <p class="contrast-desc">${escapeHtml(pair.masterDesc || '')}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 9. REAL-LIFE SCENARIOS & CASE STUDIES -->
        ${realLifeExamples && realLifeExamples.length > 0 ? `
          <section class="editorial-section">
            <span class="editorial-section-eyebrow">REAL-WORLD APPLICATION</span>
            <h2 class="editorial-section-title">Case Studies & Scenarios</h2>

            <div class="editorial-scenarios-grid">
              ${realLifeExamples.map(item => `
                <div class="editorial-scenario-card">
                  <span class="editorial-scenario-context">${escapeHtml(item.context || '')}</span>
                  <div class="editorial-scenario-body">
                    <div class="editorial-scenario-field">
                      <span class="field-label">The Dilemma:</span>
                      <p>${escapeHtml(item.situation || '')}</p>
                    </div>
                    <div class="editorial-scenario-field takeaway">
                      <span class="field-label">The Strategic Lesson:</span>
                      <p>${escapeHtml(item.lesson || '')}</p>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 10. ACTION PROTOCOL: HOW TO USE THIS -->
        ${howToUseThis && howToUseThis.length > 0 ? `
          <section class="editorial-section">
            <span class="editorial-section-eyebrow">PRACTICAL PLAYBOOK</span>
            <h2 class="editorial-section-title">How to Apply This in Your Life</h2>

            <div class="editorial-actions-list">
              ${howToUseThis.map((item, idx) => `
                <div class="editorial-action-card">
                  <span class="editorial-action-number">${String(idx + 1).padStart(2, '0')}</span>
                  <div class="editorial-action-details">
                    <h4 class="editorial-action-name">${escapeHtml(item.action || '')}</h4>
                    <p class="editorial-action-desc">${escapeHtml(item.explanation || '')}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 10b. INTERACTIVE FIELD ACTION CHECKLIST -->
        ${actionChecklist && actionChecklist.items && actionChecklist.items.length > 0 ? `
          <section class="editorial-action-checklist-box">
            <div class="checklist-header">
              <span class="checklist-badge">✅ ${escapeHtml(actionChecklist.badge || 'FIELD TEST PROTOCOL')}</span>
              <h3 class="checklist-title">${escapeHtml(actionChecklist.title || 'Interactive Implementation Checklist')}</h3>
              ${actionChecklist.subtitle ? `<p style="font-size: 0.9rem; color: var(--reader-text-secondary, #33312B); margin: 0.35rem 0 0 0;">${escapeHtml(actionChecklist.subtitle)}</p>` : ''}
            </div>
            <div class="checklist-grid" role="group" aria-label="Field checklist">
              ${actionChecklist.items.map((item, idx) => `
                <button class="interactive-check-pill" type="button" data-action="toggle-check" aria-pressed="false">
                  <span class="check-bubble" aria-hidden="true"></span>
                  <div class="check-content">
                    <strong>${escapeHtml(item.title || item.task || '')}</strong>
                    <p>${escapeHtml(item.detail || item.desc || '')}</p>
                  </div>
                </button>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 11. QUICK RECAP / 2-MINUTE READ -->
        ${(quickRecap.length > 0 || onlyHave2Minutes.length > 0) ? `
          <section class="editorial-recap-box">
            <span class="editorial-recap-badge">⚡ 2-MINUTE CONDENSED RECAP</span>
            <ul class="editorial-recap-bullets">
              ${(onlyHave2Minutes.length > 0 ? onlyHave2Minutes : quickRecap).map(point => `
                <li class="editorial-recap-item">
                  <span class="recap-bullet-icon">✓</span>
                  <span>${escapeHtml(point)}</span>
                </li>
              `).join('')}
            </ul>
          </section>
        ` : ''}

        <!-- 12. ESSENTIAL PILLARS / WHAT TO REMEMBER -->
        ${whatToRemember && whatToRemember.length > 0 ? `
          <section class="editorial-section" style="border-bottom: none;">
            <span class="editorial-section-eyebrow">FOUNDATIONAL TRUTHS</span>
            <h2 class="editorial-section-title">What to Never Forget</h2>

            <div class="editorial-principles-grid">
              ${whatToRemember.map((p, idx) => `
                <div class="editorial-principle-card">
                  <span class="editorial-principle-num">PILLAR ${String(idx + 1).padStart(2, '0')}</span>
                  <h4 class="editorial-principle-title">${escapeHtml(p.point || p.title || '')}</h4>
                  <p class="editorial-principle-desc">${escapeHtml(p.explanation || p.desc || p.description || '')}</p>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- 13. THE BIG IDEA & AUTHOR SIGNOFF -->
        ${theBigIdea || finalMessage ? `
          <section class="editorial-final-message">
            <span class="editorial-final-eyebrow">THE BIG IDEA</span>
            ${theBigIdea ? 
              (Array.isArray(theBigIdea) ? theBigIdea.map(p => `<p class="editorial-final-text">${escapeHtml(p)}</p>`).join('') : `<p class="editorial-final-text">${escapeHtml(theBigIdea)}</p>`) :
              `<h3 class="editorial-final-title">“${escapeHtml(finalMessage.largeText || '')}”</h3>
               <p class="editorial-final-sub">${escapeHtml(finalMessage.subText || '')}</p>`
            }
            <div class="editorial-final-signoff">
              <span>— ${escapeHtml(book.author)}</span>
            </div>
          </section>
        ` : ''}

      </main>
    </div>
  `;
}
