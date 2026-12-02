/**
 * BO2K — Legal & Compliance Views Component
 * Provides comprehensive, robust Terms of Service and Privacy Policy pages
 * protecting the platform with educational fair use, non-affiliation, DMCA, and liability disclaimers.
 */

import { ICONS } from './Navigation.js';

export function renderTermsConditionsView() {
  return `
    <div class="view-container">
      <div class="legal-page-wrapper">
        
        <!-- Minimal Top Breadcrumb / Return Navigation -->
        <nav class="legal-nav-bar" aria-label="Legal Breadcrumb">
          <button class="btn-ghost" data-action="nav-home">
            ${ICONS.arrowLeft}
            <span>Back to Index</span>
          </button>
          <a href="/privacy" class="btn-ghost" data-action="nav-privacy">
            <span>View Privacy Policy</span>
            ${ICONS.arrowRight}
          </a>
        </nav>

        <!-- Main Header -->
        <header class="legal-header">
          <div class="legal-badge-pill">
            <span class="legal-badge-dot" aria-hidden="true"></span>
            <span>LEGAL &amp; COMPLIANCE ARCHIVE</span>
          </div>
          <h1 class="legal-title">Terms &amp; Conditions of Service</h1>
          <p class="legal-meta">Effective Date: November 15, 2026 · Last Updated: November 2026</p>
        </header>

        <!-- Prominent Executive Summary Callout Box -->
        <aside class="legal-summary-callout" role="note" aria-label="Executive Summary">
          <div class="legal-callout-header">
            <strong>Key Summary at a Glance</strong>
          </div>
          <p class="legal-callout-p">
            BO2K is a free, non-commercial digital reading platform and educational archive. We provide original distillations, chapter-by-chapter architectures, reviews, and study commentaries. We are <strong>not affiliated with, endorsed by, or sponsored by</strong> the original book authors or publishers. All summaries are independently created under the <strong>Doctrine of Transformative Fair Use</strong>. BO2K is provided "as is" for educational enrichment, not as professional, legal, or financial advice.
          </p>
        </aside>

        <!-- Document Body -->
        <article class="legal-body-prose">
          
          <!-- Section 1 -->
          <section class="legal-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              Welcome to BO2K (accessible at <code>bo2k.live</code> and associated domains, hereinafter referred to as "BO2K", "the Platform", "we", "us", or "our", founded by Viraj Sharma). By accessing, browsing, reading, bookmarking, or otherwise using this website, you ("User" or "you") agree to be bound by these Terms &amp; Conditions of Service ("Terms") and our Privacy Policy.
            </p>
            <p>
              If you do not agree unconditionally to all provisions set forth in these Terms, your sole and exclusive remedy is to immediately discontinue all use of BO2K.
            </p>
          </section>

          <!-- Section 2: Core Fair Use & IP Protection -->
          <section class="legal-section">
            <h2>2. Educational Nature, Transformative Fair Use &amp; Non-Affiliation Disclaimer</h2>
            <p>
              <strong>2.1 Transformative Commentary &amp; Original Distillation:</strong> BO2K operates as an independent literary critique, educational commentary, and conceptual distillation archive. The syntheses, mental models, key takeaways, chapter-by-chapter architectures, and analytical texts published on BO2K represent original expressive works authored independently for educational, review, and research purposes.
            </p>
            <p>
              <strong>2.2 No Verbatim Reproduction:</strong> BO2K does <em>not</em> copy, reprint, distribute, pirate, or substitute the full original literary manuscripts or audiobooks of any book featured on this site. Any brief quotations or excerpts included are utilized strictly for the purposes of critique, commentary, and scholarly review under the <strong>Doctrine of Fair Use (17 U.S.C. § 107)</strong> and international fair dealing laws.
            </p>
            <p>
              <strong>2.3 Nominative Fair Use of Titles and Trademarks:</strong> All book titles, subtitle references, cover artwork thumbnails (displayed solely for contextual identification and review), character names, author names, and publishing imprints are the exclusive property and trademarks of their respective copyright holders, authors, and publishers. Reference to any specific commercial work, trademark, or personage is made solely for descriptive, nominative identification and educational review.
            </p>
            <p>
              <strong>2.4 Absolute Non-Affiliation:</strong> BO2K is <strong>NOT</strong> affiliated with, sponsored by, endorsed by, authorized by, partnered with, or officially connected with any author, publishing company, literary agency, estate, or distributor of the books summarized on this website. The views expressed on BO2K are solely those of our independent editorial contributors and do not represent the views of the original authors or publishers.
            </p>
            <p>
              <strong>2.5 Purchase Recommendation:</strong> BO2K champions literature and the authorial craft. We strongly encourage all users to purchase, support, and read the complete, unabridged original works from authorized booksellers, publishers, or public lending libraries.
            </p>
          </section>

          <!-- Section 3: DMCA Safe Harbor -->
          <section class="legal-section">
            <h2>3. DMCA Copyright Notice &amp; Takedown Procedure</h2>
            <p>
              BO2K respects the intellectual property rights of all authors, creators, and publishers. We maintain a strict policy of compliance with the <strong>Digital Millennium Copyright Act (17 U.S.C. § 512, "DMCA")</strong> and international intellectual property treaties.
            </p>
            <p>
              If you are a copyright owner or an authorized agent acting on behalf of one, and you believe in good faith that any content or summary hosted on BO2K infringes upon your copyright, please submit a formal DMCA Notification of Claimed Infringement containing the following statutory information:
            </p>
            <ul class="legal-list">
              <li>A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed;</li>
              <li>Identification of the copyrighted work claimed to have been infringed, or, if multiple works are covered, a representative list of such works;</li>
              <li>Identification of the material that is claimed to be infringing or to be the subject of infringing activity and that is to be removed, including the exact URL(s) on BO2K;</li>
              <li>Information reasonably sufficient to permit us to contact you, such as an address, telephone number, and email address;</li>
              <li>A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law; and</li>
              <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
            </ul>
            <p>
              Please transmit all formal copyright notices to our designated agent at:<br>
              <strong>Email:</strong> <a href="mailto:bo2klive@gmail.com" class="legal-link">bo2klive@gmail.com</a> (Subject line: <em>DMCA Copyright Takedown Request</em>)
            </p>
            <p>
              Upon receipt of a compliant notification satisfying the statutory requirements, BO2K will act expeditiously to investigate and, where appropriate, remove or disable access to the contested material.
            </p>
          </section>

          <!-- Section 4: Disclaimer of Warranties -->
          <section class="legal-section">
            <h2>4. No Professional Advice &amp; Disclaimer of Warranties</h2>
            <p>
              <strong>4.1 Informational &amp; Educational Purpose Only:</strong> The content provided on BO2K—including book summaries covering personal finance, investment philosophy, business strategy, psychology, human behavior, health, habit formation, and personal development—is published strictly for general informational, educational, and intellectual enrichment purposes.
            </p>
            <p>
              <strong>4.2 No Financial, Legal, or Medical Advice:</strong> Nothing published on BO2K constitutes, or should be construed as, professional financial advice, investment counsel, legal guidance, tax advice, psychological treatment, or medical diagnosis. Summaries of books (such as <em>The Intelligent Investor</em> or <em>The Psychology of Money</em>) reflect historical editorial ideas and must never be treated as trading or investment instructions. Always consult certified, licensed professionals before making financial, medical, or legal decisions.
            </p>
            <p>
              <strong>4.3 "As-Is" and "As-Available":</strong> BO2K AND ALL ASSOCIATED CONTENT, SUMMARIES, GRAPHICS, AND FUNCTIONALITY ARE PROVIDED STRICTLY ON AN "AS IS" AND "AS AVAILABLE" BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS, IMPLIED, OR STATUTORY. TO THE MAXIMUM EXTENT PERMITTED BY LAW, BO2K DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, ACCURACY, COMPLETENESS, TIMELINESS, NON-INFRINGEMENT, AND FREEDOM FROM COMPUTER VIRUSES OR HARMFUL COMPONENTS.
            </p>
          </section>

          <!-- Section 5: Limitation of Liability -->
          <section class="legal-section">
            <h2>5. Limitation of Liability</h2>
            <p>
              TO THE FULLEST EXTENT PERMITTED UNDER APPLICABLE LAW, IN NO EVENT SHALL BO2K, ITS FOUNDER, OPERATORS, CONTRIBUTORS, DEVELOPERS, PARTNERS, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, PUNITIVE, OR EXEMPLARY DAMAGES WHATSOEVER (INCLUDING, WITHOUT LIMITATION, DAMAGES FOR LOSS OF PROFITS, DATA, USE, GOODWILL, BUSINESS INTERRUPTION, OR FINANCIAL LOSSES), ARISING OUT OF OR IN CONNECTION WITH:
            </p>
            <ul class="legal-list">
              <li>YOUR ACCESS TO, USE OF, OR INABILITY TO ACCESS OR USE BO2K;</li>
              <li>ANY INACCURACIES, ERRORS, OMISSIONS, OR MISSTATEMENTS IN ANY BOOK SUMMARY, CONCEPT BREAKDOWN, OR EDITORIAL ANALYSIS;</li>
              <li>ANY DECISIONS MADE, INVESTMENTS UNDERTAKEN, OR ACTIONS TAKEN BY YOU IN RELIANCE ON IDEAS REVIEWED ON THE PLATFORM; OR</li>
              <li>UNAUTHORIZED ACCESS TO OR ALTERATION OF YOUR TRANSMISSIONS OR LOCAL DATA.</li>
            </ul>
            <p>
              BECAUSE BO2K IS PROVIDED AS A FREE, VOLUNTARY DIGITAL SERVICE, UNDER NO CIRCUMSTANCES SHALL OUR AGGREGATE TOTAL LIABILITY TO YOU EXCEED ZERO UNITED STATES DOLLARS ($0.00 USD) OR THE AMOUNT YOU PAID TO BO2K (IF ANY) IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
            </p>
          </section>

          <!-- Section 6: Indemnification -->
          <section class="legal-section">
            <h2>6. User Indemnification</h2>
            <p>
              You agree to defend, indemnify, and hold harmless BO2K, its founder (Viraj Sharma), contributors, developers, and affiliates from and against any and all claims, liabilities, judgments, awards, damages, losses, costs, expenses, and reasonable attorneys' fees arising out of or resulting from: (a) your violation of these Terms; (b) your misuse of the platform; or (c) your violation of any third-party intellectual property, privacy, or statutory rights.
            </p>
          </section>

          <!-- Section 7: Permitted Use -->
          <section class="legal-section">
            <h2>7. Permitted Personal Use &amp; Prohibited Conduct</h2>
            <p>
              BO2K grants you a personal, non-exclusive, non-transferable, revocable license to view, read, and bookmark summaries on the platform for your own private, personal, non-commercial educational use.
            </p>
            <p>
              You expressly agree not to:
            </p>
            <ul class="legal-list">
              <li>Scrape, crawl, harvest, or extract data or text from BO2K using automated robots, scrapers, AI ingestion spiders, or mass data-mining scripts without explicit written permission;</li>
              <li>Mirror, republish, syndicate, sell, license, or commercially redistribute our original summary architectures or editorial commentaries;</li>
              <li>Engage in denial-of-service (DDoS) attacks, port scanning, or malicious network probing; or</li>
              <li>Attempt to circumvent any security features, technical measures, or access limits.</li>
            </ul>
          </section>

          <!-- Section 8: External Links -->
          <section class="legal-section">
            <h2>8. External Links &amp; Third-Party Services</h2>
            <p>
              BO2K may contain links to third-party websites (including social media channels like Instagram, external book sellers, or research archives). These links are provided solely as conveniences. We do not control, endorse, or assume responsibility for the content, privacy policies, or practices of any third-party websites or services.
            </p>
          </section>

          <!-- Section 9: Governing Law -->
          <section class="legal-section">
            <h2>9. Governing Law, Dispute Resolution &amp; Severability</h2>
            <p>
              <strong>9.1 Governing Law:</strong> These Terms shall be governed by, construed, and enforced in accordance with the substantive laws applicable to internet publications, without regard to conflict of law principles.
            </p>
            <p>
              <strong>9.2 Mandatory Informal Dispute Resolution:</strong> Prior to filing any claim, arbitration, or lawsuit against BO2K, you agree to make a good faith attempt to resolve the dispute informally by contacting <a href="mailto:bo2klive@gmail.com" class="legal-link">bo2klive@gmail.com</a> with a detailed factual description of the issue. Both parties agree to allow thirty (30) days from notice to reach an amicable resolution.
            </p>
            <p>
              <strong>9.3 Severability:</strong> If any provision of these Terms is deemed unlawful, void, or for any reason unenforceable by a court of competent jurisdiction, that specific provision shall be deemed severable and shall not affect the validity and enforceability of any remaining provisions.
            </p>
          </section>

          <!-- Section 10: Inquiries -->
          <section class="legal-section">
            <h2>10. Modifications &amp; Inquiries</h2>
            <p>
              We reserve the right to revise or amend these Terms at any time without prior notice. Any changes will become effective immediately upon posting to this page, with an updated "Last Updated" timestamp. Your continued use of BO2K after amendments constitutes your affirmative acceptance of the revised Terms.
            </p>
            <p>
              For legal questions, copyright inquiries, or rights clearance, contact us at:
            </p>
            <div class="legal-contact-card">
              <p><strong>BO2K Editorial Archive</strong></p>
              <p>Attention: Legal &amp; Editorial Operations</p>
              <p>Email: <a href="mailto:bo2klive@gmail.com" class="legal-link">bo2klive@gmail.com</a></p>
              <p>Website: <a href="https://bo2k.live" class="legal-link">https://bo2k.live</a></p>
            </div>
          </section>

        </article>

        <!-- Bottom Return Actions -->
        <div class="legal-footer-actions">
          <button class="btn-primary" data-action="nav-home">
            <span>Return to Curated Archive</span>
            ${ICONS.arrowRight}
          </button>
        </div>

      </div>
    </div>
  `;
}

