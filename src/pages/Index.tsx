import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, Star, Quote, Smartphone, Globe, ShoppingCart, Layers, Cloud, Zap, Search, FileText, Palette, Code2, TestTube, Rocket } from "lucide-react";
import { FadeIn } from "@/components/SectionWrapper";
import AnimatedCounter from "@/components/AnimatedCounter";
import Badge from "@/components/Badge";
import TestimonialsSection from "@/components/TestimonialsSection";
import { useRef } from "react";

/* ------------------------------------------------------------------ */
/*  SECTION 1 — HERO                                                   */
/* ------------------------------------------------------------------ */
const Hero = () => (
  <section className="relative min-h-screen flex items-center bg-navy text-primary-foreground overflow-hidden">
    {/* Animated gradient mesh */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="hero-blob hero-blob--1" />
      <div className="hero-blob hero-blob--2" />
      <div className="hero-blob hero-blob--3" />
      <div className="hero-blob hero-blob--4" />
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
    </div>

    <div className="container mx-auto max-w-7xl px-4 pt-28 pb-20 md:pt-0 md:pb-0 relative z-10">
      <div className="max-w-3xl">
        <FadeIn>
          <Badge variant="gradient" className="mb-6">Software Development Agency</Badge>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="font-heading text-[36px] sm:text-[44px] md:text-[52px] lg:text-[60px] font-bold leading-[1.1] tracking-tight">
            We Build Digital{" "}
            <span className="gradient-text">Products That</span>{" "}
            Drive Business Growth
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-6 text-base md:text-lg lg:text-xl text-primary-foreground/55 max-w-xl leading-relaxed font-body">
            OEFA is a software agency crafting mobile apps, web platforms, ERP systems, and SaaS solutions for ambitious businesses worldwide.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="hero-btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-button font-semibold transition-all duration-300"
            >
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link
              to="/portfolio"
              className="hero-btn-ghost inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-button font-semibold transition-all duration-300"
            >
              View Our Work
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/30 font-medium">Scroll</span>
      <ArrowDown size={16} className="text-primary-foreground/30" />
    </motion.div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  SECTION 2 — TRUST INDICATORS                                       */
/* ------------------------------------------------------------------ */
const trustStats = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 40, suffix: "+", label: "Tech Experts" },
];

const clientLogos = [
  "TechVenture", "GreenLeaf", "DataFlow", "RetailMax", "MediCore", "SwiftDeliver",
];

