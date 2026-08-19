import type { Metadata } from "next";
import Image from "next/image";
import { Source_Serif_4, Public_Sans } from "next/font/google";
import { StickyNav } from "./sticky-nav";
import { ContactForm } from "./contact-form";

const serif = Source_Serif_4({ variable: "--font-listing-serif", subsets: ["latin"], weight: ["400", "500", "600"] });
const sans = Public_Sans({ variable: "--font-listing-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const TITLE = "132 Thulin St S — Pinecrest, Campbell River";
const DESCRIPTION =
  "4 bed, 3 bath split-level on Discovery Passage with unobstructed ocean & mountain views — mature gardens, producing fruit trees, and room to personalize. Offered at $699,000.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: ["/hero-front.jpg"],
  },
};

const FEATURES = [
  { icon: "◈", title: "Ocean & Mountain Views", sub: "Unobstructed over Discovery Passage" },
  { icon: "❀", title: "Mature Gardens", sub: "Established beds, grape-vine pergola, producing fruit trees" },
  { icon: "▢", title: "Attached Garage", sub: "Plus driveway parking for a boat, trailer, or RV" },
  { icon: "✵", title: "Recently Updated", sub: "Furnace and hot water tank replaced in 2025" },
];

const SPECS = [
  { label: "List Price", value: "$699,000" },
  { label: "Bedrooms", value: "4" },
  { label: "Bathrooms", value: "3" },
  { label: "Finished Sqft", value: "1,816 (2,412 total)" },
  { label: "Year Built", value: "1969" },
  { label: "Lot Size", value: "8,904 sqft (0.20 ac, per BC Assessment)" },
  { label: "Parking", value: "Attached garage + 4 driveway spaces" },
  { label: "Neighborhood", value: "Pinecrest, Campbell River Central" },
];

const NEARBY = [
  { title: "Central Location", sub: "Minutes to schools, shopping, and downtown Campbell River" },
  { title: "Family-Oriented Street", sub: "One of Campbell River Central's most established streets" },
  { title: "Quiet Area", sub: "Established, low-traffic pocket of Pinecrest" },
  { title: "Discovery Passage", sub: "The waterfront is a short drive away" },
];

const GALLERY = [
  { src: "front-alt", alt: "Front exterior, alternate angle", colSpan: 3, rowSpan: 2 },
  { src: "kitchen", alt: "Eat-in kitchen", colSpan: 3, rowSpan: 2 },
  { src: "dining", alt: "Dining area", colSpan: 2, rowSpan: 1 },
  { src: "living-fireplace", alt: "Living room with fireplace and deck access", colSpan: 2, rowSpan: 1 },
  { src: "primary-bedroom", alt: "Primary bedroom", colSpan: 2, rowSpan: 1 },
  { src: "bedroom-2", alt: "Second bedroom", colSpan: 3, rowSpan: 1 },
  { src: "ensuite", alt: "Primary ensuite bathroom", colSpan: 3, rowSpan: 1 },
  { src: "pergola-deck", alt: "Covered pergola deck with grape vines", colSpan: 2, rowSpan: 1 },
  { src: "orchard-yard", alt: "Backyard with producing fruit trees", colSpan: 2, rowSpan: 1 },
  { src: "garage", alt: "Attached garage", colSpan: 2, rowSpan: 1 },
  { src: "rear-exterior", alt: "Rear exterior and balcony", colSpan: 3, rowSpan: 1 },
] as const;

const img = (name: string) => `/${name}.jpg`;

