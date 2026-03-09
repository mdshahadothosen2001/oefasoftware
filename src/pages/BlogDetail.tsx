import { useParams, Link, Navigate } from "react-router-dom";
import { Home, ChevronRight, Clock, Linkedin, Twitter, LinkIcon, ArrowRight, Send } from "lucide-react";
import { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { blogPosts } from "@/data/blogData";
import { useState } from "react";

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "current-landscape", label: "The Current Landscape" },
  { id: "key-trends", label: "Key Trends for 2025" },
  { id: "practical-advice", label: "Practical Advice" },
  { id: "conclusion", label: "Conclusion" },
];

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!post) return <Navigate to="/blog" replace />;

  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy text-primary-foreground pt-32 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="hero-blob hero-blob--1" />
          <div className="hero-blob hero-blob--2" />
        </div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <FadeIn>
            <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-8 flex-wrap">
              <Link to="/" className="hover:text-primary-foreground/80 transition-colors flex items-center gap-1"><Home size={14} /> Home</Link>
              <ChevronRight size={14} />
              <Link to="/blog" className="hover:text-primary-foreground/80 transition-colors">Blog</Link>
              <ChevronRight size={14} />
              <span className="text-primary-foreground/70">{post.category}</span>
            </nav>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="flex items-center gap-3 mb-5 text-sm">
              <Badge variant="gradient">{post.category}</Badge>
              <span className="flex items-center gap-1 text-primary-foreground/50"><Clock size={14} /> {post.readTime}</span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>
            {/* Author card */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-bg" />
                <div>
                  <p className="font-medium">{post.author.name}</p>
                  <p className="text-sm text-primary-foreground/50">{post.author.role} · {post.date}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {[
                  { icon: Linkedin, label: "LinkedIn" },
                  { icon: Twitter, label: "Twitter" },
                ].map((s) => (
                  <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-lg border border-primary-foreground/15 flex items-center justify-center text-primary-foreground/50 hover:text-primary-foreground hover:border-primary-foreground/30 transition-colors">
                    <s.icon size={16} />
                  </a>
                ))}
                <button onClick={handleCopyLink} className="w-9 h-9 rounded-lg border border-primary-foreground/15 flex items-center justify-center text-primary-foreground/50 hover:text-primary-foreground hover:border-primary-foreground/30 transition-colors">
                  <LinkIcon size={16} />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Hero image */}
      <FadeIn>
        <div className="container mx-auto max-w-4xl px-4 -mt-4 relative z-10 mb-10">
          <div className="aspect-[21/9] rounded-card overflow-hidden" style={{ background: post.gradient }}>
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-accent-foreground/50 text-lg font-medium">Article Hero Image</span>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Content + Sidebar */}
      <section className="section-padding bg-background !pt-0">
        <div className="container mx-auto max-w-7xl">
          <div className="flex gap-12">
            {/* Article */}
            <article className="flex-1 max-w-[720px] mx-auto lg:mx-0">
              <FadeIn>
                <div className="prose prose-lg max-w-none text-foreground">
                  <h2 id="introduction" className="font-heading text-2xl font-bold mb-4 gradient-text">Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    The software development landscape is evolving at an unprecedented pace. As we move into 2025, new technologies, frameworks, and methodologies are reshaping how businesses approach digital transformation. In this article, we explore the most significant trends and what they mean for your organization.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Whether you're a startup founder planning your MVP or an enterprise CTO modernizing legacy systems, understanding these trends will help you make informed technology decisions that drive real business value.
                  </p>

                  <h2 id="current-landscape" className="font-heading text-2xl font-bold mb-4 gradient-text">The Current Landscape</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    The past few years have seen dramatic shifts in how software is built and delivered. Cloud-native architectures have become the default, AI/ML integration is no longer optional, and user expectations for performance and experience have never been higher.
                  </p>
                  <blockquote className="border-l-4 border-accent pl-6 py-2 my-8 bg-muted/30 rounded-r-lg pr-6">
                    <p className="text-foreground italic font-medium mb-2">
                      "The companies that will thrive in 2025 are those that treat technology not as a cost center, but as a strategic advantage."
                    </p>
                    <cite className="text-sm text-muted-foreground not-italic">— Industry Report, McKinsey Digital 2024</cite>
                  </blockquote>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Organizations that invested in modern architectures early are now reaping the benefits with faster time-to-market, lower operational costs, and better customer satisfaction scores.
                  </p>

                  <h2 id="key-trends" className="font-heading text-2xl font-bold mb-4 gradient-text">Key Trends for 2025</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Based on our experience delivering 150+ projects and our analysis of the broader market, here are the trends we believe will define software development in 2025:
                  </p>
                  <ul className="space-y-3 mb-8 text-muted-foreground">
                    {[
                      "AI-Augmented Development — Code generation, automated testing, and intelligent debugging tools are boosting developer productivity by 30-40%.",
                      "Edge Computing — Processing data closer to the user for sub-50ms response times, critical for real-time applications.",
                      "Composable Architecture — Moving from monolithic to composable systems with interchangeable, best-of-breed components.",
                      "Platform Engineering — Internal developer platforms that standardize tooling and reduce cognitive load for development teams.",
                      "Green Software — Energy-efficient code and infrastructure choices driven by sustainability mandates and cost optimization.",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full gradient-bg mt-2 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="font-heading text-xl font-semibold mb-3">The Rise of Cross-Platform</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Cross-platform frameworks like Flutter and React Native have matured significantly. In 2025, the performance gap between cross-platform and native apps is negligible for most use cases. Our recommendation: unless you need heavy native hardware access, cross-platform is the smart default.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    We've seen clients reduce development costs by up to 60% while maintaining native-quality user experiences. The key is choosing the right framework for your specific requirements and team expertise.
                  </p>

                  <h2 id="practical-advice" className="font-heading text-2xl font-bold mb-4 gradient-text">Practical Advice</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    For businesses looking to leverage these trends, here's our practical advice:
                  </p>
                  <ol className="space-y-3 mb-8 text-muted-foreground list-decimal list-inside">
                    <li className="leading-relaxed"><strong className="text-foreground">Start with strategy, not technology.</strong> Define your business objectives first, then choose the stack that best supports them.</li>
                    <li className="leading-relaxed"><strong className="text-foreground">Invest in architecture early.</strong> The cost of fixing architectural decisions increases exponentially over time.</li>
                    <li className="leading-relaxed"><strong className="text-foreground">Build for scale from day one.</strong> Even if you start small, ensure your foundation can handle 10x growth.</li>
                    <li className="leading-relaxed"><strong className="text-foreground">Prioritize developer experience.</strong> Happy developers build better software, faster.</li>
                  </ol>

                  <h2 id="conclusion" className="font-heading text-2xl font-bold mb-4 gradient-text">Conclusion</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    The technology choices you make today will determine your competitive position for years to come. By staying informed about industry trends and partnering with experienced development teams, you can turn technology into your strongest business advantage.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    At OEFA, we help businesses navigate these decisions every day. If you're planning a new project or considering a technology upgrade, we'd love to discuss how we can help.
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-10 mb-10 pt-8 border-t border-border">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 text-xs rounded-full border border-border bg-muted/50 text-muted-foreground font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Share */}
                <div className="flex items-center justify-between flex-wrap gap-4 mb-12 p-5 rounded-card border border-border bg-card">
                  <span className="font-heading font-semibold text-sm">Share this article</span>
                  <div className="flex gap-2">
                    <a href="#" className="px-4 py-2 rounded-button text-xs font-medium border border-border hover:bg-muted/50 transition-colors flex items-center gap-2">
                      <Linkedin size={14} /> LinkedIn
                    </a>
                    <a href="#" className="px-4 py-2 rounded-button text-xs font-medium border border-border hover:bg-muted/50 transition-colors flex items-center gap-2">
                      <Twitter size={14} /> Twitter
                    </a>
                    <button onClick={handleCopyLink} className="px-4 py-2 rounded-button text-xs font-medium border border-border hover:bg-muted/50 transition-colors flex items-center gap-2">
                      <LinkIcon size={14} /> {copied ? "Copied!" : "Copy Link"}
                    </button>
                  </div>
                </div>

                {/* Author bio */}
                <div className="p-6 rounded-card border border-border bg-card flex flex-col sm:flex-row items-start gap-5 mb-12">
                  <div className="w-16 h-16 rounded-full gradient-bg shrink-0" />
                  <div>
                    <h3 className="font-heading font-semibold mb-1">{post.author.name}</h3>
                    <p className="text-sm text-accent mb-2">{post.author.role} at OEFA</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      With over a decade of experience in software architecture and digital transformation, {post.author.name.split(" ")[0]} leads complex projects and helps clients navigate technology decisions.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </article>

            {/* Sidebar — desktop only */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="sticky top-28 space-y-8">
                {/* TOC */}
                <FadeIn delay={0.1}>
                  <div className="p-5 rounded-card border border-border bg-card">
                    <h4 className="font-heading text-sm font-semibold mb-4">Table of Contents</h4>
                    <nav className="flex flex-col gap-2">
                      {toc.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className="text-sm text-muted-foreground hover:text-accent transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </nav>
                  </div>
                </FadeIn>

                {/* Popular Posts */}
                <FadeIn delay={0.15}>
                  <div className="p-5 rounded-card border border-border bg-card">
                    <h4 className="font-heading text-sm font-semibold mb-4">Popular Posts</h4>
                    <div className="space-y-4">
                      {blogPosts.slice(1, 4).map((p) => (
                        <Link key={p.id} to={`/blog/${p.slug}`} className="group block">
                          <h5 className="text-sm font-medium line-clamp-2 group-hover:text-accent transition-colors">{p.title}</h5>
                          <p className="text-xs text-muted-foreground mt-1">{p.readTime} · {p.date}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Newsletter */}
                <FadeIn delay={0.2}>
                  <div className="p-5 rounded-card gradient-bg">
                    <h4 className="font-heading text-sm font-semibold text-accent-foreground mb-2">Newsletter</h4>
                    <p className="text-xs text-accent-foreground/70 mb-4">Get the latest insights delivered to your inbox.</p>
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-3 py-2 rounded-button bg-accent-foreground/10 border border-accent-foreground/20 text-xs text-accent-foreground placeholder:text-accent-foreground/40 focus:outline-none mb-2"
                    />
                    <button className="w-full py-2 rounded-button bg-accent-foreground text-foreground text-xs font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5">
                      Subscribe <Send size={12} />
                    </button>
                  </div>
                </FadeIn>
              </div>
            </aside>
          </div>

          {/* Related Posts */}
          <div className="mt-16 pt-12 border-t border-border">
            <FadeIn>
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8">
                Related <span className="gradient-text">Articles</span>
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((p, i) => (
                <FadeIn key={p.id} delay={i * 0.08}>
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group block rounded-card border border-border bg-card overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <div className="w-full h-full transition-transform duration-500 group-hover:scale-105" style={{ background: p.gradient }} />
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-accent font-medium">{p.category} · {p.readTime}</span>
                      <h3 className="font-heading text-base font-semibold mt-2 line-clamp-2 group-hover:text-accent transition-colors">{p.title}</h3>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetail;
