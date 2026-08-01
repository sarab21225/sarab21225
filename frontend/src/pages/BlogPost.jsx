import { useParams, Link, Navigate } from "react-router-dom";
import { toast } from "sonner";
import {
  FacebookLogo, XLogo, LinkedinLogo, WhatsappLogo, LinkSimple, CalendarBlank,
} from "@phosphor-icons/react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { Newsletter } from "@/components/SharedSections";
import { blogPosts, site } from "@/data/content";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const shareUrl = window.location.href;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied to clipboard");
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Person", name: "Mr Singh Greece" },
    publisher: { "@type": "Organization", name: site.name },
  };

  const shares = [
    { icon: FacebookLogo, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, label: "facebook" },
    { icon: XLogo, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`, label: "x" },
    { icon: LinkedinLogo, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, label: "linkedin" },
    { icon: WhatsappLogo, href: `https://wa.me/?text=${encodeURIComponent(post.title + " " + shareUrl)}`, label: "whatsapp" },
  ];

  return (
    <>
      <SEO title={post.title} path={`/blog/${slug}`} description={post.excerpt} type="article" jsonLd={jsonLd} />

      <article>
        <section className="pt-36 pb-10 px-6 md:px-12 bg-brand-light/40 border-b border-slate-200">
          <div className="max-w-3xl mx-auto">
            <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: post.category }]} />
            <Reveal>
              <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-brand text-white mt-6">{post.category}</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-brand-navy leading-[1.08] mt-5">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 mt-6 text-sm text-slate-500 font-mono">
                <span className="flex items-center gap-1.5"><CalendarBlank size={16} /> {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
            </Reveal>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-6 md:px-12 py-14">
          <Reveal className="rounded-3xl overflow-hidden mb-12 aspect-[16/9]">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </Reveal>

          <div className="prose prose-lg max-w-none" data-testid="blog-post-content">
            {post.content.map((para, i) => (
              <p key={i} className="text-slate-700 leading-relaxed text-lg mb-6">{para}</p>
            ))}
          </div>

          {/* Share */}
          <div className="flex flex-wrap items-center gap-3 mt-12 pt-8 border-t border-slate-200" data-testid="social-share">
            <span className="text-sm font-semibold text-brand-navy mr-1">Share:</span>
            {shares.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                data-testid={`share-${s.label}`} aria-label={`Share on ${s.label}`}
                className="grid place-items-center w-11 h-11 rounded-full border border-slate-200 text-brand-navy hover:bg-brand hover:border-brand hover:text-white transition-colors">
                <s.icon size={18} weight="fill" />
              </a>
            ))}
            <button onClick={copyLink} data-testid="share-copy"
              className="grid place-items-center w-11 h-11 rounded-full border border-slate-200 text-brand-navy hover:bg-brand hover:border-brand hover:text-white transition-colors">
              <LinkSimple size={18} />
            </button>
          </div>

          {/* Author box */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 flex flex-col sm:flex-row gap-6 items-start" data-testid="author-box">
            <img src="https://images.unsplash.com/photo-1618886614638-80e3c103d31a?crop=entropy&cs=srgb&fm=jpg&q=85&w=300"
              alt="Mr Singh" className="w-20 h-20 rounded-full object-cover" />
            <div>
              <p className="overline text-brand mb-1">Written by</p>
              <h3 className="font-serif text-2xl text-brand-navy">Mr Singh Greece</h3>
              <p className="text-slate-600 mt-2 leading-relaxed">
                Immigration information creator with 10+ years of European life experience, helping
                thousands make informed visa and immigration decisions.
              </p>
              <Link to="/about" className="inline-block mt-3 text-sm font-semibold text-brand">More about Mr Singh →</Link>
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="pb-24 px-6 md:px-12">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-brand-navy mb-8">Keep reading</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} data-testid={`related-post-${p.slug}`}
                  className="group rounded-2xl overflow-hidden border border-slate-200 bg-white hover:shadow-[0_20px_40px_rgba(10,77,156,0.08)] transition-shadow">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-brand-navy leading-snug group-hover:text-brand transition-colors">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>

      <Newsletter />
    </>
  );
}