export default function ListingPage() {
  return (
    <div
      className={`${serif.variable} ${sans.variable}`}
      style={{ fontFamily: "var(--font-listing-sans)", color: "#2a2620", background: "#faf6ef", overflowX: "hidden" }}
    >
      <StickyNav />

      {/* HERO */}
      <div style={{ position: "relative", height: "100vh", minHeight: 720, width: "100%" }}>
        <Image
          src={img("hero-front")}
          alt="132 Thulin St S — front exterior"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(20,20,10,0.35) 0%, rgba(20,20,10,0.1) 35%, rgba(20,20,10,0.55) 100%)",
          }}
        />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 48px 64px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
          <div style={{ fontSize: 14, letterSpacing: "0.15em", textTransform: "uppercase", color: "#f0ead9", fontWeight: 600 }}>
            Pinecrest &middot; Active Listing
          </div>
          <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 68, lineHeight: 1.05, color: "#fff", maxWidth: 900 }}>
            132 Thulin St S
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 28, flexWrap: "wrap" }}>
            <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 34, color: "#f5d9a8" }}>$699,000</div>
            <div style={{ display: "flex", gap: 22, color: "#f0ead9", fontSize: 16 }}>
              <span>4 Bed</span><span>&middot;</span><span>3 Bath</span><span>&middot;</span><span>1,816 sqft</span><span>&middot;</span><span>Ocean &amp; Mountain View</span>
            </div>
          </div>
          <div style={{ fontSize: 13, color: "#d9d3bf" }}>Active on MLS&reg; 1044778 &mdash; showings by appointment through the listing agent.</div>
          <a href="#contact" style={{ marginTop: 14, textDecoration: "none", padding: "15px 32px", background: "#fff", color: "#2a2620", borderRadius: 2, fontSize: 15, fontWeight: 600 }}>
            Schedule a Showing
          </a>
        </div>
      </div>

      {/* INTRO / FEATURES */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "110px 48px 90px", textAlign: "center" }}>
        <div style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5f6b4f", fontWeight: 700, marginBottom: 18 }}>
          Welcome Home
        </div>
        <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 38, lineHeight: 1.3, maxWidth: 780, margin: "0 auto 56px" }}>
          Unobstructed views over Discovery Passage to the coastal mountains beyond, from one of the most established streets in Campbell River Central &mdash; mature landscaped grounds, garden beds, and producing fruit trees.
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 30, color: "#c17a4d" }}>{f.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: "#6b6558", lineHeight: 1.5 }}>{f.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FULL BLEED FEATURE: THE VIEW */}
      <div style={{ position: "relative", height: "78vh", minHeight: 520, width: "100%" }}>
        <Image src={img("view-deck")} alt="Ocean and mountain view over Discovery Passage from the upper deck" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(20,20,10,0.5) 0%, rgba(20,20,10,0) 55%)" }} />
        <div style={{ position: "absolute", left: 48, bottom: 56, maxWidth: 480 }}>
          <div style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#f0ead9", fontWeight: 700, marginBottom: 10 }}>
            The View
          </div>
          <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 32, color: "#fff", lineHeight: 1.25 }}>
            Open water and coastal mountains from the upper deck &mdash; the view that sets this property apart.
          </div>
        </div>
      </div>

      {/* GALLERY */}
      <div id="gallery" style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 48px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5f6b4f", fontWeight: 700, marginBottom: 14 }}>
            Take a Look Inside
          </div>
          <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 36 }}>The Gallery</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gridAutoRows: 220, gap: 14 }}>
          {GALLERY.map((g) => (
            <div key={g.src} style={{ position: "relative", gridColumn: `span ${g.colSpan}`, gridRow: `span ${g.rowSpan}`, borderRadius: 2, overflow: "hidden" }}>
              <Image src={img(g.src)} alt={g.alt} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
          ))}
        </div>

        {/* DRONE / LOT */}
        <div style={{ marginTop: 56, position: "relative", height: 460, borderRadius: 2, overflow: "hidden" }}>
          <Image src={img("aerial-lot")} alt="Aerial view showing the lot and surrounding neighborhood" fill sizes="100vw" style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 24, bottom: 20, background: "rgba(20,20,10,0.55)", color: "#fff", padding: "10px 18px", borderRadius: 2, fontSize: 14 }}>
            From above: 132 Thulin St S and its setting on Discovery Passage
          </div>
        </div>
      </div>

      {/* DETAILS / SPECS */}
      <div id="details" style={{ background: "#f1ece0", padding: "100px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <div style={{ position: "relative", width: "100%", height: 560, borderRadius: 2, overflow: "hidden" }}>
            <Image src={img("living-detail")} alt="Living room fireplace feature wall" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
          <div>
            <div style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5f6b4f", fontWeight: 700, marginBottom: 14 }}>
              Property Details
            </div>
            <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 34, marginBottom: 28 }}>
              A solid, single-family home with room to personalize.
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px 40px" }}>
              {SPECS.map((s) => (
                <div key={s.label} style={{ borderBottom: "1px solid #ddd5c2", paddingBottom: 14 }}>
                  <div style={{ fontSize: 13, color: "#8a8272", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 600 }}>{s.value}</div>
                </div>
              ))}
            </div>
            <a
              href="/floor-plan.jpg"
              target="_blank"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 32, textDecoration: "none", padding: "14px 26px", border: "1.5px solid #2a2620", color: "#2a2620", borderRadius: 2, fontSize: 15, fontWeight: 600 }}
            >
              View Floor Plan &rarr;
            </a>
            <p style={{ marginTop: 24, fontSize: 12, color: "#8a8272", lineHeight: 1.6, maxWidth: 380 }}>
              Interior retains its original layout and finishes. Furnace and hot water tank replaced in 2025. Lot size per BC Assessment; details subject to change.
            </p>
          </div>
        </div>
      </div>

      {/* NEIGHBORHOOD */}
      <div id="neighborhood" style={{ position: "relative", padding: "110px 48px", color: "#f0ead9", overflow: "hidden" }}>
        <Image src={img("aerial-neighborhood")} alt="Aerial view of Pinecrest and Discovery Passage" fill sizes="100vw" style={{ objectFit: "cover", zIndex: 0 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(30,34,22,0.75) 0%, rgba(30,34,22,0.9) 100%)" }} />
        <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#b7c19a", fontWeight: 700, marginBottom: 16 }}>
            Life in Pinecrest
          </div>
          <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 36, marginBottom: 24 }}>
            More than a house &mdash; a neighborhood.
          </div>
          <div style={{ fontSize: 18, lineHeight: 1.7, color: "#d9d3bf", maxWidth: 720, margin: "0 auto 56px" }}>
            Schools, shopping, and the waterfront are all a short drive away, on one of Campbell River Central&apos;s most established streets.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}>
            {NEARBY.map((n) => (
              <div key={n.title} style={{ padding: "24px 16px", border: "1px solid rgba(240,234,217,0.2)", borderRadius: 2 }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{n.title}</div>
                <div style={{ fontSize: 13, color: "#b7ae95" }}>{n.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AGENT + CONTACT */}
      <div id="contact" style={{ maxWidth: 1100, margin: "0 auto", padding: "110px 48px", display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 72 }}>
        <div>
          <div style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5f6b4f", fontWeight: 700, marginBottom: 16 }}>
            Listing Agent
          </div>
          <div style={{ fontFamily: "var(--font-listing-serif)", fontSize: 32, marginBottom: 6 }}>Danny Tran</div>
          <div style={{ fontSize: 15, color: "#6b6558", marginBottom: 24 }}>Royal LePage Advance Realty</div>
          <div style={{ fontSize: 16, lineHeight: 1.8 }}>
            <div><a href="mailto:dannytran@royallepage.ca" style={{ textDecoration: "none", fontWeight: 600 }}>dannytran@royallepage.ca</a></div>
            <div><a href="tel:+17788384357" style={{ textDecoration: "none", fontWeight: 600 }}>778-838-4357</a></div>
          </div>
          <div style={{ marginTop: 32, fontSize: 15, lineHeight: 1.7, color: "#55503f", maxWidth: 380 }}>
            Have questions about 132 Thulin St S or want to book a showing? Send a note below &mdash; I&apos;ll get back to you shortly.
          </div>
        </div>
        <ContactForm />
      </div>

      {/* FOOTER */}
      <div style={{ borderTop: "1px solid #e5ddc9", padding: "36px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, color: "#8a8272" }}>
        <div>132 Thulin St S &middot; Pinecrest, Campbell River</div>
        <div>Danny Tran &middot; Royal LePage Advance Realty</div>
      </div>
    </div>
  );
}
