import AddressLink from "@/components/AddressLink";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { MapPin, Clock, Sparkles } from "lucide-react";
import { toast, Toaster } from "sonner";
import Link from "@/components/Link";
import PageBreadcrumb from "../components/PageBreadcrumb";
import Seo from "../components/Seo";
import { track } from "../lib/track";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

const API = "/api";

const roles = [
  { title: "Video Editor", type: "Full-time · Gurgaon", desc: "Cut story-first corporate and ad films with strong pacing and grade." },
  { title: "Cameraman/Photographer", type: "Full-time · Gurgaon", desc: "Shoot corporate, industrial and product photography plus video shoots across NCR. Handle camera, lighting and framing on location and in our studio." },
  { title: "Social Media Executive", type: "Full-time · Gurgaon", desc: "Create and schedule posts and reels, manage brand social accounts day to day and track engagement." },
  { title: "Performance Marketer", type: "Full-time · Gurgaon", desc: "Run Meta & Google campaigns with a focus on measurable ROI." },
  { title: "Camera Assistant", type: "Full-time · Gurgaon", desc: "Support the camera crew on shoots — set up cameras, lenses, lighting and batteries, and keep the kit organised." },
  { title: "Office Assistant", type: "Full-time · Gurgaon", desc: "Keep the studio office running — front desk, coordination, documents and day-to-day support for the team." },
  { title: "Cameraman/Cinematographer", type: "Full-time · Gurgaon", desc: "Shoot corporate, industrial and ad films across NCR — camera, lighting and framing, on location and in our studio.", closed: true },
  { title: "Social Media Manager", type: "Full-time · Gurgaon", desc: "Plan content calendars, run brand social accounts and report on growth and engagement.", closed: true },
];

const openRoles = roles.filter((r) => !r.closed);

const culture = [
  "Work with our own studio, gear and in-house crew — no rental delays.",
  "Ship real projects for real brands across Delhi NCR.",
  "A team that values craft, ownership and fast learning.",
];

