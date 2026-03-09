import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, ArrowLeft, Home, ChevronRight, Quote, Star } from "lucide-react";
import { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { projects } from "@/data/portfolioData";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <Navigate to="/portfolio" replace />;

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy text-primary-foreground pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="hero-blob hero-blob--1" />
          <div className="hero-blob hero-blob--2" />
        </div>
        <div className="container mx-auto max-w-7xl relative z-10">
          <FadeIn>
            <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-8">
              <Link to="/" className="hover:text-primary-foreground/80 transition-colors flex items-center gap-1">
                <Home size={14} /> Home
              </Link>
              <ChevronRight size={14} />
              <Link to="/portfolio" className="hover:text-primary-foreground/80 transition-colors">Portfolio</Link>
              <ChevronRight size={14} />
              <span className="text-primary-foreground">{project.title}</span>
            </nav>
          </FadeIn>
          <FadeIn delay={0.05}>
            <Badge variant="gradient" className="mb-4">{project.category}</Badge>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-[56px] font-bold mb-5 leading-tight">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((t) => (
                <span key={t} className="px-3 py-1 text-sm rounded-full border border-primary-foreground/20 text-primary-foreground/70">{t}</span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Hero Image */}
      <FadeIn>
        <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-10 mb-16">
          <div className="aspect-[21/9] rounded-card overflow-hidden" style={{ background: project.gradient }} >
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-accent-foreground/50 text-lg font-medium">Project Hero Image</span>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Overview + Problem + Solution */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4"><span className="gradient-text">Overview</span></h2>
            <p className="text-muted-foreground leading-relaxed mb-12 text-lg">{project.overview}</p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <FadeIn delay={0.05}>
              <div className="p-6 rounded-card border border-border bg-card">
                <h3 className="font-heading text-lg font-semibold mb-3 text-destructive">The Problem</h3>
                <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="p-6 rounded-card border border-border bg-card">
                <h3 className="font-heading text-lg font-semibold mb-3 text-accent">Our Solution</h3>
                <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
              </div>
            </FadeIn>
          </div>

          {/* Technologies */}
          <FadeIn>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6"><span className="gradient-text">Technologies Used</span></h2>
            <div className="flex flex-wrap gap-3 mb-16">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-4 py-2 rounded-button border border-border bg-muted/50 text-sm font-medium text-foreground">
                  {tech}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Results */}
      <section className="section-padding bg-navy text-primary-foreground">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-10 text-center">
              <span className="gradient-text">Results</span>
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.results.map((r, i) => (
              <FadeIn key={r.label} delay={i * 0.08}>
                <div className="text-center p-6 rounded-card border border-primary-foreground/10 bg-primary-foreground/5">
                  <div className="font-heading text-4xl md:text-5xl font-bold gradient-text mb-2">{r.stat}</div>
                  <div className="text-primary-foreground/60 text-sm">{r.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8"><span className="gradient-text">Screenshots</span></h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="aspect-[4/3] rounded-card overflow-hidden" style={{ background: project.gradient, opacity: 0.7 + i * 0.1 }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-accent-foreground/50 text-sm">Screenshot {i + 1}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto max-w-3xl">
          <FadeIn>
            <div className="text-center">
              <Quote size={40} className="text-accent mx-auto mb-6" />
              <p className="text-xl md:text-2xl leading-relaxed mb-6 italic text-foreground">
                "{project.testimonial.quote}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="text-accent fill-accent" />
                ))}
              </div>
              <div className="w-12 h-12 rounded-full gradient-bg mx-auto mb-3" />
              <div className="font-heading font-semibold">{project.testimonial.name}</div>
              <div className="text-sm text-muted-foreground">{project.testimonial.role}</div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="section-padding cta-gradient text-accent-foreground">
        <div className="container mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="text-accent-foreground/70 mb-2 text-sm uppercase tracking-wider">Next Project</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">{nextProject.title}</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={`/portfolio/${nextProject.slug}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-button bg-accent-foreground text-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                View Case Study <ArrowRight size={18} />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-button border border-accent-foreground/30 text-accent-foreground font-semibold hover:bg-accent-foreground/10 transition-colors"
              >
                <ArrowLeft size={18} /> All Projects
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default ProjectDetail;
