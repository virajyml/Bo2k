/**
 * BO2K — Beam Wordmark Footer Component (21st.dev Edition)
 *
 * A midnight-navy closing section crossed by a slow diagonal shaft of light,
 * with the brand set as a giant, bottom-cropped wordmark that the light runs through.
 *
 * Top: a copyright label over a hairline, glassy square social buttons, credit lines,
 * and link columns with accent labels over hairlines.
 * Bottom: the wordmark ("BO2K"), fitted to the full width, one span per letter.
 * Every letter paints the same beam and pointer glow as the backdrop, aligned to
 * the section's coordinates, so the light reads as one continuous shaft passing
 * behind the columns and through the letters.
 *
 * Interaction:
 * - Beam drifts autonomously on two slow sines and leans toward the pointer
 * - Pointer carries a soft glow lighting the letters it passes
 * - Letters lift on hover and hop (rubber-band bounce) when clicked
 * - Content rises in with staggered hairlines when first seen
 */

// #region beam math & helpers
export const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

export const hexToRgb = (hex, fallback = "61, 107, 255") => {
  const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec((hex || "").trim());
  if (!m) return fallback;
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const n = parseInt(h, 16);
  return ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255);
};

export const fitSize = (measuredAt100, target, cap) => {
  if (!(measuredAt100 > 0) || !(target > 0)) return 0;
  const size = (100 * target) / measuredAt100;
  return cap > 0 ? Math.min(size, cap) : size;
};

export const beamTarget = (u, lo = 30, hi = 82) =>
  lo + (hi - lo) * clamp(Number.isFinite(u) ? u : 0.5, 0, 1);

export const drift = (t, centre = 58, amp = 9) =>
  centre + amp * (0.7 * Math.sin(t * 0.21) + 0.3 * Math.sin(t * 0.077 + 1.3));

export const approach = (from, to, k, dt) =>
  to + (from - to) * Math.pow(1 - clamp(k, 0, 1), clamp(dt, 0, 0.1) * 60);

export const baselineAt = (ascent, descent) => {
  if (!(ascent > 0) || !(descent >= 0)) return 0.8;
  return clamp(((100 - ascent - descent) / 2 + ascent) / 100, 0.5, 1.2);
};

export const wordHeight = (fontSize, baseline, cut) =>
  Math.max(0, fontSize * (baseline + clamp(Number.isFinite(cut) ? cut : 0, -0.4, 0.4)));

export const measureBaseline = (family, weight, text) => {
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return 0.8;
    ctx.font = weight + " 100px " + family;
    const m = ctx.measureText(text);
    return baselineAt(m.fontBoundingBoxAscent, m.fontBoundingBoxDescent);
  } catch {
    return 0.8;
  }
};
// #endregion

export const FOOTER_ICONS = {
  instagram: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.1" cy="6.9" r=".6" fill="currentColor" stroke="none" />
    </svg>
  `,
  mail: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  `,
  arrow: `
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 9.5l7-7M4 2.5h5.5V8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `
};

/**
 * Renders the HTML markup for Beam Wordmark Footer
 */
