import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarCheck,
  Download,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Phone,
  ShieldCheck,
  Sprout,
  TreePalm,
  Waves,
  X,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5926421248";
const PHONE = "+592 642 1248";
const EMAIL = "info@koreaifarmretreat.com";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

const stats = [
  { value: "50", label: "Acres of sponsor-controlled riverfront land" },
  { value: "10", label: "Acre Phase 1A retreat core" },
  { value: "6", label: "Premium launch keys" },
  { value: "G$134M", label: "Illustrative stabilized annual revenue" },
];

const investmentHighlights = [
  {
    icon: Waves,
    title: "Signature Arrival",
    text: "A memorable creek and river arrival sequence positions Koreai as an experience-led destination rather than a conventional lodge.",
  },
  {
    icon: TreePalm,
    title: "Privacy-First Eco-Retreat",
    text: "Dense forest canopy, slope, screening, and low-density planning support premium guest privacy and brand defensibility.",
  },
  {
    icon: Sprout,
    title: "Agri-Tourism Upside",
    text: "Farm-to-table dining, garden experiences, produce, branded goods, workshops, and authentic local tourism products.",
  },
  {
    icon: BarChart3,
    title: "Phased Risk Control",
    text: "Phase 1A launches with a disciplined 6-key core, allowing demand validation before larger inventory and amenity expansion.",
  },
];

const productSuite = [
  {
    title: "Signature Villas",
    subtitle: "2 premium creek-facing units",
    text: "Designed for sunrise, stillness, privacy, and high ADR positioning.",
  },
  {
    title: "Forest Cabins",
    subtitle: "3 repeatable eco-cabins",
    text: "Cost-efficient accommodation units for couples, solo travelers, nature guests, and premium weekend stays.",
  },
  {
    title: "Family Cabin",
    subtitle: "1 two-bedroom family unit",
    text: "Broadens the customer mix without diluting the premium retreat positioning.",
  },
  {
    title: "Dawn Deck + Pavilion",
    subtitle: "The emotional core",
    text: "The signature place-making asset for morning rituals, boat arrival, dining moments, photos, retreats, and investor storytelling.",
  },
];

const economics = [
  { label: "Working Phase 1A Budget", value: "G$400M–450M" },
  { label: "Indicative Equity / Strategic Capital", value: "G$250M–300M" },
  { label: "Delivery Horizon", value: "10–12 months" },
  { label: "Occupancy Assumption", value: "~58%" },
  { label: "Ancillary Revenue Assumption", value: "~35% of room revenue" },
  { label: "Illustrative Stabilized Gross Revenue", value: "~G$134M / year" },
];

const revenueStreams = [
  "Premium villa and cabin stays",
  "Farm-to-table dining and retreat packages",
  "Creek excursions, birding, trails, fishing, and nature immersion",
  "Private groups, retreats, offsites, and curated wellness programming",
  "Retail produce, branded goods, agri-tourism workshops, and later expansion upside",
];

const roadmap = [
  "Design, survey, approvals, and procurement planning",
  "Mobilization, site setup, protected storage, and access controls",
  "Infrastructure backbone and utilities",
  "Dawn Deck, creek-edge works, and mini pavilion",
  "Accommodation build-out: villas, forest cabins, and family cabin",
  "Trails, landscape, fire circle, starter farm, commissioning, and soft opening",
];

const investorPathways = [
  "Cornerstone equity partner",
  "Joint venture development partner",
  "Strategic hospitality or tourism partner",
  "Blended capital with staged debt or later refinancing",
];

