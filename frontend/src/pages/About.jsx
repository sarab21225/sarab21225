import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Scales, Eye, Heart, Sparkle, YoutubeLogo, InstagramLogo, TiktokLogo, ArrowRight,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import { PageHeader, CTASection } from "@/components/SharedSections";
import { site, timeline, values, stats } from "@/data/content";

const valueIcons = { Scales, Eye, Heart, Sparkle };

export default function About() {
  return (
    <>
      <SEO title="About Us" path="/about"
        description="Meet Mr Singh Greece — 10+ years of European life experience and 6+ years helping thousands navigate visas and immigration with honest, transparent guidance." />
      <PageHeader
        overline="About Travel with MrSingh"
        title="A decade of real experience, shared honestly"
        description="Mr Singh Greece is a well-known immigration information creator helping people make informed decisions about life in Europe.">
        <Breadcrumbs items={[{ label: "About" }]} />
      </PageHeader>

      {/* Founder story */}
      <section className="py-24 px-6 md:px-12" data-testid="founder-section">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-[0_30px_60px_rgba(10,77,156,0.15)]">
              <img
                src="https://images.unsplash.com/photo-1618886614638-80e3c103d31a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000"
                alt="Mr Singh, professional immigration information creator"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-7">
            <p className="overline text-brand mb-3">Founder Story</p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-brand-navy leading-tight">
              Mr Singh Greece
            </h2>
            <div className="text-slate-600 mt-6 space-y-4 leading-relaxed">
              <p>
                For more than 10 years, Mr Singh has lived, worked and navigated life across Europe.
                What began as a personal journey became a mission to help others avoid the confusion,
                misinformation and costly mistakes that so often surround visas and immigration.
              </p>
              <p>
                For over 6 years, he has shared accurate, honest information through YouTube, Instagram,
                TikTok and other platforms — building a trusted community of thousands who rely on his
                first-hand knowledge of visas, residence permits, and everyday life in Europe.
              </p>
              <p>
                Travel with MrSingh brings that experience together in one place: clear information,
                personal consultation and document guidance you can actually trust.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href={site.youtube} target="_blank" rel="noopener noreferrer" data-testid="founder-youtube" className="flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-brand-navy hover:border-brand hover:text-brand transition-colors">
                <YoutubeLogo size={18} weight="fill" /> YouTube
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" data-testid="founder-instagram" className="flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-brand-navy hover:border-brand hover:text-brand transition-colors">
                <InstagramLogo size={18} weight="fill" /> Instagram
              </a>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" data-testid="founder-tiktok" className="flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-brand-navy hover:border-brand hover:text-brand transition-colors">
                <TiktokLogo size={18} weight="fill" /> TikTok
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-8 px-6 md:px-12" data-testid="mission-vision-section">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          <Reveal className="rounded-2xl bg-brand text-white p-10 grain relative overflow-hidden">
            <p className="overline text-brand-gold mb-3">Our Mission</p>
            <p className="font-serif text-2xl md:text-3xl leading-snug">
              To empower people with accurate, transparent immigration information so they can make
              confident, informed decisions about their future.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="rounded-2xl border border-slate-200 bg-white p-10">
            <p className="overline text-brand mb-3">Our Vision</p>
            <p className="font-serif text-2xl md:text-3xl leading-snug text-brand-navy">
              A world where no one is misled about visas or immigration — where honest guidance is
              accessible to everyone, everywhere.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Experience stats */}
      <section className="py-24 px-6 md:px-12" data-testid="experience-section">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.08} className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <p className="font-serif text-4xl md:text-5xl font-semibold text-brand">{s.value}</p>
              <p className="text-sm text-slate-500 mt-2">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-6 md:px-12 bg-brand-light/40 border-y border-slate-200" data-testid="values-section">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-12">
            <p className="overline text-brand mb-3">Our Values</p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-brand-navy">What we stand for</h2>
          </Reveal>
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = valueIcons[v.icon];
              return (
                <motion.div key={i} variants={staggerItem} className="rounded-2xl bg-white border border-slate-200 p-8">
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-brand-light text-brand mb-6">
                    <Icon size={24} weight="duotone" />
                  </span>
                  <h3 className="font-semibold text-brand-navy text-lg">{v.title}</h3>
                  <p className="text-slate-600 mt-2 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 md:px-12" data-testid="timeline-section">
        <div className="max-w-4xl mx-auto">
          <Reveal className="mb-14">
            <p className="overline text-brand mb-3">The Journey</p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-brand-navy">A timeline of experience</h2>
          </Reveal>
          <div className="relative border-l-2 border-slate-200 ml-3">
            {timeline.map((t, i) => (
              <Reveal key={i} delay={i * 0.06} className="relative pl-10 pb-12 last:pb-0">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-brand ring-4 ring-white" />
                <span className="font-mono text-sm text-brand font-semibold">{t.year}</span>
                <h3 className="font-serif text-2xl text-brand-navy mt-1">{t.title}</h3>
                <p className="text-slate-600 mt-2 leading-relaxed">{t.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
