import { toast } from "sonner";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/Reveal";
import { PaperPlaneTilt, ArrowRight } from "@phosphor-icons/react";

// ---------- Editorial Marquee Ribbon ----------
export function Marquee() {
  const items = [
    "Schengen Visas", "Study Abroad", "Work Permits", "Document Review",
    "Interview Prep", "Europe Immigration", "Travel Planning",
  ];
  const row = [...items, ...items];
  return (
    <section className="py-14 border-y border-slate-200 bg-brand-light/40 overflow-hidden" data-testid="marquee-section">
      <div className="flex whitespace-nowrap animate-marquee">
        {row.map((t, i) => (
          <span key={i} className="mx-8 font-serif text-4xl md:text-5xl text-brand/25 flex items-center gap-8">
            {t} <span className="text-brand-gold text-2xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

// ---------- Newsletter (visual only) ----------
export function Newsletter() {
  const [email, setEmail] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thanks for subscribing! We'll keep you updated.");
    setEmail("");
  };
  return (
    <section className="py-24 px-6 md:px-12" data-testid="newsletter-section">
      <div className="max-w-5xl mx-auto rounded-3xl bg-brand-dark px-8 md:px-16 py-16 text-center relative overflow-hidden grain">
        <Reveal>
          <p className="overline text-brand-gold mb-4">Stay Informed</p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-white leading-tight">
            Immigration updates, straight to your inbox
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Join the newsletter for the latest visa news, honest guidance and practical tips for life in Europe.
          </p>
          <form onSubmit={submit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              data-testid="newsletter-email-input"
              className="h-12 rounded-full bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus-visible:ring-brand-gold px-5"
            />
            <Button type="submit" data-testid="newsletter-submit-btn"
              className="h-12 rounded-full bg-white text-brand-navy hover:bg-brand-gold hover:text-white px-6 font-semibold">
              Subscribe <PaperPlaneTilt size={18} className="ml-1" />
            </Button>
          </form>
          <p className="text-xs text-slate-500 mt-4">No spam. Unsubscribe anytime.</p>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- FAQ ----------
export function FAQSection({ faqs, title = "Frequently Asked Questions", subtitle }) {
  return (
    <section className="py-24 px-6 md:px-12" data-testid="faq-section">
      <div className="max-w-4xl mx-auto">
        <Reveal className="text-center mb-12">
          <p className="overline text-brand mb-3">FAQ</p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-brand-navy">{title}</h2>
          {subtitle && <p className="text-slate-600 mt-4">{subtitle}</p>}
        </Reveal>
        <Reveal>
          <Accordion type="single" collapsible className="space-y-4" data-testid="faq-accordion">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                data-testid={`faq-item-${i}`}
                className="border border-slate-200 rounded-2xl px-6 bg-white data-[state=open]:border-brand/30 data-[state=open]:shadow-[0_20px_40px_rgba(10,77,156,0.06)] transition-colors"
              >
                <AccordionTrigger className="text-left font-sans font-semibold text-brand-navy hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- Call To Action ----------
export function CTASection() {
  return (
    <section className="py-24 px-6 md:px-12" data-testid="cta-section">
      <div className="max-w-6xl mx-auto rounded-3xl border border-slate-200 bg-white p-10 md:p-16 shadow-[0_20px_40px_rgba(10,77,156,0.05)] flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <p className="overline text-brand mb-3">Ready when you are</p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-brand-navy max-w-xl leading-tight">
            Let&apos;s talk about your immigration journey
          </h2>
          <p className="text-slate-600 mt-3 max-w-lg">
            Book a personal consultation and get honest, tailored guidance for your situation.
          </p>
        </div>
        <Link to="/booking" data-testid="cta-book-btn" className="shrink-0">
          <Button className="rounded-full bg-brand hover:bg-brand-hover text-white h-14 px-8 text-base group">
            Book Consultation
            <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </section>
  );
}

// ---------- Inner page header ----------
export function PageHeader({ overline, title, description, children }) {
  return (
    <section className="pt-36 pb-16 px-6 md:px-12 bg-brand-light/40 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        {children}
        <Reveal>
          <p className="overline text-brand mb-4 mt-6">{overline}</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-brand-navy leading-[1.05] max-w-4xl">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-slate-600 mt-6 max-w-2xl leading-relaxed">{description}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
