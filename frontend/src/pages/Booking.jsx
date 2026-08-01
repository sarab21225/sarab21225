import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, Star, CreditCard, Clock, Info } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { StaggerGroup, staggerItem, Reveal } from "@/components/Reveal";
import { PageHeader, FAQSection } from "@/components/SharedSections";
import { packages, faqs } from "@/data/content";

export default function Booking() {
  const [selectedPkg, setSelectedPkg] = useState(packages[1].name);
  const [date, setDate] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", notes: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !date) {
      toast.error("Please fill your name, email and pick a date.");
      return;
    }
    toast.success("Request received! We'll be in touch to confirm your consultation.");
    setForm({ name: "", email: "", notes: "" });
    setDate(null);
  };

  return (
    <>
      <SEO title="Book a Consultation" path="/booking"
        description="Book a one-to-one immigration consultation. Choose a 30-minute, 60-minute or premium guidance package." />
      <PageHeader
        overline="Consultation Booking"
        title="Book your personal consultation"
        description="Choose a package, pick a preferred time, and get honest, tailored guidance for your situation.">
        <Breadcrumbs items={[{ label: "Booking" }]} />
      </PageHeader>

      {/* Packages */}
      <section className="py-24 px-6 md:px-12" data-testid="packages-section">
        <div className="max-w-7xl mx-auto">
          <StaggerGroup className="grid md:grid-cols-3 gap-6">
            {packages.map((p) => (
              <motion.div key={p.name} variants={staggerItem}>
                <button
                  onClick={() => setSelectedPkg(p.name)}
                  data-testid={`package-${p.name.toLowerCase().replace(/\s/g, "-")}`}
                  className={`relative w-full text-left h-full rounded-2xl border p-8 transition-[transform,box-shadow,border-color] duration-300 ${
                    selectedPkg === p.name
                      ? "border-brand shadow-[0_20px_40px_rgba(10,77,156,0.12)] -translate-y-1 bg-white"
                      : "border-slate-200 bg-white hover:border-brand/30"
                  } ${p.featured ? "ring-1 ring-brand/20" : ""}`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-8 inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-brand-gold text-white">
                      <Star size={12} weight="fill" /> Most Popular
                    </span>
                  )}
                  <div className="flex items-center gap-2 text-brand">
                    <Clock size={18} />
                    <span className="text-sm font-semibold">{p.duration}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-brand-navy mt-3">{p.name}</h3>
                  <p className="text-slate-500 text-sm mt-1">{p.tagline}</p>
                  <p className="font-serif text-4xl font-semibold text-brand-navy mt-5">{p.price}</p>
                  <ul className="mt-6 space-y-3">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check size={16} weight="bold" className="text-brand shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <span className={`mt-6 inline-block text-sm font-semibold ${selectedPkg === p.name ? "text-brand" : "text-slate-400"}`}>
                    {selectedPkg === p.name ? "✓ Selected" : "Select package"}
                  </span>
                </button>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Booking form */}
      <section className="pb-24 px-6 md:px-12" data-testid="booking-form-section">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">
          <Reveal className="rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="font-serif text-2xl text-brand-navy mb-2">Pick a preferred date</h2>
            <p className="text-sm text-slate-500 mb-6">Calendar placeholder — final time confirmed by email.</p>
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                className="rounded-xl border border-slate-200"
                data-testid="booking-calendar"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-8 space-y-5" data-testid="booking-form">
              <div>
                <Label htmlFor="pkg" className="text-brand-navy">Package</Label>
                <Select value={selectedPkg} onValueChange={setSelectedPkg}>
                  <SelectTrigger id="pkg" data-testid="booking-package-select" className="mt-2 h-12 rounded-xl border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {packages.map((p) => (
                      <SelectItem key={p.name} value={p.name}>{p.name} — {p.duration}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="name" className="text-brand-navy">Full name</Label>
                <Input id="name" data-testid="booking-name-input" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name" className="mt-2 h-12 rounded-xl border-slate-200 focus-visible:ring-brand" />
              </div>
              <div>
                <Label htmlFor="email" className="text-brand-navy">Email</Label>
                <Input id="email" type="email" data-testid="booking-email-input" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com" className="mt-2 h-12 rounded-xl border-slate-200 focus-visible:ring-brand" />
              </div>
              <div>
                <Label htmlFor="notes" className="text-brand-navy">Tell us about your situation</Label>
                <Textarea id="notes" data-testid="booking-notes-input" value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Which visa or country are you interested in?" rows={4}
                  className="mt-2 rounded-xl border-slate-200 focus-visible:ring-brand" />
              </div>

              <div className="rounded-xl bg-brand-light/60 border border-brand/10 p-4 flex items-start gap-3">
                <CreditCard size={20} className="text-brand shrink-0 mt-0.5" />
                <p className="text-sm text-slate-600">
                  <strong className="text-brand-navy">Payment placeholder.</strong> Secure online
                  payment is coming soon. For now, submit your request and we&apos;ll confirm by email.
                </p>
              </div>

              <Button type="submit" data-testid="booking-submit-btn"
                className="w-full rounded-full bg-brand hover:bg-brand-hover text-white h-14 text-base">
                Request Consultation
              </Button>
              <p className="text-xs text-slate-400 flex items-start gap-1.5">
                <Info size={14} className="shrink-0 mt-0.5" />
                We are not affiliated with any government or embassy. Information & consultation only.
              </p>
            </form>
          </Reveal>
        </div>
      </section>

      <FAQSection faqs={faqs} title="Booking questions" />
    </>
  );
}
