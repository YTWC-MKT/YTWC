import AddressLink from "@/components/AddressLink";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from "lucide-react";
import { toast, Toaster } from "sonner";
import Link from "@/components/Link";
import PageBreadcrumb from "../components/PageBreadcrumb";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import Seo from "../components/Seo";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { COMPANY, SERVICES, whatsappLink, mapsDirectionsLink, mapsEmbedSrc } from "../data/site";
import { faqSchema } from "../data/seo";
import { track } from "../lib/track";

const API = "/api";

const faqs = [
  { q: "How quickly do you respond?", a: "We reply to all enquiries within one business day, usually much sooner via WhatsApp." },
  { q: "How do I get a quote?", a: "Fill in the form with a short brief or message us on WhatsApp. We'll send a tailored quote within 24 hours." },
  { q: "Do you do site visits?", a: "Yes. For larger projects we're happy to visit your office or facility across Delhi NCR for a recce before the shoot." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", service: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [trap, setTrap] = useState("");
  const mountedAt = useRef(0);
  useEffect(() => { mountedAt.current = Date.now(); }, []);

  // GTM "Qualify Lead" tag listens for this when someone lands on the quote/contact page.
  useEffect(() => {
    track("quote_page_view");
  }, []);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.message) {
      toast.error("Please fill in your name, phone, email and message.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact.php`, { ...form, website_url: trap, elapsed_ms: Date.now() - mountedAt.current });
      track("form_submit", { form_name: "contact", service: form.service || "unspecified" });
      toast.success("Thank you! Your enquiry has been received. We'll respond within 24 hours.");
      setForm({ name: "", company: "", phone: "", email: "", service: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again or reach us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-[#0A0A0A] border border-white/15 px-4 py-3.5 text-white placeholder:text-white/30 focus:border-gold focus:outline-none transition-colors";

  return (
    <>
      <Toaster theme="dark" position="top-center" richColors />
      <Seo
        title="Contact YTWC | Video Production in Gurgaon, Delhi NCR"
        description="Contact YTWC in Sector 77, Gurugram for corporate video, photography, drone and marketing across Delhi NCR. Call +91 99904 33338 or get a quote in 24 hours."
        path="/contact"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
        schemas={[faqSchema(faqs)]}
      />
      <div className="h-20" />
      <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />

      <section className="py-16 md:py-24" data-testid="contact-section">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Get in Touch</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">Contact YTWC</h1>
          <p className="mt-5 text-white/60 text-lg max-w-2xl">Tell us about your project in Gurgaon or anywhere in Delhi NCR — we&rsquo;ll get back within 24 hours.</p>

          {/* Two rows x two columns: details | form, then map | FAQs */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mt-14">
            {/* 1. Our details */}
            <div className="bg-[#111111] border border-white/10 p-8 flex flex-col" data-testid="contact-details">
              <h2 className="font-serif text-2xl sm:text-3xl text-white mb-6">Our Details</h2>
              <div className="space-y-6 flex-1">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-gold mt-1 shrink-0" />
                  <div><p className="text-xs uppercase tracking-wider text-white/40 mb-1">Studio Address</p><p className="text-white/80"><AddressLink /></p></div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-gold mt-1 shrink-0" />
                  <div><p className="text-xs uppercase tracking-wider text-white/40 mb-1">Phone</p><p className="text-white/80"><a href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`} onClick={() => track("phone_click", { location: "contact" })} className="hover:text-gold">{COMPANY.phones[0]}</a></p></div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-gold mt-1 shrink-0" />
                  <div><p className="text-xs uppercase tracking-wider text-white/40 mb-1">Email</p><p className="text-white/80"><a href={`mailto:${COMPANY.email}`} className="hover:text-gold">{COMPANY.email}</a></p></div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-gold mt-1 shrink-0" />
                  <div><p className="text-xs uppercase tracking-wider text-white/40 mb-1">Business Hours</p><p className="text-white/80">{COMPANY.hours}</p></div>
                </div>
              </div>
              <a href={whatsappLink()} onClick={() => track("whatsapp_click", { location: "contact" })} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-btn" className="mt-8 self-start inline-flex items-center gap-2 bg-whatsapp text-white font-semibold px-6 py-3.5 uppercase tracking-widest text-xs hover:bg-whatsapp-hover transition-colors">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>

            {/* 2. Contact form */}
            <form onSubmit={submit} data-testid="contact-form" className="bg-[#111111] border border-white/10 p-8 space-y-5">
              <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                <label>Leave this field empty<input type="text" name="website_url" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-white">Send Us an Enquiry</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <input data-testid="input-name" className={inputCls} placeholder="Name *" value={form.name} onChange={(e) => update("name", e.target.value)} />
                <input data-testid="input-company" className={inputCls} placeholder="Company" value={form.company} onChange={(e) => update("company", e.target.value)} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <input data-testid="input-phone" className={inputCls} placeholder="Phone *" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                <input data-testid="input-email" type="email" className={inputCls} placeholder="Email *" value={form.email} onChange={(e) => update("email", e.target.value)} />
              </div>
              <Select value={form.service} onValueChange={(v) => update("service", v)}>
                <SelectTrigger data-testid="select-service" className={`${inputCls} h-auto rounded-none`}>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent className="bg-[#111111] border-white/15 text-white">
                  {SERVICES.map((s) => (
                    <SelectItem key={s.slug} value={s.title} data-testid={`service-option-${s.slug}`} className="focus:bg-gold focus:text-black">{s.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <textarea data-testid="input-message" rows={5} className={inputCls} placeholder="Tell us about your project *" value={form.message} onChange={(e) => update("message", e.target.value)} />
              <button type="submit" disabled={loading} data-testid="submit-contact" className="w-full bg-gold text-black font-semibold px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold-hover transition-colors disabled:opacity-60">
                {loading ? "Sending…" : "Submit Enquiry"}
              </button>
              <p className="text-xs text-white/40 text-center">
                By submitting this form, you agree to our{" "}
                <Link to="/privacy-policy" className="text-gold hover:underline">Privacy Policy</Link>.
              </p>
            </form>

            {/* 3. Map */}
            <div className="relative min-h-[380px] bg-[#111111] border border-white/10 overflow-hidden" data-testid="contact-map">
              <iframe
                title="YTWC Studio location — Sector 77, Gurugram"
                src={mapsEmbedSrc()}
                className="absolute inset-0 w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={mapsDirectionsLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-directions-btn"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-gold text-black font-semibold px-4 py-2.5 text-xs uppercase tracking-widest hover:bg-gold-hover transition-colors shadow-lg"
              >
                <Navigation className="w-4 h-4" /> Get Directions
              </a>
            </div>

            {/* 4. FAQs */}
            <div className="bg-[#111111] border border-white/10 p-8" data-testid="contact-faqs">
              <h2 className="font-serif text-2xl sm:text-3xl text-white mb-2">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full" data-testid="faq-accordion">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-b border-white/10 last:border-b-0">
                    <AccordionTrigger data-testid={`faq-trigger-${i}`} className="text-left font-sans text-base text-white hover:text-gold hover:no-underline py-5">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-white/60 text-base leading-relaxed pb-5">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
