import SectionWrapper, { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { blogPosts } from "@/data/siteData";
import { Clock } from "lucide-react";

const Blog = () => (
  <>
    <section className="bg-navy text-primary-foreground pt-32 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <FadeIn>
          <Badge variant="gradient" className="mb-4">Blog</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Insights & <span className="gradient-text">Ideas</span>
          </h1>
          <p className="text-lg text-primary-foreground/60 max-w-2xl">
            Thoughts on technology, design, and building great products.
          </p>
        </FadeIn>
      </div>
    </section>

    <SectionWrapper>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, i) => (
          <FadeIn key={post.id} delay={i * 0.1}>
            <article className="group rounded-card overflow-hidden border border-border bg-card hover:shadow-deep transition-all duration-300 h-full flex flex-col">
              <div className="aspect-video bg-muted" />
              <div className="p-6 flex-1 flex flex-col">
                <Badge className="self-start mb-3">{post.category}</Badge>
                <h2 className="font-heading font-semibold text-lg mb-2 group-hover:text-accent transition-colors">{post.title}</h2>
                <p className="text-sm text-muted-foreground flex-1 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  </>
);

export default Blog;
