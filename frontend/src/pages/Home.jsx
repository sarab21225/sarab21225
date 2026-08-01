import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Compass, Users, SealCheck, Eye, HandHeart, FileText,
  ArrowRight, ArrowUpRight, Star, Quotes, YoutubeLogo, InstagramLogo, TiktokLogo,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import { Marquee, Newsletter, FAQSection, CTASection } from "@/components/SharedSections";
import {
  site, stats, whyChooseUs, immigrationUpdates, services, testimonials, blogPosts, faqs,
} from "@/data/content";

const iconMap = { Compass, Users, SealCheck, Eye, HandHeart, FileText };

const heroLines = [
  "Your Trusted Immigration",
  "Information & Visa",
  "Consultation Partner",
];

function Hero() {
  return (
    <section className="relative pt-36 md:pt-44 pb-20 px-6 md:px-12 overflow-hidden grain" data-testid="hero-section">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7">
          <p className="overline text-brand mb-6">
            Europe · Worldwide · Trusted Guidance
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.75rem] font-medium tracking-tight text-brand-navy leading-[1.1]">
            {heroLines.map((line, i) => (
              <span key={i} className="block">{line}</span>
            ))}
          </h1>

          <p className="text-lg text-slate-600 mt-8 max-w-xl leading-relaxed">
            Helping individuals make informed decisions for Tourist, Study, Work, and European
            Immigration through honest, professional guidance.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link to="/booking" data-testid="hero-book-btn">
              <Button className="rounded-full bg-brand hover:bg-brand-hover text-white h-14 px-8 text-base group">
                Book Consultation
                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/services" data-testid="hero-services-btn">
              <Button variant="outline" className="rounded-full border-2 border-brand text-brand hover:bg-brand hover:text-white h-14 px-8 text-base bg-transparent">
                Explore Services
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-8 text-sm text-slate-500">
            <span className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} size={16} weight="fill" className="text-brand-gold" />)}</span>
            <span>Trusted by a community of 50K+ across social platforms</span>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-[0_30px_60px_rgba(10,77,156,0.15)]">
            <img
              src="https://images.unsplash.com/photo-1741795858346-8dd215eb60d6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000"
              alt="Traveller checking passport and boarding pass for a European journey"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl border border-slate-200 shadow-lg p-5 max-w-[200px]">
            <p className="font-serif text-4xl font-semibold text-brand">10+</p>
            <p className="text-sm text-slate-600 mt-1">Years of real European experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="px-6 md:px-12 pb-8" data-testid="stats-section">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-slate-200 py-10">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.08} className="text-center md:text-left">
            <p className="font-serif text-4xl md:text-5xl font-semibold text-brand-navy">{s.value}</p>
            <p className="text-sm text-slate-500 mt-2">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-24 px-6 md:px-12" data-testid="why-choose-us-section">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-14">
          <p className="overline text-brand mb-3">Why Choose Us</p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-brand-navy leading-tight">
            Guidance built on experience, not empty promises
          </h2>
        </Reveal>
        <StaggerGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div key={i} variants={staggerItem}
                data-testid={`why-card-${i}`}
                className="group rounded-2xl border border-slate-200 bg-white p-8 hover:border-brand/30 hover:shadow-[0_20px_40px_rgba(10,77,156,0.08)] transition-[box-shadow,border-color] duration-300"
              >
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-brand-light text-brand mb-6 group-hover:bg-brand group-hover:text-white transition-colors">
                  <Icon size={24} weight="duotone" />
                </span>
                <h3 className="font-sans text-lg font-semibold text-brand-navy">{item.title}</h3>
                <p className="text-slate-600 mt-3 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