export function renderPrivacyPolicyView() {
  return `
    <div class="view-container">
      <div class="legal-page-wrapper">
        
        <!-- Minimal Top Breadcrumb / Return Navigation -->
        <nav class="legal-nav-bar" aria-label="Legal Breadcrumb">
          <button class="btn-ghost" data-action="nav-home">
            ${ICONS.arrowLeft}
            <span>Back to Index</span>
          </button>
          <a href="/terms" class="btn-ghost" data-action="nav-terms">
            <span>View Terms of Service</span>
            ${ICONS.arrowRight}
          </a>
        </nav>

        <!-- Main Header -->
        <header class="legal-header">
          <div class="legal-badge-pill">
            <span class="legal-badge-dot" aria-hidden="true"></span>
            <span>PRIVACY &amp; DATA TRANSPARENCY</span>
          </div>
          <h1 class="legal-title">Privacy Policy</h1>
          <p class="legal-meta">Effective Date: November 15, 2026 · Last Updated: November 2026</p>
        </header>

        <!-- Prominent Executive Summary Callout Box -->
        <aside class="legal-summary-callout" role="note" aria-label="Executive Summary">
          <div class="legal-callout-header">
            <strong>Our Privacy Commitment</strong>
          </div>
          <p class="legal-callout-p">
            BO2K is built as a quiet digital sanctuary. We <strong>do not require user registration</strong>, we <strong>do not sell your personal information</strong>, and we <strong>do not deploy third-party advertising tracking cookies</strong>. Your bookmarks and reading progress stay exclusively on your personal device using local browser storage (<code>localStorage</code>).
          </p>
        </aside>

        <!-- Document Body -->
        <article class="legal-body-prose">
          
          <!-- Section 1 -->
          <section class="legal-section">
            <h2>1. Introduction &amp; Core Philosophy</h2>
            <p>
              At BO2K ("we", "us", or "our", accessible at <code>bo2k.live</code>), we believe reading and learning should be dignified, private, and free from intrusive surveillance. This Privacy Policy describes how information is handled when you visit and interact with our digital reading platform.
            </p>
            <p>
              By accessing BO2K, you acknowledge the privacy practices described herein.
            </p>
          </section>

          <!-- Section 2 -->
          <section class="legal-section">
            <h2>2. No Accounts &amp; Zero Personal Registration</h2>
            <p>
              Unlike traditional subscription platforms, BO2K does <strong>not</strong> require you to create an account, log in with social credentials, provide your legal name, submit your credit card, or give us your phone number to access our curated archive. All book summaries, mental models, and reading views are completely open and accessible without user registration.
            </p>
          </section>

          <!-- Section 3 -->
          <section class="legal-section">
            <h2>3. Client-Side Local Storage (Data Kept On Your Device)</h2>
            <p>
              To offer a personalized, persistent reading experience without tracking your identity across the web, BO2K uses HTML5 <code>localStorage</code> directly inside your own web browser.
            </p>
            <p>The following non-identifiable preference keys are stored locally on your device:</p>
            <ul class="legal-list">
              <li><code>bo2k_saved_books</code>: An array of book identifiers that you have manually saved to your personal shelf.</li>
              <li><code>bo2k_completed_chapters</code>: Numerical markers tracking which chapters you have read to calculate your progress bar.</li>
              <li>Reading preferences: Your chosen font style (e.g., serif vs. sans-serif) and reader display mode.</li>
            </ul>
            <p>
              <strong>Crucial Distinction:</strong> This data resides strictly on your computer or mobile phone. It is <strong>never</strong> transmitted to our servers, never combined with any user profile, and never shared with third parties. You maintain 100% control over this data and may delete it at any time by clearing your browser cache or site data.
            </p>
          </section>

          <!-- Section 4 -->
          <section class="legal-section">
            <h2>4. Automated Server Logs &amp; Technical Infrastructure</h2>
            <p>
              When you load any web page on the internet, our hosting network and Content Delivery Network (CDN) providers (such as Netlify or Cloudflare) automatically record standard technical log entries for operational and security integrity. These logs may include:
            </p>
            <ul class="legal-list">
              <li>Internet Protocol (IP) address;</li>
              <li>Browser type, language, and operating system;</li>
              <li>Referring URLs and pages requested; and</li>
              <li>Date, time, and response codes of web requests.</li>
            </ul>
            <p>
              We process this technical information exclusively for lawful, legitimate operational interests: maintaining server uptime, defending against distributed denial-of-service (DDoS) attacks, optimizing global asset caching, and diagnosing software errors. This data is not used to identify individual human beings.
            </p>
          </section>

          <!-- Section 5 -->
          <section class="legal-section">
            <h2>5. Cookies &amp; Third-Party Behavioral Trackers</h2>
            <p>
              BO2K takes an uncompromising stance on advertising tracking:
            </p>
            <ul class="legal-list">
              <li>We do <strong>not</strong> use invasive third-party cross-site advertising cookies;</li>
              <li>We do <strong>not</strong> run Facebook/Meta Pixels, TikTok pixels, or programmatic retargeting trackers;</li>
              <li>We do <strong>not</strong> sell user behavioral data to data brokers or advertising exchanges; and</li>
              <li>Any cookies used are purely technical (e.g. basic CDN security session cookies).</li>
            </ul>
          </section>

          <!-- Section 6: CCPA / CPRA & GDPR -->
          <section class="legal-section">
            <h2>6. Absolute Prohibition on the Sale of Personal Data (CCPA / CPRA)</h2>
            <p>
              Under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA), California residents have specific statutory rights regarding personal information.
            </p>
            <p>
              <strong>Notice of Non-Sale:</strong> BO2K has <strong>never</strong> sold, rented, monetized, or shared personal data with third parties for monetary or valuable consideration, and will <strong>never</strong> do so. Because we do not sell personal data, we do not require an opt-out mechanism for sales.
            </p>
          </section>

          <!-- Section 7 -->
          <section class="legal-section">
            <h2>7. Rights of European &amp; International Users (GDPR / UK GDPR)</h2>
            <p>
              If you reside within the European Economic Area (EEA), the United Kingdom, or Switzerland, you are entitled to statutory rights under the General Data Protection Regulation (GDPR), including the right to access, rectify, or request erasure of your data.
            </p>
            <p>
              Because BO2K does not maintain central user accounts or server-side reading databases, the most effective way to exercise your "Right to Erasure" is to clear your browser's local cache or <code>localStorage</code>, which immediately and permanently purges any saved books or chapter marks from your device.
            </p>
          </section>

          <!-- Section 8 -->
          <section class="legal-section">
            <h2>8. Children's Online Privacy Protection Act (COPPA)</h2>
            <p>
              BO2K is a general audience educational reading archive designed for adults and curious readers. We do not knowingly solicit, collect, or process personal data from children under thirteen (13) years of age (or under 16 where required by local law). If we become aware that any child's personal data has inadvertently been collected, we will take prompt steps to delete it immediately.
            </p>
          </section>

          <!-- Section 9 -->
          <section class="legal-section">
            <h2>9. Communications &amp; Direct Feedback</h2>
            <p>
              If you choose to communicate with us voluntarily via email (<a href="mailto:bo2klive@gmail.com" class="legal-link">bo2klive@gmail.com</a>) or Instagram, we will only use your correspondence to respond to your inquiry, book recommendation, or legal notice. We will never add your email to marketing lists or sell your email address.
            </p>
          </section>

          <!-- Section 10 -->
          <section class="legal-section">
            <h2>10. Changes to This Privacy Policy &amp; Contact</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect evolving legal requirements or site enhancements. Any revisions will be published on this page with an updated "Last Updated" date.
            </p>
            <div class="legal-contact-card">
              <p><strong>BO2K Privacy &amp; Data Protection</strong></p>
              <p>Email: <a href="mailto:bo2klive@gmail.com" class="legal-link">bo2klive@gmail.com</a></p>
              <p>Archive Web: <a href="https://bo2k.live" class="legal-link">https://bo2k.live</a></p>
            </div>
          </section>

        </article>

        <!-- Bottom Return Actions -->
        <div class="legal-footer-actions">
          <button class="btn-primary" data-action="nav-home">
            <span>Return to Curated Archive</span>
            ${ICONS.arrowRight}
          </button>
        </div>

      </div>
    </div>
  `;
}
