import Link from "@/components/Link";
import { ArrowRight } from "lucide-react";
import PageBreadcrumb from "../components/PageBreadcrumb";
import CTABand from "../components/CTABand";
import FaqAccordion from "../components/FaqAccordion";
import Seo from "../components/Seo";
import { CTAPair } from "../components/CTAButtons";
import { HUBS } from "../data/hubs";
import { faqSchema } from "../data/seo";
import { unsplashSrcSet } from "../lib/img";

export default function HubPage({ hubKey }) {
  const hub = HUBS[hubKey];
  const breadcrumbs = [{ label: "Home", to: "/" }, { label: hub.breadcrumb }];

  return (
    <>
      <Seo title={hub.meta.title} description={hub.meta.description} path={hub.path} breadcrumbs={breadcrumbs} schemas={[faqSchema(hub.faqs)]} />
      <div className="h-20" />
      <PageBreadcrumb items={breadcrumbs} />

      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden" data-testid="hub-hero">
        <img src={hub.heroImg} srcSet={unsplashSrcSet(hub.heroImg)} sizes="100vw" alt={hub.heroAlt} loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/60" />
        <div className="relative max-w-4xl mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-6">{hub.eyebrow}</p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-tight text-white">{hub.h1}</h1>
          <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-2xl">{hub.subline}</p>
          <CTAPair className="mt-9" prefix="hub-hero-" />
        </div>
      </section>

      {/* Intro + cards */}
      <section className="py-16 md:py-24" data-testid="hub-cards">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="text-white/60 text-lg max-w-3xl mb-12">{hub.intro}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hub.cards.map((c) => (
              <Link key={c.slug} to={`/services/${c.slug}`} data-testid={`hub-card-${c.slug}`} className="group bg-[#111111] border border-white/10 p-8 hover:border-gold/40 transition-colors">
                <h2 className="font-serif text-2xl text-white mb-3 group-hover:text-gold transition-colors">{c.title}</h2>
                <p className="text-sm text-white/60 leading-relaxed mb-5">{c.desc}</p>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gold">Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            ))}
          </div>

          {hub.relatedHub && (
            <div className="mt-12">
              <Link to={hub.relatedHub.to} className="inline-flex items-center gap-2 border border-white/20 text-white px-7 py-4 uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-colors">
                Explore {hub.relatedHub.title} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {hub.sections && hub.sections.map((sec, i) => (
        <section key={sec.id} id={sec.id} className={`py-16 md:py-20 ${i % 2 ? "bg-[#111111] border-y border-white/10" : ""}`} data-testid={`hub-section-${sec.id}`}>
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">{sec.title}</h2>
            <p className="text-white/70 text-lg leading-relaxed mb-6">{sec.body}</p>
            <ul className="space-y-2 text-white/70">
              {sec.bullets.map((b) => (<li key={b} className="flex gap-3"><span className="text-gold">—</span>{b}</li>))}
            </ul>
          </div>
        </section>
      ))}

      {hub.areas && (
        <section className="py-16 md:py-24 bg-[#111111] border-y border-white/10" data-testid="hub-areas">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">{hub.areas.title}</h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">{hub.areas.body}</p>
            <div className="flex flex-wrap gap-3">
              {hub.areas.links.map((l) => (
                <Link key={l.to} to={l.to} className="border border-white/20 text-white px-5 py-3 uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-colors">{l.label}</Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqAccordion faqs={hub.faqs} />
      <CTABand prefix="hub-cta-" />
    </>
  );
}