function Updates() {
  return (
    <section className="py-24 px-6 md:px-12 bg-brand-light/40 border-y border-slate-200" data-testid="updates-section">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="overline text-brand mb-3">Latest Immigration Updates</p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-brand-navy">Stay ahead of the changes</h2>
          </div>
          <Link to="/blog" data-testid="updates-blog-link" className="text-sm font-semibold text-brand flex items-center gap-1 hover:gap-2 transition-all">
            Read the blog <ArrowRight size={16} />
          </Link>
        </Reveal>
        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {immigrationUpdates.map((u, i) => (
            <motion.div key={i} variants={staggerItem}
              className="rounded-2xl bg-white border border-slate-200 p-6 hover:shadow-[0_20px_40px_rgba(10,77,156,0.08)] transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-light text-brand">{u.tag}</span>
                <span className="text-xs text-slate-400 font-mono">{u.date}</span>
              </div>
              <p className="text-brand-navy font-medium leading-snug">{u.title}</p>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function FeaturedServices() {
  const featured = services.slice(0, 6);
  return (
    <section className="py-24 px-6 md:px-12" data-testid="featured-services-section">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-14">
          <p className="overline text-brand mb-3">Featured Services</p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-brand-navy leading-tight">
            Clear guidance for every step of your journey
          </h2>
        </Reveal>
        <StaggerGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((s) => (
            <motion.div key={s.slug} variants={staggerItem}>
              <Link to={`/services/${s.slug}`} data-testid={`featured-service-${s.slug}`}
                className="group block rounded-2xl border border-slate-200 bg-white p-8 h-full hover:border-brand/30 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(10,77,156,0.08)] transition-[transform,box-shadow,border-color] duration-300">
                <div className="flex items-start justify-between">
                  <h3 className="font-sans text-lg font-semibold text-brand-navy pr-4">{s.title}</h3>
                  <ArrowUpRight size={22} className="text-slate-300 shrink-0 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-slate-600 mt-3 leading-relaxed text-sm">{s.short}</p>
              </Link>
            </motion.div>
          ))}
        </StaggerGroup>
        <Reveal className="mt-12 text-center">
          <Link to="/services" data-testid="all-services-btn">
            <Button variant="outline" className="rounded-full border-2 border-brand text-brand hover:bg-brand hover:text-white h-12 px-8 bg-transparent">
              View All Services
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-12 bg-brand-navy grain relative overflow-hidden" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto relative">
        <Reveal className="max-w-2xl mb-14">
          <p className="overline text-brand-gold mb-3">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-white leading-tight">
            Trusted by people just like you
          </h2>
        </Reveal>
        <StaggerGroup className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={staggerItem}
              data-testid={`testimonial-${i}`}
              className="rounded-2xl bg-white/[0.04] border border-white/10 p-8 backdrop-blur">
              <Quotes size={36} weight="fill" className="text-brand-gold/70 mb-4" />
              <p className="text-slate-200 leading-relaxed text-lg font-serif italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-slate-400 text-sm mt-0.5">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function LatestBlog() {
  const latest = blogPosts.slice(0, 3);
  return (
    <section className="py-24 px-6 md:px-12" data-testid="latest-blog-section">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div className="max-w-2xl">
            <p className="overline text-brand mb-3">Latest Blog Posts</p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-brand-navy leading-tight">Insights & honest guides</h2>
          </div>
          <Link to="/blog" data-testid="latest-blog-link" className="text-sm font-semibold text-brand flex items-center gap-1 hover:gap-2 transition-all">
            All articles <ArrowRight size={16} />
          </Link>
        </Reveal>
        <StaggerGroup className="grid md:grid-cols-3 gap-6">
          {latest.map((p) => (
            <motion.div key={p.slug} variants={staggerItem}>
              <Link to={`/blog/${p.slug}`} data-testid={`blog-card-${p.slug}`}
                className="group block rounded-2xl overflow-hidden border border-slate-200 bg-white h-full hover:shadow-[0_20px_40px_rgba(10,77,156,0.08)] transition-shadow">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-light text-brand">{p.category}</span>
                  <h3 className="font-sans text-lg font-semibold text-brand-navy mt-4 leading-snug group-hover:text-brand transition-colors">{p.title}</h3>
                  <p className="text-slate-600 text-sm mt-2 line-clamp-2">{p.excerpt}</p>
                  <p className="text-xs text-slate-400 mt-4 font-mono">{p.readTime}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function SocialStrip() {
  const socials = [
    { icon: YoutubeLogo, label: site.youtubeHandle, href: site.youtube, name: "YouTube" },
    { icon: InstagramLogo, label: site.instagramHandle, href: site.instagram, name: "Instagram" },
    { icon: TiktokLogo, label: site.tiktokHandle, href: site.tiktok, name: "TikTok" },
  ];
  return (
    <section className="px-6 md:px-12 pb-8" data-testid="social-strip">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-5">
        {socials.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
            data-testid={`social-strip-${s.name.toLowerCase()}`}
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand/30 hover:-translate-y-1 transition-[transform,border-color]">
            <span className="grid place-items-center w-12 h-12 rounded-xl bg-brand-light text-brand group-hover:bg-brand group-hover:text-white transition-colors">
              <s.icon size={26} weight="fill" />
            </span>
            <div>
              <p className="font-semibold text-brand-navy">{s.name}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.tagline,
    email: site.email,
    url: window.location.origin,
    sameAs: [site.youtube, site.instagram, site.tiktok],
    areaServed: "Europe",
  };
  return (
    <>
      <SEO title="" description="Trusted immigration information and visa consultation for Europe and worldwide. 10+ years of real experience with tourist, study, work and Schengen visa guidance." jsonLd={jsonLd} />
      <Hero />
      <StatsBar />
      <Marquee />
      <WhyChooseUs />
      <Updates />
      <FeaturedServices />
      <Testimonials />
      <LatestBlog />
      <SocialStrip />
      <FAQSection faqs={faqs} />
      <CTASection />
      <Newsletter />
    </>
  );
}
