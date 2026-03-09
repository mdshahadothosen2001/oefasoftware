import { useState } from "react";
import SectionWrapper, { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { portfolioItems } from "@/data/siteData";

const categories = ["All", ...Array.from(new Set(portfolioItems.map((p) => p.category)))];

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? portfolioItems : portfolioItems.filter((p) => p.category === active);

  return (
    <>
      <section className="bg-navy text-primary-foreground pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <FadeIn>
            <Badge variant="gradient" className="mb-4">Portfolio</Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Our Work</h1>
            <p className="text-lg text-primary-foreground/60 max-w-2xl">
              A selection of projects we're proud of — each one a unique challenge, solved with care.
            </p>
          </FadeIn>
        </div>
      </section>

      <SectionWrapper>
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === cat ? "gradient-bg text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.05}>
              <div className="group rounded-card overflow-hidden border border-border bg-card hover:shadow-deep transition-all duration-300">
                <div className="aspect-video bg-muted" />
                <div className="p-5">
                  <span className="text-xs font-medium text-accent uppercase tracking-wider">{item.category}</span>
                  <h3 className="font-heading font-semibold mt-1 mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
};

export default Portfolio;