export function renderAnimatedWaveFooter() {
  const word = "BO2K";
  const letters = Array.from(word);

  return `
    <footer
      id="bwf-root"
      class="bwf"
      data-in="true"
    >
      <div class="bwf-rule" aria-hidden="true"></div>
      
      <!-- Ambient light backdrop with warm golden light shaft & pointer glow -->
      <div class="bwf-sky" aria-hidden="true">
        <div class="bwf-wash"></div>
        <div class="bwf-bands"></div>
        <div id="bwf-beam" class="bwf-beam"></div>
        <div id="bwf-glow" class="bwf-glow"></div>
      </div>

      <!-- Top Columns Layout -->
      <div class="bwf-inner">
        
        <!-- Column 1: Brand, Socials & Credits -->
        <div class="bwf-col">
          <p class="bwf-label" style="--bwf-d: 20ms">
            © 2026 BO2K Archive
          </p>

          <ul class="bwf-socials">
            <li class="bwf-fade" style="--bwf-d: 40ms">
              <a
                class="bwf-soc"
                href="https://www.instagram.com/viraj.yml"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram: @viraj.yml"
              >
                ${FOOTER_ICONS.instagram}
                <span class="bwf-tip" aria-hidden="true">@viraj.yml</span>
              </a>
            </li>

            <li class="bwf-fade" style="--bwf-d: 60ms">
              <a
                class="bwf-soc"
                href="mailto:bo2klive@gmail.com"
                aria-label="Email"
                title="Email: bo2klive@gmail.com"
              >
                ${FOOTER_ICONS.mail}
                <span class="bwf-tip" aria-hidden="true">bo2klive@gmail.com</span>
              </a>
            </li>
          </ul>

          <div class="bwf-credits">
            <p class="bwf-fade" style="--bwf-d: 100ms">
              We help to make your <b>day productive..</b>
            </p>
            <p class="bwf-fade" style="--bwf-d: 120ms">
              Curated <b>47 Landmark Volumes</b> without the weight.
            </p>
            <div class="bwf-fade" style="--bwf-d: 130ms; margin-top: 0.85rem; font-size: 0.78rem; display: flex; gap: 0.75rem; flex-wrap: wrap; color: var(--text-muted);">
              <a href="/terms" data-action="nav-terms" class="bwf-legal-quick-link" style="color: inherit; text-decoration: underline; text-underline-offset: 3px;">Terms of Service</a>
              <span>·</span>
              <a href="/privacy" data-action="nav-privacy" class="bwf-legal-quick-link" style="color: inherit; text-decoration: underline; text-underline-offset: 3px;">Privacy Policy</a>
            </div>
          </div>
        </div>

        <!-- Column 2: Curated Library -->
        <nav class="bwf-col" aria-label="Curated Library">
          <p class="bwf-label" style="--bwf-d: 140ms">
            Curated Library
          </p>
          <ul class="bwf-links">
            <li class="bwf-fade" style="--bwf-d: 160ms">
              <button class="bwf-link" data-action="filter-category" data-category="Drama & Dark Classics">
                <span class="bwf-link-t">Drama & Dark Classics</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
            <li class="bwf-fade" style="--bwf-d: 180ms">
              <button class="bwf-link" data-action="filter-category" data-category="Money & Ambition">
                <span class="bwf-link-t">Money & Ambition</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
            <li class="bwf-fade" style="--bwf-d: 200ms">
              <button class="bwf-link" data-action="filter-category" data-category="Self Growth & Psychology">
                <span class="bwf-link-t">Psychology & Mindset</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
            <li class="bwf-fade" style="--bwf-d: 220ms">
              <button class="bwf-link" data-action="filter-category" data-category="Must-Have Classics">
                <span class="bwf-link-t">Must-Have Classics</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
          </ul>
        </nav>

        <!-- Column 3: Archive Navigation -->
        <nav class="bwf-col" aria-label="Archive Navigation">
          <p class="bwf-label" style="--bwf-d: 240ms">
            Archive Navigation
          </p>
          <ul class="bwf-links">
            <li class="bwf-fade" style="--bwf-d: 260ms">
              <button class="bwf-link" data-action="nav-explore">
                <span class="bwf-link-t">Explore Library (47 Volumes)</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
            <li class="bwf-fade" style="--bwf-d: 280ms">
              <button class="bwf-link" data-action="nav-library">
                <span class="bwf-link-t">Saved Shelf</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
            <li class="bwf-fade" style="--bwf-d: 300ms">
              <button class="bwf-link" data-action="open-how-it-works">
                <span class="bwf-link-t">Editorial Philosophy</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
            <li class="bwf-fade" style="--bwf-d: 320ms">
              <button class="bwf-link" data-action="open-search">
                <span class="bwf-link-t">Search Masterworks</span>
                ${FOOTER_ICONS.arrow}
              </button>
            </li>
            <li class="bwf-fade" style="--bwf-d: 340ms">
              <a href="/terms" class="bwf-link" data-action="nav-terms">
                <span class="bwf-link-t">Terms &amp; Conditions</span>
                ${FOOTER_ICONS.arrow}
              </a>
            </li>
            <li class="bwf-fade" style="--bwf-d: 360ms">
              <a href="/privacy" class="bwf-link" data-action="nav-privacy">
                <span class="bwf-link-t">Privacy Policy</span>
                ${FOOTER_ICONS.arrow}
              </a>
            </li>
          </ul>
        </nav>

        <!-- Creator Wooden Signboard Plaque -->
        <div class="bwf-creator-sign-row">
          <div class="bwf-creator-sign" role="region" aria-label="A Note from Viraj Sharma">
            <picture>
              <source srcset="/assets/wooden-signboard.webp" type="image/webp" />
              <img 
                src="/assets/wooden-signboard.png" 
                alt="Wooden signboard: A note from Viraj Sharma" 
                class="bwf-creator-sign-bg"
                width="433"
                height="192"
                loading="lazy"
              />
            </picture>
            <div class="bwf-creator-sign-content">
              <p class="bwf-creator-sign-text">
                Hi, I’m <strong>Viraj Sharma</strong>. I built BO2K to summarize landmark books into 20–30 min insights.
              </p>
              <p class="bwf-creator-sign-sub">
                Want a book added? <a href="https://www.instagram.com/viraj.yml" target="_blank" rel="noreferrer" class="bwf-sign-link">DM me on Instagram</a> and I’ll add it!
              </p>
            </div>
          </div>
        </div>

      </div>

      <!-- Bottom Giant Wordmark Section -->
      <div id="bwf-word-wrapper" class="bwf-word" style="height: calc((0.8 + 0.14) * 26cqw)">
        <p class="sr-only">${word}</p>
        <div class="bwf-word-box">
          <div id="bwf-word-inner" class="bwf-word-in" aria-hidden="true">
            ${letters
              .map(
                (ch, i) => `
              <span class="bwf-lw" style="--bwf-d: ${260 + i * 75}ms">
                <span class="bwf-l" data-letter="${ch}">
                  ${ch === " " ? "&nbsp;" : ch}
                </span>
              </span>
            `
              )
              .join("")}
          </div>
        </div>
        <div class="bwf-foot" aria-hidden="true"></div>
      </div>
    </footer>
  `;
}

