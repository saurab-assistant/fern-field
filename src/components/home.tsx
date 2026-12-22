import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { Newsletter } from "./forms";
import { FilmInit } from "./film";

/* Fern & Field — botanical calm. Apothecary-meets-editorial:
   fern light, cream paper, sage glass, concentrations on the label.
   Subtraction first: full-bleed scenes, poster serif, one CTA each. */

const words = (text: string) =>
  text.split(" ").map((w, i) => (
    <span key={i} className="ff-word">{w} </span>
  ));

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const picks = ["meadow-cleansing-milk", "fernlight-vitamin-c-serum", "hedgerow-barrier-cream", "seed-and-stem-face-oil"];
  const notes: Record<string, string> = {
    "meadow-cleansing-milk": "Oat + cold-pressed sunflower · pH 5.5 · fragrance-free · 200ml",
    "fernlight-vitamin-c-serum": "12% stabilised vitamin C + ferulic acid · mornings · 30ml",
    "hedgerow-barrier-cream": "Ceramides + plant squalane + shea · refillable · 50ml",
    "seed-and-stem-face-oil": "Nine cold-pressed seed oils · dry-touch finish · 30ml",
  };
  const best = picks.map(slug => store.products.find(p => p.slug === slug)!).filter(Boolean);
  return (
    <div className="ff">
      <FilmInit />

      <section className="ff-hero">
        <div className="ff-hero-media">
          <Image className="ff-hero-img" src="/img/hero.webp" alt="Sage-green Fern and Field cream jar in fern-filtered morning light" fill priority sizes="100vw" />
          <div className="ff-hero-scrim" aria-hidden="true" />
        </div>
        <div className="ff-hero-copy">
          <p className="ff-eyebrow ff-hero-fade">Portland — small-batch botanical skincare</p>
          <h1 className="ff-h1">
            <span className="ff-line"><span>Skin, tended</span></span>
            <span className="ff-line"><span>like a <em>garden.</em></span></span>
          </h1>
          <p className="ff-hero-sub ff-hero-fade">Cold-pressed plant oils, gentle actives at printed concentrations, and no claim we cannot stand behind.</p>
          <p className="ff-cta ff-hero-fade"><Link href={`${b}/shop`}>Shop the ritual</Link></p>
        </div>
        <div className="ff-scrollcue ff-hero-fade" aria-hidden="true"><span>Scroll</span><i /></div>
      </section>

      <section className="ff-manifesto">
        <p className="ff-manifesto-text">
          {words("Most skincare asks your skin to do more. Ours asks less of it — fewer steps, honest percentages, and time to work.")}
        </p>
        <div className="ff-numbers" data-ff-reveal>
          <div><strong>12%</strong><span>Stabilised vitamin C in Fernlight — printed on the front label</span></div>
          <div><strong>8%</strong><span>PHA in our exfoliant: surface-smooth, twice weekly, no sting</span></div>
          <div><strong>pH 5.5</strong><span>Meadow Cleansing Milk, matched to skin, never squeaky</span></div>
          <div><strong>0</strong><span>Added fragrance in every leave-on product we make</span></div>
        </div>
      </section>

      <section aria-label="Collections">
        <Link className="ff-chapter ff-ch-cleanse" href={`${b}/collections/cleanse`}>
          <span className="ff-chapter-media"><Image className="ff-chapter-img" src="/img/cleanse.webp" alt="Fern and Field cleansing milk bottle beside a bowl of water and oat sprigs" fill sizes="100vw" /></span>
          <span className="ff-chapter-copy">
            <span className="ff-kicker">Step one — Collection</span>
            <span className="ff-chapter-title">Cleanse</span>
            <span className="ff-chapter-note">Milks &amp; essences that never strip the barrier · from $36</span>
            <span className="ff-go">View Cleanse →</span>
          </span>
        </Link>
        <Link className="ff-chapter ff-ch-treat" href={`${b}/collections/treat`}>
          <span className="ff-chapter-media"><Image className="ff-chapter-img" src="/img/treat.webp" alt="Amber Fern and Field serum bottle backlit through fern fronds" fill sizes="100vw" /></span>
          <span className="ff-chapter-copy right">
            <span className="ff-kicker">Step two — Collection</span>
            <span className="ff-chapter-title">Treat</span>
            <span className="ff-chapter-note">Serums, oils &amp; masks, percentages printed · from $42</span>
            <span className="ff-go">View Treat →</span>
          </span>
        </Link>
        <Link className="ff-chapter ff-ch-moisturise" href={`${b}/collections/moisturise`}>
          <span className="ff-chapter-media"><Image className="ff-chapter-img" src="/img/moisturise.webp" alt="Open Fern and Field barrier cream jar with shea nuts and a fern frond" fill sizes="100vw" /></span>
          <span className="ff-chapter-copy">
            <span className="ff-kicker">Step three — Collection</span>
            <span className="ff-chapter-title">Moisturise</span>
            <span className="ff-chapter-note">Ceramide creams, SPF &amp; mists that behave · from $24</span>
            <span className="ff-go">View Moisturise →</span>
          </span>
        </Link>
      </section>

      <section className="ff-pieces">
        <div data-ff-reveal>
          <p className="ff-eyebrow">Most reordered</p>
          <h2 className="ff-h2">Four bottles,<br />a whole <em>routine.</em></h2>
        </div>
        <div className="ff-pieces-grid">
          {best.map((p, i) => (
            <Link key={p.slug} className={`ff-piece ${i % 2 ? "offset" : ""}`} href={`${b}/products/${p.slug}`} data-ff-reveal>
              <span className="ff-piece-media"><Image className="ff-piece-img" src={p.images[0]} alt={`${p.name} in fern light`} fill sizes="(max-width:720px) 88vw, 42vw" /></span>
              <span className="ff-piece-meta"><span>{p.name}</span><span>{money(p.price)}</span></span>
              <span className="ff-piece-note">{notes[p.slug]}</span>
            </Link>
          ))}
        </div>
        <p className="ff-pieces-more" data-ff-reveal><Link href={`${b}/shop`}>Shop all ten products</Link></p>
      </section>

      <section className="ff-label">
        <p className="ff-eyebrow" data-ff-reveal>The label, read aloud</p>
        <h2 className="ff-h2" data-ff-reveal>What is in it,<br /><em>how much,</em> and why.</h2>
        <div className="ff-spec" data-ff-reveal>
          <div><span>Vitamin C</span><strong>12%</strong><p>Stabilised, with ferulic acid and kakadu plum. Brightens the look of tone over six to eight weeks of mornings.</p></div>
          <div><span>PHA</span><strong>8%</strong><p>Polyhydroxy acid — larger molecules, surface only. Smooths texture twice a week without the sting of stronger acids.</p></div>
          <div><span>Ceramides</span><strong>3 types</strong><p>With plant squalane and shea in Hedgerow, for skin that feels tight, flaky or over-exfoliated.</p></div>
          <div><span>Seed oils</span><strong>9, cold-pressed</strong><p>Rosehip, sea buckthorn, borage and six quieter workhorses. Fourteen of our botanicals grow within 50 miles of the studio.</p></div>
        </div>
        <blockquote className="ff-quote" data-ff-reveal>
          <p>“As an esthetician I read INCI lists for a living. Fern &amp; Field is one of the few botanical lines where the formulas are as considered as the branding — sensible percentages, no fragrance in the leave-ons, nothing there for show.”</p>
          <footer>Grace Okafor · Licensed esthetician</footer>
        </blockquote>
      </section>

      <section className="ff-chapter ff-bench">
        <span className="ff-chapter-media"><Image className="ff-chapter-img" src="/img/nursery.webp" alt="Hands labelling a jar at the Fern and Field nursery formulation bench" fill sizes="100vw" /></span>
        <span className="ff-chapter-copy">
          <span className="ff-kicker">The nursery bench</span>
          <span className="ff-chapter-title small">Small batches,<br />dated by hand.</span>
          <Link className="ff-go ff-bench-link" href={`${b}/about`}>Our story →</Link>
        </span>
      </section>

      <section className="ff-routine">
        <p className="ff-eyebrow" data-ff-reveal>The routine</p>
        <h2 className="ff-h2" data-ff-reveal>Three steps.<br /><em>Then leave it alone.</em></h2>
        <ol className="ff-steps">
          <li data-ff-reveal><span>AM</span><div><h3>Morning</h3><p>Rinse with water or Meadow Milk, pat on Rainwater Essence while skin is damp, Fernlight Vitamin C, Hedgerow if you are dry — then Field Day SPF 50, two finger-lengths, every day.</p></div></li>
          <li data-ff-reveal><span>PM</span><div><h3>Evening</h3><p>Meadow Milk massaged in for a full minute lifts makeup and SPF in one cleanse. Essence, then Hedgerow; press two or three drops of Seed &amp; Stem over the top in winter.</p></div></li>
          <li data-ff-reveal><span>2×</span><div><h3>Twice a week</h3><p>Gentle Turnover 8% PHA on a dry evening, or the Clay &amp; Oat Mask for ten minutes. Never both on the same night, and never on skin that is already stinging.</p></div></li>
          <li data-ff-reveal><span>?</span><div><h3>Not sure where to start?</h3><p>Sensitive or reactive: the barrier trio — Meadow, Hedgerow, Field Day — one new product at a time, patch-tested along the jaw. Dry: add Seed &amp; Stem at night. Combination: swap Hedgerow for the mist and SPF gel-cream by day.</p></div></li>
        </ol>
        <div className="ff-care" data-ff-reveal>
          <div><h3>Refills, not rebuys</h3><p>Keep the glass, order the refill pouch — 80% less material, a lower price, and pouches return to us free. 10% off your first ritual with FERN10; shipping is free over $60.</p><Link href={`${b}/faq`}>How refills work →</Link></div>
          <div><h3>From the journal</h3><p>Barrier-first routines, reading an ingredient list without a chemistry degree, and a field guide to winter skin.</p><Link href={`${b}/journal/barrier-first-routine`}>Barrier first: the routine order →</Link></div>
        </div>
      </section>

      <section className="ff-closing">
        <h2 className="ff-closing-h">
          <span className="ff-closing-line"><span>Begin with</span></span>
          <span className="ff-closing-line"><span><em>three</em> steps.</span></span>
        </h2>
        <p className="ff-cta" data-ff-reveal><Link href={`${b}/shop`}>Shop the ritual</Link></p>
        <div className="ff-newsletter" data-ff-reveal><Newsletter store={store} /></div>
      </section>
    </div>
  );
}
