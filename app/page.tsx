export default function Page() {
  return (
    <main>
      <article className="container">
        <h1>ETCP Desktop Landing Page Wireframe Spec (1440px)</h1>

        <section>
          <h2>1) Layout Structure</h2>
          <ul>
            <li><strong>Viewport</strong>: Desktop 1440?900 baseline for fold; content scalable to 1280?1680.</li>
            <li><strong>Grid</strong>: 12 columns, 80px column width at 1440, 24px gutters, 96px outer margins.</li>
            <li><strong>Max content width</strong>: 1248px (within 1440 minus margins), centered.</li>
            <li><strong>Baseline rhythm</strong>: 8px spacing units; vertical sections spaced by 96?128px.</li>
            <li><strong>Breakpoints</strong>: Desktop primary (?1280), responsive down to 1024 with preserved hierarchy.</li>
          </ul>
        </section>

        <section>
          <h2>2) Header (Fixed)</h2>
          <ul>
            <li><strong>Behavior</strong>: Fixed to top, height 72px, subtle 1px bottom border; on scroll adds 8px drop shadow.</li>
            <li><strong>Left</strong>: ETCP logo (wordmark + leaf glyph) 28px height, clickable to home.</li>
            <li><strong>Center</strong>: Primary nav (5 links focused on impact & verification):
              <ol>
                <li>Impact Ledger</li>
                <li>Project Verifications</li>
                <li>Methodology</li>
                <li>Third-Party Audits</li>
                <li>Pricing & Fees</li>
              </ol>
            </li>
            <li><strong>Right</strong>: Icons (24px): Search, Compare, Saved, Account; primary action button ?Start Proving Impact?.</li>
            <li><strong>Hover/Active</strong>: Underline reveal on nav, high-contrast focus ring for accessibility.</li>
          </ul>
        </section>

        <section>
          <h2>3) Hero Section</h2>
          <ul>
            <li><strong>Height</strong>: 640px above-the-fold target at 1440?900 (header excluded).</li>
            <li><strong>Background</strong>: Split layout: left 60% clean canvas; right 40% photographic panel with subtle dark overlay and data overlays.</li>
            <li><strong>Headline</strong>: ?Eco-travel with receipts: provable impact, not greenwashing.?</li>
            <li><strong>Subheadline</strong>: ?ETCP verifies every trip?s footprint and funding, exposing the full chain of proof?from your booking to the field?so you can travel with measurable impact.?</li>
            <li><strong>Primary CTA</strong>: ?Find Verified Trips? (solid); <strong>Secondary CTA</strong>: ?See How We Verify? (ghost).</li>
            <li><strong>Proof chips</strong>: Small badges with counts: ?2,431 tCO?e mitigated?, ?97% projects third?party audited?, ?All fees disclosed?.</li>
            <li><strong>Right panel overlay</strong>: Mini impact receipt card showing: kilograms CO?, funding split, verification badge, traceable project ID.</li>
          </ul>
        </section>

        <section>
          <h2>4) Carbon Impact Calculator Widget</h2>
          <ul>
            <li><strong>Placement</strong>: Directly under hero (still near fold), full-width band with subtle elevation.</li>
            <li><strong>Purpose</strong>: Instantly estimates the carbon impact of a prospective trip with transparent assumptions and links to methodology.</li>
            <li><strong>Inputs (left column)</strong>:
              <ul>
                <li>Origin airport (IATA)</li>
                <li>Destination airport (IATA)</li>
                <li>Trip type: One-way / Round-trip</li>
                <li>Cabin class: Economy / Premium / Business</li>
                <li>Nights on location</li>
                <li>Accommodation type: Eco?lodge / Hotel / Hostel / Mixed</li>
                <li>Travelers: 1?10</li>
              </ul>
            </li>
            <li><strong>Outputs (right column)</strong>:
              <ul>
                <li>Total estimated footprint (kg CO?e)</li>
                <li>Breakdown: Flights, Stays, Local transport</li>
                <li>Uncertainty range ?%</li>
                <li>Funding recommendation: % to mitigation, % to adaptation, % to biodiversity</li>
                <li>Verification readiness score</li>
              </ul>
            </li>
            <li><strong>Transparency controls</strong>: Toggle to view assumptions; link ?Show methodology? opens side drawer with formulas, factors, and data sources.</li>
            <li><strong>Primary action</strong>: ?View Verified Itineraries for This Profile?.</li>
            <li><strong>Microcopy</strong>: ?Estimates shown; every booked trip is fully verified post?travel.?</li>
          </ul>
        </section>

        <section>
          <h2>5) Proof Panel: Impact Ledger Snapshot</h2>
          <ul>
            <li><strong>Cards</strong>: Three horizontally aligned cards:
              <ol>
                <li><strong>Traceable Projects</strong>: Project ID, location, audit status, live funding received.</li>
                <li><strong>Trip Receipts</strong>: Anonymized receipt showing date, itinerary, kg CO?e, funds allocation, verification hash.</li>
                <li><strong>Fee Transparency</strong>: Pie chart of fees with absolute amounts and rationale.</li>
              </ol>
            </li>
            <li><strong>Link</strong>: ?Open full ledger? with icon; opens dedicated page.</li>
          </ul>
        </section>

        <section>
          <h2>6) How Verification Works</h2>
          <ol>
            <li><strong>Collect</strong>: Booking, transport, lodging, on?site activity data.</li>
            <li><strong>Compute</strong>: Standardized emissions model with scenario ranges.</li>
            <li><strong>Allocate</strong>: Funds distributed across vetted projects with constraints.</li>
            <li><strong>Audit</strong>: Third?party review; public summaries posted.</li>
            <li><strong>Prove</strong>: Publish receipt hash to immutable registry; user can verify.</li>
          </ol>
          <p>Each step links to documentation; clear badges indicate internal vs third?party verification.</p>
        </section>

        <section>
          <h2>7) Social Proof & Risk Reversals</h2>
          <ul>
            <li>Logos of auditing partners with link to certificates.</li>
            <li>Short testimonial with verifiable receipt link.</li>
            <li>?No vague claims? pledge with SLAs on data disclosure.</li>
          </ul>
        </section>

        <section>
          <h2>8) Footer (Summary)</h2>
          <ul>
            <li>Quick links to Impact Ledger, Methodology, Audits, Pricing & Fees, Project Verifications.</li>
            <li>Contact, Terms, Privacy, Accessibility statement, Data sources.</li>
            <li>Small print reiterating: ?Every claim traceable to a public proof.?</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
