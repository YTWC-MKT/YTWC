import AddressLink from "@/components/AddressLink";
import { MapPin, Clock, Sparkles, ExternalLink } from "lucide-react";
import Link from "@/components/Link";
import PageBreadcrumb from "../components/PageBreadcrumb";
import Seo from "../components/Seo";
import { track } from "../lib/track";

// Applications are collected in a Google Form (resume upload included).
const APPLICATION_FORM_URL = "https://forms.gle/6HF7VGxiwYF3FWoCA";

const roles = [
  { title: "Video Editor", type: "Full-time · Gurgaon", desc: "Cut story-first corporate and ad films with strong pacing and grade." },
  { title: "Cameraman/Photographer", type: "Full-time · Gurgaon", desc: "Shoot corporate, industrial and product photography plus video shoots across NCR. Handle camera, lighting and framing on location and in our studio." },
  { title: "Social Media Executive", type: "Full-time · Gurgaon", desc: "Create and schedule posts and reels, manage brand social accounts day to day and track engagement." },
  { title: "Performance Marketer", type: "Full-time · Gurgaon", desc: "Run Meta & Google campaigns with a focus on measurable ROI." },
  { title: "Camera Assistant", type: "Full-time · Gurgaon", desc: "Support the camera crew on shoots — set up cameras, lenses, lighting and batteries, and keep the kit organised." },
  { title: "Office Assistant", type: "Full-time · Gurgaon", desc: "Keep the studio office running — front desk, coordination, documents and day-to-day support for the team." },
];

const culture = [
  "Work with our own studio, gear and in-house crew — no rental delays.",
  "Ship real projects for real brands across Delhi NCR.",
  "A team that values craft, ownership and fast learning.",
];

export default function Careers() {
  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Careers" }];

  return (
    <>
      <Seo title="Careers at YTWC | Production & Marketing Jobs Gurgaon" description="Join YTWC — a production house and marketing agency in Gurgaon. Open roles for video editors, cameramen and photographers, camera assistants, social media executives, performance marketers and office assistants in Gurgaon." path="/careers" breadcrumbs={breadcrumbs} />
      <div className="h-20" />
      <PageBreadcrumb items={breadcrumbs} />

      <section className="py-16 md:py-24" data-testid="careers-page">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Join the Team</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">Careers at YTWC</h1>
          <p className="mt-5 text-white/60 text-lg max-w-2xl">We're building the production house Fortune-500 marketing heads hire — from our studio in Sector 77, Gurgaon. If you love craft and moving fast, we'd love to meet you.</p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {culture.map((c) => (
              <div key={c} className="bg-[#111111] border border-white/10 p-6 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-gold shrink-0 mt-1" />
                <p className="text-white/70 text-sm leading-relaxed">{c}</p>
              </div>
            ))}
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-white mt-16 mb-8">Open Roles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((r) => (
              <div key={r.title} className="bg-[#111111] border border-white/10 p-8 hover:border-gold/40 transition-colors">
                <h3 className="font-sans text-lg font-medium text-white">{r.title}</h3>
                <p className="text-xs uppercase tracking-wider text-gold mt-1 mb-4">{r.type}</p>
                <p className="text-sm text-white/60 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mt-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">Apply Now</h2>
              <div className="bg-[#111111] border border-white/10 p-8 space-y-5" data-testid="careers-apply">
                <p className="text-white/70 leading-relaxed">Fill in our short job application form and attach your resume and portfolio. Our team reviews every application and will be in touch if there is a fit.</p>
                <a
                  href={APPLICATION_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("careers_form_click")}
                  data-testid="careers-apply-link"
                  className="inline-flex w-full items-center justify-center gap-2 bg-gold text-black font-semibold px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold-hover transition-colors"
                >
                  Apply via our job application form <ExternalLink className="w-4 h-4" />
                </a>
                <p className="text-xs text-white/40">
                  By applying, you agree to our{" "}
                  <Link to="/privacy-policy" className="text-gold hover:underline">Privacy Policy</Link>.
                </p>
              </div>
            </div>
            <div className="bg-[#111111] border border-white/10 p-8 space-y-5 h-fit">
              <p className="flex items-start gap-3 text-white/80"><MapPin className="w-5 h-5 text-gold mt-1 shrink-0" /><AddressLink /></p>
              <p className="flex items-start gap-3 text-white/80"><Clock className="w-5 h-5 text-gold mt-1 shrink-0" />Mon – Sat · 10:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
