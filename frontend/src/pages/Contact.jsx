import { useState } from "react";
import { toast } from "sonner";
import {
  EnvelopeSimple, WhatsappLogo, YoutubeLogo, InstagramLogo, TiktokLogo, Clock, MapPin,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/SharedSections";
import { site } from "@/data/content";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    toast.success("Thanks for reaching out! We'll reply as soon as possible.");
    setForm({ name: "", email: "", message: "" });
  };

  const channels = [
    { icon: EnvelopeSimple, label: "Email", value: site.email, href: `mailto:${site.email}`, testid: "contact-email" },
    { icon: WhatsappLogo, label: "WhatsApp", value: site.whatsapp, href: site.whatsappLink, testid: "contact-whatsapp" },
    { icon: YoutubeLogo, label: "YouTube", value: site.youtubeHandle, href: site.youtube, testid: "contact-youtube" },
    { icon: InstagramLogo, label: "Instagram", value: site.instagramHandle, href: site.instagram, testid: "contact-instagram" },
    { icon: TiktokLogo, label: "TikTok", value: site.tiktokHandle, href: site.tiktok, testid: "contact-tiktok" },
  ];

  return (
    <>
      <SEO title="Contact" path="/contact"
        description="Get in touch with Travel with MrSingh via email, WhatsApp or social media for immigration information and consultation." />
      <PageHeader
        overline="Get In Touch"
        title="Let's start the conversation"
        description="Questions, consultation requests or collaboration — reach out through any channel below.">
        <Breadcrumbs items={[{ label: "Contact" }]} />
      </PageHeader>

      <section className="py-24 px-6 md:px-12" data-testid="contact-section">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-8" data-testid="contact-form">
              <h2 className="font-serif text-2xl text-brand-navy mb-6">Send a message</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="cname" className="text-brand-navy">Name</Label>
                  <Input id="cname" data-testid="contact-name-input" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name" className="mt-2 h-12 rounded-xl border-slate-200 focus-visible:ring-brand" />
                </div>
                <div>
                  <Label htmlFor="cemail" className="text-brand-navy">Email</Label>
                  <Input id="cemail" type="email" data-testid="contact-email-input" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com" className="mt-2 h-12 rounded-xl border-slate-200 focus-visible:ring-brand" />
                </div>
              </div>
              <div className="mt-5">
                <Label htmlFor="cmsg" className="text-brand-navy">Message</Label>
                <Textarea id="cmsg" data-testid="contact-message-input" value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?" rows={6}
                  className="mt-2 rounded-xl border-slate-200 focus-visible:ring-brand" />
              </div>
              <Button type="submit" data-testid="contact-submit-btn"
                className="mt-6 rounded-full bg-brand hover:bg-brand-hover text-white h-14 px-8 text-base">
                Send Message
              </Button>
            </form>

            {/* Map placeholder */}
            <Reveal className="mt-6 rounded-2xl overflow-hidden border border-slate-200 h-72" data-testid="map-placeholder">
              <iframe
                title="Location — Greece"
                src="https://www.openstreetmap.org/export/embed.html?bbox=23.6%2C37.9%2C23.8%2C38.05&layer=mapnik&marker=37.9838,23.7275"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </Reveal>
          </Reveal>

          {/* Channels + hours */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="font-serif text-xl text-brand-navy mb-5">Reach us directly</h3>
              <div className="space-y-3">
                {channels.map((c) => (
                  <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                    data-testid={c.testid}
                    className="group flex items-center gap-4 rounded-xl border border-slate-200 p-4 hover:border-brand/30 hover:bg-brand-light/40 transition-colors">
                    <span className="grid place-items-center w-11 h-11 rounded-lg bg-brand-light text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                      <c.icon size={22} weight="fill" />
                    </span>
                    <div>
                      <p className="text-xs text-slate-500">{c.label}</p>
                      <p className="font-medium text-brand-navy">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl bg-brand-navy text-white p-8 grain relative overflow-hidden">
              <div className="flex items-center gap-2 text-brand-gold mb-5">
                <Clock size={20} weight="fill" />
                <p className="overline text-brand-gold">Business Hours</p>
              </div>
              <ul className="space-y-3">
                {site.hours.map((h, i) => (
                  <li key={i} className="flex items-center justify-between text-sm border-b border-white/10 pb-3 last:border-0">
                    <span className="text-slate-300">{h.day}</span>
                    <span className="text-white font-medium">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="flex items-center gap-2 text-slate-400 text-sm mt-6">
                <MapPin size={16} /> Based in Greece · Serving worldwide
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