const TrustIndicators = () => (
  <section className="section-padding bg-background">
    <div className="container mx-auto max-w-7xl px-4">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
        {trustStats.map((stat, i) => (
          <FadeIn key={stat.label} delay={i * 0.1} className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold gradient-text">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-sm text-muted-foreground font-medium">{stat.label}</p>
          </FadeIn>
        ))}
      </div>

      {/* Client logos */}
      <FadeIn delay={0.3}>
        <div className="mt-16 pt-12 border-t border-border">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground/60 mb-8 font-medium">
            Trusted by forward-thinking companies
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {clientLogos.map((name) => (
              <div
                key={name}
                className="flex items-center justify-center h-14 rounded-lg bg-muted/60 text-xs font-medium text-muted-foreground/50 select-none"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  SECTION 3 — SERVICES OVERVIEW                                      */
/* ------------------------------------------------------------------ */
const homeServices = [
  { icon: Smartphone, title: "Mobile App Development", desc: "Native & cross-platform apps for iOS and Android that users love." },
  { icon: Globe, title: "Web Development", desc: "High-performance responsive websites and web applications." },
  { icon: ShoppingCart, title: "E-commerce", desc: "Scalable online stores with seamless checkout and analytics." },
  { icon: Layers, title: "ERP Systems", desc: "Enterprise solutions that streamline operations and boost productivity." },
  { icon: Cloud, title: "SaaS Platforms", desc: "Multi-tenant cloud products built to scale with your business." },
  { icon: Zap, title: "Automation", desc: "Workflow automation that saves time and reduces costs." },
];

const ServicesOverview = () => (
  <section className="section-padding bg-muted/30">
    <div className="container mx-auto max-w-7xl px-4">
      <FadeIn>
        <Badge className="mb-4">Our Expertise</Badge>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-[42px] font-bold mb-3 tracking-tight">What We Build</h2>
        <p className="text-muted-foreground max-w-lg mb-14 text-base md:text-lg">
          End-to-end digital solutions tailored to your business goals.
        </p>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {homeServices.map((s, i) => (
          <FadeIn key={s.title} delay={i * 0.08}>
            <div className="service-card group relative p-7 rounded-card border border-border bg-card h-full flex flex-col transition-all duration-300">
              <div className="w-11 h-11 rounded-button gradient-bg flex items-center justify-center mb-5">
                <s.icon size={20} className="text-accent-foreground" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
              <Link
                to="/services"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:gap-2.5 transition-all"
              >
                Learn More <ArrowRight size={14} />
              </Link>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  SECTION 4 — FEATURED PROJECTS                                      */
/* ------------------------------------------------------------------ */
const projects = [
  {
    title: "RetailMax E-commerce Platform",
    tags: ["React", "Node.js", "Stripe"],
    desc: "Online retail platform with 50k+ products, real-time inventory, and AI-powered recommendations.",
    gradient: "from-electric/30 to-cyan/20",
  },
  {
    title: "MediCore ERP System",
    tags: ["Vue.js", "Laravel", "MySQL"],
    desc: "Hospital management ERP serving 12 clinics with patient records, billing, and scheduling.",
    gradient: "from-cyan/30 to-electric/10",
  },
  {
    title: "SwiftDeliver Mobile App",
    tags: ["Flutter", "Firebase"],
    desc: "On-demand delivery app with 100k+ downloads, live tracking, and instant payments.",
    gradient: "from-electric/20 to-cyan/30",
  },
];

const FeaturedProjects = () => (
  <section className="section-padding bg-navy text-primary-foreground">
    <div className="container mx-auto max-w-7xl px-4">
      <FadeIn>
        <Badge variant="gradient" className="mb-4">Portfolio</Badge>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-[42px] font-bold mb-14 tracking-tight">Recent Work</h2>
      </FadeIn>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.12}>
            <div className="group rounded-card overflow-hidden border border-primary-foreground/8 bg-primary-foreground/[0.03] hover:bg-primary-foreground/[0.06] transition-all duration-300 h-full flex flex-col">
              {/* Gradient image placeholder */}
              <div className={`aspect-[4/3] bg-gradient-to-br ${p.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.03)_25%,transparent_25%,transparent_75%,rgba(255,255,255,0.03)_75%)] bg-[length:20px_20px]" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex gap-2 flex-wrap mb-3">
                  {p.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full border border-primary-foreground/12 text-primary-foreground/50 font-medium uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-primary-foreground/45 leading-relaxed flex-1">{p.desc}</p>
                <Link
                  to="/portfolio"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan group-hover:gap-2.5 transition-all"
                >
                  View Case Study <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  SECTION 5 — PROCESS OVERVIEW                                       */
/* ------------------------------------------------------------------ */
const processSteps = [
  { icon: Search, title: "Discovery", desc: "Research goals & requirements" },
  { icon: FileText, title: "Planning", desc: "Roadmap, architecture & timeline" },
  { icon: Palette, title: "Design", desc: "UI/UX prototypes & user flows" },
  { icon: Code2, title: "Development", desc: "Agile sprints & CI/CD pipeline" },
  { icon: TestTube, title: "Testing", desc: "QA, performance & security audits" },
  { icon: Rocket, title: "Launch", desc: "Deployment, monitoring & support" },
];

const ProcessOverview = () => (
  <section className="section-padding bg-background overflow-hidden">
    <div className="container mx-auto max-w-7xl px-4">
      <FadeIn>
        <Badge className="mb-4">Methodology</Badge>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-[42px] font-bold mb-14 tracking-tight">How We Work</h2>
      </FadeIn>

      {/* Scrollable on mobile, grid on desktop */}
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 md:grid md:grid-cols-6 md:gap-0 scrollbar-hide snap-x snap-mandatory">
          {processSteps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.08}>
              <div className="relative flex-shrink-0 w-[200px] md:w-auto snap-start">
                {/* Connecting line — desktop only */}
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-[calc(50%+20px)] right-0 h-px bg-border z-0" />
                )}
                <div className="relative z-10 flex flex-col items-center text-center px-2">
                  <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center mb-4 shadow-medium">
                    <step.icon size={20} className="text-accent-foreground" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground/50 font-semibold mb-1">Step {i + 1}</span>
                  <h3 className="font-heading text-sm font-semibold mb-1">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* (Testimonials section moved to TestimonialsSection component) */

/* ------------------------------------------------------------------ */
/*  SECTION 7 — CTA BANNER                                             */
/* ------------------------------------------------------------------ */
const CTABanner = () => (
  <section className="cta-gradient section-padding overflow-hidden relative">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
    <div className="container mx-auto max-w-7xl px-4 relative z-10 text-center">
      <FadeIn>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-accent-foreground tracking-tight">
          Ready to Build Something Amazing?
        </h2>
        <p className="text-base md:text-lg text-accent-foreground/70 max-w-xl mx-auto mb-10">
          Let's turn your vision into a world-class digital product.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-button bg-accent-foreground text-navy font-bold hover:bg-accent-foreground/90 transition-colors text-sm md:text-base"
        >
          Start Your Project Today <ArrowRight size={18} />
        </Link>
      </FadeIn>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  PAGE                                                                */
/* ------------------------------------------------------------------ */
const Index = () => (
  <>
    <Hero />
    <TrustIndicators />
    <ServicesOverview />
    <FeaturedProjects />
    <ProcessOverview />
    <CTABanner />
    <TestimonialsSection />
  </>
);

export default Index;