export default function Careers() {
  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Careers" }];
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState(null);
  const [trap, setTrap] = useState("");
  const mountedAt = useRef(0);
  useEffect(() => { mountedAt.current = Date.now(); }, []);
  const [fileKey, setFileKey] = useState(0);
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill in your name, email and phone.");
      return;
    }
    if (!resume) {
      toast.error("Please attach your resume (PDF, DOC or DOCX).");
      return;
    }
    const ext = resume.name.split(".").pop().toLowerCase();
    if (!["pdf", "doc", "docx"].includes(ext)) {
      toast.error("Your resume must be a PDF, DOC or DOCX file.");
      return;
    }
    if (resume.size > 5 * 1024 * 1024) {
      toast.error("Your resume is larger than 5 MB. Please attach a smaller file.");
      return;
    }
    setLoading(true);
    try {
      const body = new FormData();
      body.append("name", form.name);
      body.append("email", form.email);
      body.append("phone", form.phone);
      body.append("company", "");
      body.append("service", `Careers: ${form.role || "General"}`);
      body.append("message", form.message || "Job application");
      body.append("resume", resume);
      body.append("website_url", trap);
      body.append("elapsed_ms", String(Date.now() - mountedAt.current));
      await axios.post(`${API}/contact.php`, body);
      track("job_application", { role: form.role || "General" });
      toast.success("Application received! Our team will be in touch.");
      setForm({ name: "", email: "", phone: "", role: "", message: "" });
      setResume(null);
      setFileKey((k) => k + 1);
    } catch {
      toast.error("Something went wrong. Please try again or email connect@ytwc.in.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-[#0A0A0A] border border-white/15 px-4 py-3.5 text-white placeholder:text-white/30 focus:border-gold focus:outline-none transition-colors";

  return (
    <>
      <Toaster theme="dark" position="top-center" richColors />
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
              <div key={r.title} className={`bg-[#111111] border border-white/10 p-8 transition-colors ${r.closed ? "opacity-60" : "hover:border-gold/40"}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-sans text-lg font-medium text-white">{r.title}</h3>
                  {r.closed && <span className="shrink-0 text-[10px] uppercase tracking-widest border border-white/30 text-white/70 px-2 py-1">Closed</span>}
                </div>
                <p className={`text-xs uppercase tracking-wider mt-1 mb-4 ${r.closed ? "text-white/50" : "text-gold"}`}>{r.type}</p>
                <p className="text-sm text-white/60 leading-relaxed">{r.desc}</p>
                {r.closed && <p className="text-sm text-white/80 mt-4">This position is closed for now. We'll post here when it opens again.</p>}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mt-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">Apply Now</h2>
              <form onSubmit={submit} data-testid="careers-form" className="space-y-5">
                <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                  <label>Leave this field empty<input type="text" name="website_url" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
                </div>
                <input data-testid="careers-name" className={inputCls} placeholder="Full name *" value={form.name} onChange={(e) => update("name", e.target.value)} />
                <div className="grid sm:grid-cols-2 gap-5">
                  <input data-testid="careers-email" type="email" className={inputCls} placeholder="Email *" value={form.email} onChange={(e) => update("email", e.target.value)} />
                  <input data-testid="careers-phone" className={inputCls} placeholder="Phone *" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </div>
                <Select value={form.role} onValueChange={(v) => update("role", v)}>
                  <SelectTrigger data-testid="careers-role" className={`${inputCls} h-auto rounded-none`}><SelectValue placeholder="Role you're applying for" /></SelectTrigger>
                  <SelectContent className="bg-[#111111] border-white/15 text-white">
                    {openRoles.map((r) => (<SelectItem key={r.title} value={r.title} className="focus:bg-gold focus:text-black">{r.title}</SelectItem>))}
                  </SelectContent>
                </Select>
                <div>
                  <label htmlFor="careers-resume" className="block text-xs uppercase tracking-wider text-white/50 mb-2">Resume * <span className="normal-case tracking-normal text-white/30">(PDF, DOC or DOCX, up to 5 MB)</span></label>
                  <input
                    key={fileKey}
                    id="careers-resume"
                    data-testid="careers-resume"
                    type="file"
                    required
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={(e) => setResume(e.target.files?.[0] || null)}
                    className="block w-full text-sm text-white/70 file:mr-4 file:border-0 file:bg-gold file:text-black file:font-semibold file:uppercase file:tracking-widest file:text-xs file:px-5 file:py-3 file:cursor-pointer bg-[#0A0A0A] border border-white/15 focus:border-gold focus:outline-none"
                  />
                </div>
                <textarea data-testid="careers-message" rows={4} className={inputCls} placeholder="Portfolio link & a line about you" value={form.message} onChange={(e) => update("message", e.target.value)} />
                <button type="submit" disabled={loading} data-testid="careers-submit" className="w-full bg-gold text-black font-semibold px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold-hover transition-colors disabled:opacity-60">{loading ? "Sending…" : "Submit Application"}</button>
                <p className="text-xs text-white/40 text-center">
                  By submitting this form, you agree to our{" "}
                  <Link to="/privacy-policy" className="text-gold hover:underline">Privacy Policy</Link>.
                </p>
              </form>
            </div>
            <div className="bg-[#111111] border border-white/10 p-8 space-y-5 h-fit">
              <p className="text-white/70 leading-relaxed">Prefer email? Send your CV and portfolio to <a href="mailto:connect@ytwc.in" className="text-gold hover:underline">connect@ytwc.in</a>.</p>
              <p className="flex items-start gap-3 text-white/80"><MapPin className="w-5 h-5 text-gold mt-1 shrink-0" /><AddressLink /></p>
              <p className="flex items-start gap-3 text-white/80"><Clock className="w-5 h-5 text-gold mt-1 shrink-0" />Mon – Sat · 10:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
