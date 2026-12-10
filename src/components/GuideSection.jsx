import Link from "@/components/Link";

// Long-form body copy for service and industry pages. Keeps each page's unique,
// keyword-relevant content out of the shared page templates.
export default function GuideSection({ guide, testid = "guide-section" }) {
  if (!guide) return null;
  return (
    <section className="py-16 md:py-24" data-testid={testid}>
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h2 className="font-serif text-3xl sm:text-4xl text-white mb-10">{guide.title}</h2>
        <div className="space-y-10">
          {guide.sections.map((s) => (
            <div key={s.h}>
              <h3 className="font-serif text-2xl text-white mb-4">{s.h}</h3>
              {s.p?.map((para, i) => (
                <p key={i} className="text-white/70 text-lg leading-relaxed mb-4">{para}</p>
              ))}
              {s.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-white/70 text-lg leading-relaxed">
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
        {guide.links?.length > 0 && (
          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Related reading</p>
            <ul className="space-y-2">
              {guide.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-gold hover:underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
