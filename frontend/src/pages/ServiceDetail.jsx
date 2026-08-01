import { useParams, Link, Navigate } from "react-router-dom";
import { Check, ArrowRight, ArrowLeft } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/SharedSections";
import { serviceIcons } from "@/pages/Services";
import { services } from "@/data/content";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;
  const Icon = serviceIcons[service.icon];
  const others = services.filter((s) => s.slug !== slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    provider: { "@type": "ProfessionalService", name: "Travel with MrSingh" },
  };

  return (
    <>
      <SEO title={service.title} path={`/services/${slug}`} description={service.short} jsonLd={jsonLd} />

      <section className="pt-36 pb-16 px-6 md:px-12 bg-brand-light/40 border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: service.title }]} />
          <Reveal>
            <span className="grid place-items-center w-16 h-16 rounded-2xl bg-brand text-white mt-6 mb-6">
              <Icon size={32} weight="duotone" />
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-brand-navy leading-[1.05]">
              {service.title}
            </h1>
            <p className="text-lg text-slate-600 mt-6 max-w-2xl leading-relaxed">{service.overview}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12" data-testid="service-detail-body">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-14">
            <Reveal>
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-brand-navy mb-6">Benefits</h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="grid place-items-center w-6 h-6 rounded-full bg-brand-light text-brand shrink-0 mt-0.5">
                      <Check size={14} weight="bold" />
                    </span>
                    <span className="text-slate-700">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-brand-navy mb-6">The Process</h2>
              <ol className="space-y-4">
                {service.process.map((p, i) => (
                  <li key={i} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                    <span className="font-mono font-semibold text-brand text-lg shrink-0">0{i + 1}</span>
                    <span className="text-slate-700 pt-0.5">{p}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="lg:col-span-1">
            <Reveal className="sticky top-28 rounded-2xl border border-slate-200 bg-white p-8">
              <p className="overline text-brand mb-2">Pricing</p>
              <p className="font-serif text-4xl font-semibold text-brand-navy">{service.price}</p>
              <p className="text-sm text-slate-500 mt-2">Final pricing shared during booking.</p>
              <Link to="/booking" data-testid="service-book-btn" className="block mt-6">
                <Button className="w-full rounded-full bg-brand hover:bg-brand-hover text-white h-12 group">
                  Book Consultation
                  <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                Information & consultation only. We are not affiliated with any government or embassy.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-brand-navy">Other services</h2>
            <Link to="/services" className="text-sm font-semibold text-brand flex items-center gap-1">
              <ArrowLeft size={16} /> All services
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {others.map((s) => {
              const OIcon = serviceIcons[s.icon];
              return (
                <Link key={s.slug} to={`/services/${s.slug}`} data-testid={`related-service-${s.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand/30 hover:-translate-y-1 transition-[transform,border-color]">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand-light text-brand mb-4 group-hover:bg-brand group-hover:text-white transition-colors">
                    <OIcon size={22} weight="duotone" />
                  </span>
                  <h3 className="font-semibold text-brand-navy">{s.title}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