function SectionHeader({ eyebrow, title, text, light = false }) {
  return (
    <div className={light ? "section-header light" : "section-header"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#opportunity", label: "Opportunity" },
    { href: "#product", label: "Product" },
    { href: "#economics", label: "Economics" },
    { href: "#contact", label: "Investor Contact" },
  ];

  return (
    <main className="site">
      <header className="header">
        <div className="header-inner">
          <a href="#home" className="brand">
            <span className="brand-logo">
              <img src="/koreai-logo.webp" alt="Koreai Farms & Retreat logo" />
            </span>
            <span>
              <span className="brand-koreai">KOREAI</span>
              <span className="brand-subtitle">Farms & Retreat</span>
            </span>
          </a>

          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>

          <a className="nav-cta" href="#contact">Request Package</a>

          <button
            type="button"
            aria-label="Open navigation menu"
            className="mobile-menu-button"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="button" href="#contact" onClick={() => setMenuOpen(false)}>
              Request Package
            </a>
          </nav>
        )}
      </header>

      <section id="home" className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-luxury-line" />

        <div className="container hero-grid">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }}>
            <div className="pretitle">
              <img src="/koreai-logo.webp" alt="Koreai Farms & Retreat logo" />
              <span>Premium Eco-Retreat Investment Opportunity • Guyana</span>
            </div>

            <h1>Invest in a riverfront retreat where nature, privacy, and growth converge.</h1>

            <p className="hero-copy">
              Koreai Farms & Retreat is an experience-led eco-retreat and agri-tourism destination near Bartica,
              built around a sponsor-controlled 50-acre property, an initial 10-acre Phase 1A core, and a
              6-key premium launch concept.
            </p>

            <div className="hero-actions">
              <a className="button button-gold" href="#contact">
                Request Investor Package <ArrowRight size={18} />
              </a>
              <a className="button button-outline" href="/koreai-investor-pitch-deck.pptx" download>
                <Download size={18} /> Download Pitch Deck
              </a>
              <a className="button button-ghost" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="investor-card"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2 }}
          >
            <p className="card-eyebrow">Phase 1A Snapshot</p>
            <div className="stats-grid">
              {stats.map((item) => (
                <div className="stat" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <div className="card-note">
              <ShieldCheck size={22} />
              <p>Designed to prove the place-making asset early, validate demand, and scale without destroying the original retreat character.</p>
            </div>
          </motion.aside>
        </div>
      </section>

      <section id="opportunity" className="section opportunity">
        <div className="container split">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            <SectionHeader
              eyebrow="Why Now"
              title="Guyana’s growth window is opening for premium nature-led tourism."
              text="Koreai is positioned at the intersection of macro growth, tourism expansion, agri-tourism policy support, and rising demand for authentic nature-based destinations."
            />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} transition={{ delay: 0.08 }} className="premium-panel">
            <h3>The investment thesis</h3>
            <p>
              Koreai is not simply an accommodation project. It is a place-led hospitality asset with a strong emotional
              product: water arrival, forest immersion, low-density privacy, farm-to-table programming, and an authentic
              Guyanese setting that generic resort projects cannot easily replicate.
            </p>
            <div className="panel-metrics">
              <span>Eco-tourism</span>
              <span>Agri-tourism</span>
              <span>Premium stays</span>
              <span>Rural destination development</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            light
            eyebrow="Investment Highlights"
            title="A premium retreat product with multiple paths to value creation."
            text="The site strategy separates hidden service access from emotional guest arrival, while the product mix balances premium ADR positioning with repeatable cabin formats."
          />

          <div className="highlight-grid">
            {investmentHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="highlight-card"
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.06 }}
                >
                  <Icon size={34} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="product" className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Phase 1A Product Suite"
            title="A disciplined first build with a premium guest experience at the center."
            text="The launch mix is designed to establish the destination identity, generate proof-of-concept, and create a platform for future expansion."
          />

          <div className="product-grid">
            {productSuite.map((item) => (
              <article className="product-card" key={item.title}>
                <p>{item.subtitle}</p>
                <h3>{item.title}</h3>
                <span>{item.text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section image-band">
        <div className="container image-band-inner">
          <div>
            <p className="eyebrow">Signature Experience</p>
            <h2>Arrival by water. A morning ritual at the Dawn Deck. Luxury defined by stillness.</h2>
          </div>
          <p>
            Guests move through a layered sequence: forest pause point, boardwalk, lounge deck above the creek,
            and lower boat landing in the mist. This makes the experience marketable before the full retreat ecosystem is complete.
          </p>
        </div>
      </section>

      <section id="economics" className="section economics">
        <div className="container">
          <SectionHeader
            eyebrow="Phase 1A Economics"
            title="Clear capital target, focused launch inventory, and scalable revenue mix."
            text="Figures are preliminary management estimates and should be validated through QS cost planning, survey, geotechnical input, permitting review, and a detailed financial model."
          />

          <div className="economics-grid">
            <div className="economics-table">
              {economics.map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            <div className="revenue-card">
              <h3>How Koreai Makes Money</h3>
              <ul>
                {revenueStreams.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section roadmap-section">
        <div className="container split">
          <SectionHeader
            eyebrow="Execution Roadmap"
            title="Build the emotional core first, then scale inventory and premium product."
            text="The development logic prioritizes the Dawn Deck, pavilion, first cabin, infrastructure backbone, and repeatable accommodation units."
          />

          <div className="timeline">
            {roadmap.map((item, index) => (
              <div className="timeline-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark investor-pathways">
        <div className="container split">
          <div>
            <p className="eyebrow">Investor Pathways</p>
            <h2>Flexible capital options matched to phased development.</h2>
            <p className="dark-copy">
              The indicative structure contemplates G$250M–300M in equity or strategic capital, with the balance funded
              through sponsor capital, staged debt, vendor terms, or partner financing.
            </p>
          </div>

          <div className="pathway-list">
            {investorPathways.map((item) => (
              <div key={item}>
                <Handshake size={22} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section leadership">
        <div className="container split">
          <SectionHeader
            eyebrow="Sponsor Platform"
            title="Builder-led execution with engineering, delivery, and business development capability."
            text="Koreai benefits from a sponsor platform with construction, procurement, logistics, governance, and project delivery experience in Guyana and Canada."
          />

          <div className="leadership-grid">
            <article>
              <Building2 size={30} />
              <h3>Brentnol L. Archer</h3>
              <p>Civil engineer / PQS / construction entrepreneur with 20+ years of experience across construction, infrastructure delivery, and commercial project management.</p>
            </article>
            <article>
              <CalendarCheck size={30} />
              <h3>Malaika A. Archer</h3>
              <p>Company Secretary and Business Development Director with experience in corporate administration, enterprise systems, compliance, procurement, and partnerships.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">Now Developing</p>
            <h2>Back a rare place-led asset before Guyana’s premium eco-retreat market matures.</h2>
          </div>
          <a className="button button-gold" href="#contact">Start Investor Conversation</a>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">Investor Contact</p>
            <h2>Request the investor package or schedule a site discussion.</h2>
            <p className="contact-intro">
              Use this page to convert serious investors, tourism partners, JV partners, lenders, and strategic collaborators
              into qualified conversations.
            </p>

            <div className="contact-list">
              <a href={`mailto:${EMAIL}`}><Mail size={21} /> {EMAIL}</a>
              <a href={`tel:${PHONE.replaceAll(" ", "")}`}><Phone size={21} /> {PHONE}</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><MessageCircle size={21} /> WhatsApp: {PHONE}</a>
              <p><MapPin size={21} /> Essequibo River region, near Bartica, Guyana</p>
              <a href="/koreai-investor-pitch-deck.pptx" download><Download size={21} /> Download investor pitch deck</a>
            </div>
          </div>

          <form className="contact-form" action="https://formspree.io/f/mykoznbp" method="POST">
            <div className="form-row">
              <label>
                Name
                <input name="name" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
            </div>

            <label>
              Investor / Partner Interest
              <select name="interest">
                <option>Investment discussion</option>
                <option>Joint venture / development partnership</option>
                <option>Hospitality or operating partner</option>
                <option>Lender / blended capital discussion</option>
                <option>Tourism / government / agency discussion</option>
                <option>Site visit or retreat inquiry</option>
              </select>
            </label>

            <label>
              Message
              <textarea name="message" placeholder="Tell us how you would like to connect." required />
            </label>

            <button type="submit" className="button button-gold submit-button">Request Investor Package</button>
            <p className="form-note">Replace the Formspree link with your live form endpoint before launch.</p>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Koreai Farms & Retreat. All rights reserved.</p>
          <p>koreaifarmretreat.com</p>
        </div>
      </footer>
    </main>
  );
}