// Active Animation & Interaction Controller
let _cleanupFooter = null;

export function initBeamWordmarkFooter() {
  if (_cleanupFooter) {
    _cleanupFooter();
    _cleanupFooter = null;
  }

  const root = document.getElementById("bwf-root");
  const wordBox = document.getElementById("bwf-word-wrapper");
  const wordInner = document.getElementById("bwf-word-inner");
  const beamEl = document.getElementById("bwf-beam");
  const glowEl = document.getElementById("bwf-glow");
  if (!root || !wordBox || !wordInner) return;

  const word = "BO2K";
  const wordWeight = 800;
  const cut = 0.14;

  let ro = null;
  let io = null;

  // 1. Font fitting & alignment (Measured and cached - 0 layout thrashing)
  const fit = () => {
    const parent = wordInner.parentElement || wordBox;
    const pad = parseFloat(getComputedStyle(parent).paddingLeft) || 0;
    const target = parent.clientWidth - pad * 2;
    if (target <= 0) return;

    wordInner.style.fontSize = "100px";
    const measured = wordInner.offsetWidth;
    const family = getComputedStyle(wordInner).fontFamily;
    const base = measureBaseline(family, wordWeight, word);
    const next = fitSize(measured, target, target * 0.42);
    wordInner.style.fontSize = next + "px";

    const h = wordHeight(next, base, cut);
    wordBox.style.height = h + "px";
  };

  let scheduleFrame = 0;
  const scheduleFit = () => {
    cancelAnimationFrame(scheduleFrame);
    scheduleFrame = requestAnimationFrame(fit);
  };

  fit();
  ro = new ResizeObserver(scheduleFit);
  ro.observe(root);
  if (document.fonts) {
    document.fonts.ready.then(scheduleFit);
  }

  // 2. Intersection Observer for Reveal
  const initialRect = root.getBoundingClientRect();
  if (initialRect.top < window.innerHeight && initialRect.bottom > 0) {
    root.setAttribute("data-in", "true");
  }

  io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        root.setAttribute("data-in", "true");
      }
    },
    { threshold: 0.05 }
  );
  io.observe(root);

  // 3. Ultra-Smooth Pointer Leaning (Active ONLY on pointer movement, 0% CPU at idle)
  let pointerFrame = 0;
  let isPointerInside = false;

  const onPointerMove = (e) => {
    if (pointerFrame) return; // Throttled to next display refresh
    pointerFrame = requestAnimationFrame(() => {
      pointerFrame = 0;
      if (!isPointerInside) return;
      const r = root.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      const u = r.width ? px / r.width : 0.5;
      const offset = (u - 0.5) * 110; // Smooth hardware-accelerated shift in px

      if (beamEl) {
        beamEl.style.setProperty("--bwf-beam-x", `${offset.toFixed(1)}px`);
      }
      if (glowEl) {
        glowEl.style.setProperty("--bwf-px", `${px.toFixed(1)}px`);
        glowEl.style.setProperty("--bwf-py", `${py.toFixed(1)}px`);
        glowEl.style.setProperty("--bwf-g", "1");
      }
    });
  };

  const onPointerEnter = () => {
    isPointerInside = true;
    if (glowEl) glowEl.style.setProperty("--bwf-g", "1");
  };

  const onPointerLeave = () => {
    isPointerInside = false;
    if (glowEl) glowEl.style.setProperty("--bwf-g", "0");
    if (beamEl) beamEl.style.setProperty("--bwf-beam-x", "0px");
  };

  root.addEventListener("pointermove", onPointerMove, { passive: true });
  root.addEventListener("pointerenter", onPointerEnter, { passive: true });
  root.addEventListener("pointerleave", onPointerLeave, { passive: true });

  // 4. Letter Hop Click Handler (Maintained high-energy rubber-band hop)
  const onLetterClick = (e) => {
    const target = e.target.closest(".bwf-l");
    if (!target) return;
    target.classList.remove("is-hop");
    void target.offsetWidth; // trigger reflow
    target.classList.add("is-hop");
  };
  wordInner.addEventListener("click", onLetterClick);

  _cleanupFooter = () => {
    cancelAnimationFrame(scheduleFrame);
    cancelAnimationFrame(pointerFrame);
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    root.removeEventListener("pointermove", onPointerMove);
    root.removeEventListener("pointerenter", onPointerEnter);
    root.removeEventListener("pointerleave", onPointerLeave);
    wordInner.removeEventListener("click", onLetterClick);
  };
}
