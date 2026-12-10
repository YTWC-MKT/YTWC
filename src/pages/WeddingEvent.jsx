import { ExternalLink } from "lucide-react";
import Link from "@/components/Link";
import PageBreadcrumb from "../components/PageBreadcrumb";
import FaqAccordion from "../components/FaqAccordion";
import Seo from "../components/Seo";
import { faqSchema } from "../data/seo";
import { track } from "../lib/track";

const EPS_URL = "https://elegantphotostudio.in/?utm_source=ytwc.in&utm_medium=referral&utm_campaign=wedding-event";

const faqs = [
  { q: "Does YTWC shoot weddings and private events?", a: "Weddings, pre-wedding shoots and private celebrations are handled by our sister brand, Elegant Photo Studio, in Sector 77, Gurugram. Corporate events, conferences and launches are handled by YTWC." },
  { q: "Where is Elegant Photo Studio?", a: "Elegant Photo Studio is in Sector 77, Gurugram, and works across Gurgaon and Delhi NCR." },
  { q: "How do I enquire about a wedding or party videographer?", a: "Visit the Elegant Photo Studio website to see their work and get in touch. For corporate events, contact YTWC for a quote." },
];

export default function WeddingEvent() {
  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Our Brands", to: "/our-brands" }, { label: "Wedding & Event Videography" }];
  return (
    <>
      <Seo
        title="Wedding & Event Videography in Gurgaon | Elegant Photo Studio | YTWC Group"
        description="Wedding videography, pre-wedding shoots and event videography in Gurgaon and Delhi NCR, by Elegant Photo Studio, the weddings and events brand of the YTWC group."
        path="/wedding-event-videography"
        breadcrumbs={breadcrumbs}
        schemas={[faqSchema(faqs)]}
      />
      <div className="h-20" />
      <PageBreadcrumb items={breadcrumbs} />

      <section className="py-16 md:py-24" data-testid="wedding-event">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Weddings & Events</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white">Wedding & Event Videography in Gurgaon &amp; Delhi NCR</h1>
          <p className="mt-6 text-white/65 text-lg leading-relaxed">
            Wedding films, pre-wedding shoots and private celebrations are handled by our sister brand, <span className="text-white">Elegant Photo Studio</span>, based in Sector 77, Gurugram.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs uppercase tracking-wider text-white/70">
            {["Wedding films", "Pre-wedding shoots", "Birthdays & private events"].map((t) => (
              <span key={t} className="border border-white/15 px-4 py-2">{t}</span>
            ))}
          </div>
          <a
            href={EPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("eps_click", { location: "wedding-event-page" })}
            data-testid="eps-link"
            className="mt-10 inline-flex items-center gap-2 bg-gold text-black font-semibold px-8 py-4 uppercase tracking-widest text-xs hover:bg-gold-hover transition-colors"
          >
            Visit Elegant Photo Studio <ExternalLink className="w-4 h-4" />
          </a>
          <p className="mt-8 text-sm text-white/45">
            Planning a corporate event instead? See our{" "}
            <Link to="/services/corporate-event-photography-videography" className="text-gold hover:underline">corporate event videography</Link>.
          </p>
        </div>
      </section>

      <FaqAccordion faqs={faqs} title="Questions" />
    </>
  );
}
