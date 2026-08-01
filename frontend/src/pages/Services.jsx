import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Island, GraduationCap, Briefcase, Certificate, FileMagnifyingGlass, ShieldWarning,
  ChatsCircle, MapTrifold, ArrowRight,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { StaggerGroup, staggerItem } from "@/components/Reveal";
import { PageHeader, FAQSection, CTASection } from "@/components/SharedSections";
import { services, faqs } from "@/data/content";

export const serviceIcons = {
  Island, GraduationCap, Briefcase, Certificate, FileMagnifyingGlass, ShieldWarning, ChatsCircle, MapTrifold,
};

export default function Services() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem", position: i + 1, name: s.title,
    })),
  };
  return (
    <>
      <SEO title="Services" path="/services"
        description="Tourist, Study, Work and Schengen visa consultation, document review, visa refusal guidance, interview preparation and travel planning — clear, honest guidance."
        jsonLd={jsonLd} />
      <PageHeader
        overline="Our Services"
        title="Professional guidance for every visa journey"
        description="From your first question to final preparation — clear, transparent consultation tailored to your situation.">
        <Breadcrumbs items={[{ label: "Services" }]} />
      </PageHeader>

      <section className="py-24 px-6 md:px-12" data-testid="services-grid-section">
        <div className="max-w-7xl mx-auto">
          <StaggerGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => {
              const Icon = serviceIcons[s.icon];
              return (
                <motion.div key={s.slug} variants={staggerItem}>
                  <Link to={`/services/${s.slug}`} data-testid={`service-card-${s.slug}`}
                    className="group flex flex-col h-full rounded-2xl border border-slate-200 bg-white p-8 hover:border-brand/30 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(10,77,156,0.08)] transition-[transform,box-shadow,border-color] duration-300">
                    <span className="grid place-items-center w-14 h-14 rounded-xl bg-brand-light text-brand mb-6 group-hover:bg-brand group-hover:text-white transition-colors">
                      <Icon size={28} weight="duotone" />
                    </span>
                    <h3 className="font-sans text-xl font-semibold text-brand-navy">{s.title}</h3>
                    <p className="text-slate-600 mt-3 leading-relaxed text-sm flex-1">{s.short}</p>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:gap-2 transition-all">
                      Learn more <ArrowRight size={16} />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <FAQSection faqs={faqs} title="Questions about our services" />
      <CTASection />
    </>
  );
}
