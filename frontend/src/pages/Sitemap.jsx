import { Link } from "react-router-dom";
import { Tree, ArrowRight } from "@phosphor-icons/react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/SharedSections";
import { services, blogPosts } from "@/data/content";

const groups = [
  {
    title: "Main Pages",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About Us" },
      { to: "/services", label: "Services" },
      { to: "/blog", label: "Blog" },
      { to: "/booking", label: "Consultation Booking" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: services.map((s) => ({ to: `/services/${s.slug}`, label: s.title })),
  },
  {
    title: "Blog Articles",
    links: blogPosts.map((p) => ({ to: `/blog/${p.slug}`, label: p.title })),
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms & Conditions" },
      { to: "/disclaimer", label: "Disclaimer" },
      { to: "/cookie-policy", label: "Cookie Policy" },
      { to: "/refund-policy", label: "Refund Policy" },
    ],
  },
];

export default function Sitemap() {
  return (
    <>
      <SEO title="Sitemap" path="/sitemap" description="Full sitemap of Travel with MrSingh — browse all pages, services and blog articles." />
      <PageHeader overline="Navigation" title="Sitemap"
        description="Every page on Travel with MrSingh in one place. An XML sitemap is also available at /sitemap.xml.">
        <Breadcrumbs items={[{ label: "Sitemap" }]} />
      </PageHeader>

      <section className="py-20 px-6 md:px-12" data-testid="sitemap-section">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {groups.map((g) => (
            <Reveal key={g.title}>
              <h2 className="flex items-center gap-2 font-serif text-xl text-brand-navy mb-5">
                <Tree size={20} className="text-brand" /> {g.title}
              </h2>
              <ul className="space-y-3">
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} data-testid={`sitemap-link-${l.to}`}
                      className="group flex items-start gap-1.5 text-sm text-slate-600 hover:text-brand transition-colors">
                      <ArrowRight size={14} className="mt-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
