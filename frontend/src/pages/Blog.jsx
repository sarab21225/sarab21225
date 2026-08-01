import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MagnifyingGlass, ArrowRight, Fire } from "@phosphor-icons/react";
import { Input } from "@/components/ui/input";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { StaggerGroup, staggerItem, Reveal } from "@/components/Reveal";
import { PageHeader, Newsletter } from "@/components/SharedSections";
import { blogPosts, blogCategories } from "@/data/content";

export default function Blog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [query, category]);

  const popular = blogPosts.filter((p) => p.popular).slice(0, 4);

  return (
    <>
      <SEO title="Blog" path="/blog"
        description="Honest guides and the latest updates on tourist, study and work visas, Schengen, Greece, Germany and European immigration." />
      <PageHeader
        overline="Journal"
        title="Honest guides & immigration insights"
        description="Practical, transparent articles on visas, residence permits and life in Europe — written from real experience.">
        <Breadcrumbs items={[{ label: "Blog" }]} />
      </PageHeader>

      <section className="py-16 px-6 md:px-12" data-testid="blog-section">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
          {/* Main column */}
          <div className="lg:col-span-8">
            {/* Search */}
            <div className="relative mb-6">
              <MagnifyingGlass size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                data-testid="blog-search-input"
                className="h-12 pl-11 rounded-full border-slate-200 focus-visible:ring-brand"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-10">
              {blogCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  data-testid={`blog-category-${c.toLowerCase().replace(/\s/g, "-")}`}
                  className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
                    category === c
                      ? "bg-brand text-white border-brand"
                      : "bg-white text-brand-navy border-slate-200 hover:border-brand"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Posts */}
            {filtered.length === 0 ? (
              <p className="text-slate-500 py-12 text-center" data-testid="blog-no-results">
                No articles found. Try another search or category.
              </p>
            ) : (
              <StaggerGroup className="grid sm:grid-cols-2 gap-6">
                {filtered.map((p) => (
                  <motion.div key={p.slug} variants={staggerItem}>
                    <Link to={`/blog/${p.slug}`} data-testid={`blog-post-${p.slug}`}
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
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <Reveal className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="overline text-brand mb-4 flex items-center gap-2"><Fire size={16} weight="fill" /> Popular Posts</p>
              <ul className="space-y-5">
                {popular.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/blog/${p.slug}`} data-testid={`popular-post-${p.slug}`} className="group flex gap-4">
                      <img src={p.image} alt={p.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <span className="text-sm font-medium text-brand-navy group-hover:text-brand transition-colors leading-snug">{p.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-2xl bg-brand-navy text-white p-6 grain relative overflow-hidden">
              <p className="overline text-brand-gold mb-3">Categories</p>
              <div className="flex flex-wrap gap-2">
                {blogCategories.filter((c) => c !== "All").map((c) => (
                  <button key={c} onClick={() => setCategory(c)}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                    {c}
                  </button>
                ))}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
