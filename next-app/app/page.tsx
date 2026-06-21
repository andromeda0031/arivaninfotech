'use client';

import { useEffect, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

import { PoemAnimation } from "@/components/ui/3d-animation";

const HERO_WORDS = {
  poemHTML: `
    <p>Welcome to <span>Arivan Infotech</span> Welcome to <span>Arivan Infotech</span> Welcome to <span>Arivan Infotech</span> </p>
  `,
  backgroundImageUrl: "https://i.ibb.co/q3XSxR9W/20250831-120144.jpg",
};

const floorLinks = [
  { label: "About us", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const portfolio = [
  {
    title: "Signal House",
    type: "Brand system",
    detail: "A cinematic identity and product launch for a private analytics studio.",
  },
  {
    title: "Northline",
    type: "Web experience",
    detail: "A high-speed editorial storefront with motion-led product storytelling.",
  },
  {
    title: "Vanta Rooms",
    type: "Digital campaign",
    detail: "A conversion-focused campaign language for a hospitality group.",
  },
];

const testimonials = [
  {
    quote: "Arivan made our site feel expensive without making it loud. The work finally matched the standard of the company.",
    name: "Mira Shah",
    role: "Founder, Signal House",
  },
  {
    quote: "They understood the mood before the sitemap. That changed everything about how our launch landed.",
    name: "Dev Iyer",
    role: "Creative Director, Northline",
  },
];

export default function Page() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1550);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="site-shell">
      <div className={`arivan-loader ${loading ? "is-visible" : ""}`} aria-hidden={!loading}>
        <div className="loader-mark">ARIVAN</div>
        <div className="loader-line" />
      </div>

      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand" href="#hero">Arivan</a>
        <span>Digital studio</span>
      </nav>

      <section id="hero" className="hero-wrap">
        <PoemAnimation
          poemHTML={HERO_WORDS.poemHTML}
          backgroundImageUrl={HERO_WORDS.backgroundImageUrl}
          floorLinks={floorLinks}
        />
      </section>

      <section id="about" className="section about-section">
        <div className="section-label">About us</div>
        <div className="about-grid">
          <h2>We design the room your brand walks into before anyone reads a line of copy.</h2>
          <div className="about-copy">
            <p>
              Arivan is a small studio working across identity, websites, launch systems, and interactive campaigns. We keep the work sharp: fewer templates, stronger atmosphere, cleaner execution.
            </p>
            <p>
              The style is cinematic but usable, motion-led but fast, polished without becoming generic. Every page has to earn attention and still make the next action obvious.
            </p>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section portfolio-section">
        <div className="section-heading">
          <div className="section-label">Portfolio</div>
          <h2>Selected projects shaped for presence, clarity, and momentum.</h2>
        </div>
        <div className="work-list">
          {portfolio.map((item, index) => (
            <article className="work-item" key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.type}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="section testimonials-section">
        <div className="section-label">Testimonials</div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <figure className="testimonial" key={item.name}>
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div>
          <div className="section-label">Contact us</div>
          <h2>Bring the raw idea. We will shape the atmosphere, system, and launch path.</h2>
        </div>
        <div className="contact-panel">
          <a href="mailto:hello@arivan.studio">
            <Mail size={18} />
            hello@arivan.studio
          </a>
          <a href="tel:+919876543210">
            <Phone size={18} />
            +91 98765 43210
          </a>
          <span>
            <MapPin size={18} />
            Mumbai / Remote worldwide
          </span>
        </div>
      </section>

      <footer className="site-footer">
        <span>Arivan</span>
        <span>Strategy / Identity / Web / Campaigns</span>
        <a href="#hero">Back to top</a>
      </footer>
    </main>
  );
}
