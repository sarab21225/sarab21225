import { Link } from "react-router-dom";
import { YoutubeLogo, InstagramLogo, TiktokLogo, WhatsappLogo, AirplaneTakeoff } from "@phosphor-icons/react";
import { site } from "@/data/content";

const columns = [
  {
    title: "Explore",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About Us" },
      { to: "/services", label: "Services" },
      { to: "/blog", label: "Blog" },
      { to: "/booking", label: "Book Consultation" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms & Conditions" },
      { to: "/disclaimer", label: "Disclaimer" },
      { to: "/cookie-policy", label: "Cookie Policy" },
      { to: "/refund-policy", label: "Refund Policy" },
      { to: "/sitemap", label: "Sitemap" },
    ],
  },
];

const socials = [
  { href: site.youtube, icon: YoutubeLogo, label: "YouTube" },
  { href: site.instagram, icon: InstagramLogo, label: "Instagram" },
  { href: site.tiktok, icon: TiktokLogo, label: "TikTok" },
  { href: site.whatsappLink, icon: WhatsappLogo, label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative bg-brand-dark text-slate-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-brand text-white">
                <AirplaneTakeoff size={20} weight="fill" />
              </span>
              <span className="font-serif text-xl font-semibold text-white">
                Travel with MrSingh
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {site.tagline}. Independent immigration information & consultation — sharing over a
              decade of real European experience.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  data-testid={`footer-social-${s.label.toLowerCase()}`}
                  className="grid place-items-center w-11 h-11 rounded-full border border-white/15 text-slate-300 hover:bg-brand hover:border-brand hover:text-white transition-colors"
                >
                  <s.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <h4 className="overline text-brand-gold mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      data-testid={`footer-link-${l.label.toLowerCase().replace(/\s|&/g, "-")}`}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1" />
        </div>

        <div className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs leading-relaxed text-slate-400">
            <strong className="text-slate-200">Disclaimer:</strong> Travel with MrSingh is an
            independent immigration information and consultation platform. We are{" "}
            <strong className="text-slate-200">not affiliated</strong> with any government, embassy,
            visa office, or immigration authority. We provide information, consultation and document
            guidance only. All decisions regarding visas remain solely with the relevant authorities.
          </p>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Travel with MrSingh. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 font-mono">
            {site.email} · {site.whatsapp}
          </p>
        </div>
      </div>

      <div className="select-none pointer-events-none">
        <p className="font-serif text-[16vw] leading-none font-semibold text-white/[0.03] text-center whitespace-nowrap -mb-[3vw]">
          MrSingh
        </p>
      </div>
    </footer>
  );
}
