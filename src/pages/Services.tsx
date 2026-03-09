import { Link } from "react-router-dom";
import { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import {
  Smartphone, Globe, ShoppingCart, Database, Cloud, Link as LinkIcon,
  ArrowRight, ChevronRight, Home,
  Fingerprint, Bell, WifiOff, RefreshCw, Upload,
  Search, Languages, Gauge, Sparkles, FileCode,
  CreditCard, Package, Truck, BarChart3, TabletSmartphone,
  Users, BookOpen, Building2, Layers,
  DollarSign, Activity, Scale, Server,
  FileJson, Webhook, Shield, FileText, Timer,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";

const servicesData = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "We build high-performance native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android.",
    subServices: ["Android Development (Kotlin/Java)", "iOS Development (Swift)", "Cross-Platform (Flutter, React Native)"],
    features: ["Offline functionality", "Push notifications", "Biometric authentication", "Real-time sync", "App Store deployment"],
    benefits: ["60% faster development with cross-platform", "Native performance", "Scalable architecture"],
    cta: "Start Mobile Project",
    featureIcons: [WifiOff, Bell, Fingerprint, RefreshCw, Upload],
  },
  {
    icon: Globe,
    title: "Custom Website Development",
    description: "From corporate websites to complex web platforms — we build fast, beautiful, and scalable web solutions.",
    subServices: ["Business Websites", "Corporate Portals", "CMS Systems (WordPress/Headless)"],
    features: ["SEO optimized", "CMS integration", "Performance optimized (95+ Lighthouse)", "Custom animations", "Multi-language support"],
    benefits: ["95+ Lighthouse score", "SEO-ready from day one", "Easy content management"],
    cta: "Start Web Project",
    featureIcons: [Search, FileCode, Gauge, Sparkles, Languages],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    description: "Complete e-commerce solutions that drive sales — from product catalog to payment processing and inventory management.",
    subServices: ["Online Stores", "Payment Gateway Integration", "Inventory Management Systems"],
    features: ["Multi-payment gateway", "Inventory management", "Order tracking", "Analytics dashboard", "Mobile commerce"],
    benefits: ["Increase conversion rates by 35%", "Unified inventory control", "Real-time analytics"],
    cta: "Build Your Store",
    featureIcons: [CreditCard, Package, Truck, BarChart3, TabletSmartphone],
  },
  {
    icon: Database,
    title: "ERP Systems",
    description: "Custom ERP systems that unify your business operations — from HR to finance to supply chain management.",
    subServices: ["HR Management", "Accounting Module", "Business Analytics", "Inventory Control"],
    features: ["Role-based access", "Real-time reporting", "Multi-branch support", "API integrations", "Cloud or on-premise"],
    benefits: ["Unified business operations", "Real-time visibility", "Reduced manual work by 70%"],
    cta: "Explore ERP Solutions",
    featureIcons: [Users, BarChart3, Building2, Layers, Cloud],
  },
  {
    icon: Cloud,
    title: "SaaS Development",
    description: "We architect and build scalable cloud-based SaaS platforms that grow with your business.",
    subServices: ["Subscription Platforms", "Multi-tenant Applications", "Cloud Infrastructure"],
    features: ["Multi-tenancy architecture", "Subscription billing", "Usage analytics", "Auto-scaling", "99.9% uptime SLA"],
    benefits: ["Scalable from day one", "Recurring revenue model", "Global reach"],
    cta: "Build Your SaaS",
    featureIcons: [Layers, DollarSign, Activity, Scale, Server],
  },
  {
    icon: LinkIcon,
    title: "API Integration",
    description: "Seamlessly connect your systems with third-party services, payment gateways, and enterprise APIs.",
    subServices: ["Payment Gateways (Stripe, PayPal)", "Third-party APIs", "Internal API development"],
    features: ["RESTful & GraphQL APIs", "Webhook support", "OAuth 2.0 security", "API documentation", "Rate limiting"],
    benefits: ["Seamless system connectivity", "Enterprise-grade security", "Comprehensive documentation"],
    cta: "Discuss Integration",
    featureIcons: [FileJson, Webhook, Shield, FileText, Timer],
  },
];

const ServiceSection = ({ service, index }: { service: typeof servicesData[0]; index: number }) => {
  const isEven = index % 2 === 0;
  const Icon = service.icon;

  return (
    <section className={`section-padding ${index % 2 === 1 ? "bg-muted/30" : "bg-background"}`}>
      <div className="container mx-auto max-w-7xl">
        <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 lg:gap-16 items-center`}>
          {/* Visual Side */}
          <FadeIn className="w-full lg:w-5/12">
            <div className="relative rounded-card overflow-hidden aspect-[4/3] gradient-bg p-px">
              <div className="absolute inset-px rounded-[11px] bg-card/95 flex flex-col items-center justify-center gap-4">
                <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center">
                  <Icon size={36} className="text-accent-foreground" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Visual Mockup</span>
                {/* sub-service pills */}
                <div className="flex flex-wrap justify-center gap-2 px-6 mt-2">
                  {service.subServices.map((s) => (
                    <span key={s} className="px-3 py-1 text-xs rounded-full border border-border bg-muted/60 text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Text Side */}
          <div className="w-full lg:w-7/12">
            <FadeIn>
              <div className="w-12 h-12 rounded-button gradient-bg flex items-center justify-center mb-4">
                <Icon size={22} className="text-accent-foreground" />
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                <span className="gradient-text">{service.title}</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-xl">{service.description}</p>
            </FadeIn>

            {/* Features grid */}
            <FadeIn delay={0.1}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {service.features.map((f, i) => {
                  const FIcon = service.featureIcons[i] || CheckCircle2;
                  return (
                    <div key={f} className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <FIcon size={16} className="text-accent" />
                      </div>
                      <span className="text-sm text-foreground">{f}</span>
                    </div>
                  );
                })}
              </div>
            </FadeIn>

            {/* Benefits */}
            <FadeIn delay={0.15}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Benefits</h3>
              <ul className="space-y-2 mb-8">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-button gradient-bg text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                {service.cta} <ArrowRight size={16} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => (
  <>
    {/* Hero */}
    <section className="relative bg-navy text-primary-foreground pt-32 pb-20 px-4 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="hero-blob hero-blob--1" />
        <div className="hero-blob hero-blob--2" />
      </div>
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Breadcrumb */}
        <FadeIn>
          <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-8">
            <Link to="/" className="hover:text-primary-foreground/80 transition-colors flex items-center gap-1">
              <Home size={14} /> Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-primary-foreground">Services</span>
          </nav>
        </FadeIn>
        <FadeIn delay={0.05}>
          <Badge variant="gradient" className="mb-4">Our Services</Badge>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-[56px] font-bold mb-5 leading-tight">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-lg text-primary-foreground/60 max-w-2xl">
            Comprehensive digital solutions engineered for performance and scale
          </p>
        </FadeIn>
      </div>
    </section>

    {/* Service Sections */}
    {servicesData.map((service, i) => (
      <ServiceSection key={service.title} service={service} index={i} />
    ))}

    {/* Bottom CTA */}
    <section className="section-padding cta-gradient text-accent-foreground">
      <div className="container mx-auto max-w-3xl text-center">
        <FadeIn>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Not sure which service you need?</h2>
          <p className="text-accent-foreground/70 mb-8 text-lg">
            Our team will help you find the right solution for your business.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-button bg-accent-foreground text-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Get Free Consultation <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </div>
    </section>
  </>
);

export default Services;
