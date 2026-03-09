import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Linkedin, Twitter, Github, Instagram, Facebook,
  MapPin, Mail, Phone, Clock, Send,
} from "lucide-react";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Press Kit", href: "#" },
  { label: "Partners", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const serviceLinks = [
  { label: "Mobile Apps", href: "/services" },
  { label: "Web Development", href: "/services" },
  { label: "E-commerce", href: "/services" },
  { label: "ERP Systems", href: "/services" },
  { label: "SaaS Development", href: "/services" },
  { label: "API Integration", href: "/services" },
  { label: "UI/UX Design", href: "/services" },
];

const resourceLinks = [
  { label: "Case Studies", href: "/portfolio" },
  { label: "Documentation", href: "#" },
  { label: "Support Center", href: "/contact" },
  { label: "System Status", href: "#" },
  { label: "Changelog", href: "#" },
  { label: "Newsletter", href: "#" },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Twitter, label: "Twitter" },
  { icon: Github, label: "GitHub" },
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
];

const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link
    to={to}
    className="group relative text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors w-fit"
  >
    {children}
    <span className="absolute left-0 -bottom-0.5 h-px w-0 gradient-bg group-hover:w-full transition-all duration-300" />
  </Link>
);

const ColumnHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-foreground/80 mb-5">
    {children}
  </h3>
);

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-navy text-primary-foreground relative" role="contentinfo">
      {/* Top gradient border */}
      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, hsl(187 92% 42%), hsl(221 83% 53%), transparent)" }}
        aria-hidden="true"
      />

      {/* Main grid */}
      <div className="container mx-auto max-w-7xl px-4 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-1.5 mb-4">
              <span className="w-2 h-2 rounded-full gradient-bg" />
              <span className="font-heading text-2xl font-bold gradient-text">OEFA</span>
              <span className="w-2 h-2 rounded-full" >Software</span>
            </Link>
            <p className="text-sm font-medium text-primary-foreground/70 mb-2">
              Building digital products that drive business growth.
            </p>
            <p className="text-xs text-primary-foreground/40 leading-relaxed mb-6 max-w-xs">
              We are a software development agency specializing in mobile apps, web platforms, ERP, and SaaS solutions.
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/40 hover:text-accent-foreground hover:border-transparent hover:gradient-bg transition-all duration-200"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Company */}
          <div>
            <ColumnHeading>Company</ColumnHeading>
            <nav className="flex flex-col gap-2.5">
              {companyLinks.map((l) => (
                <FooterLink key={l.label} to={l.href}>{l.label}</FooterLink>
              ))}
            </nav>
          </div>

          {/* Col 3 — Services */}
          <div>
            <ColumnHeading>Services</ColumnHeading>
            <nav className="flex flex-col gap-2.5">
              {serviceLinks.map((l) => (
                <FooterLink key={l.label} to={l.href}>{l.label}</FooterLink>
              ))}
            </nav>
          </div>

          {/* Col 4 — Resources */}
          <div>
            <ColumnHeading>Resources</ColumnHeading>
            <nav className="flex flex-col gap-2.5">
              {resourceLinks.map((l) => (
                <FooterLink key={l.label} to={l.href}>{l.label}</FooterLink>
              ))}
            </nav>
          </div>

          {/* Col 5 — Contact */}
          <div>
            <ColumnHeading>Get in Touch</ColumnHeading>
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex items-start gap-3 text-primary-foreground/50">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                <span className="leading-relaxed">Level 8, Tech tower, Dhaka, Bangladesh</span>
              </div>
              <a href="mailto:hello@oefa.agency" className="flex items-center gap-3 text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                <Mail size={16} className="shrink-0 text-accent" />
                hello@oefa.agency
              </a>
              <a href="tel:+971501234567" className="flex items-center gap-3 text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                <Phone size={16} className="shrink-0 text-accent" />
                +971 50 123 4567
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/50">
                <Clock size={16} className="shrink-0 text-accent" />
                Mon–Fri, 9AM–7PM GST
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-primary-foreground/5">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-card" style={{ background: "linear-gradient(135deg, hsl(221 83% 53% / 0.08), hsl(187 92% 42% / 0.08))" }}>
            <p className="text-sm text-primary-foreground/70 text-center md:text-left">
              Stay updated with our latest work and insights
            </p>
            {subscribed ? (
              <p className="text-sm text-accent font-medium">✓ Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 md:w-64 px-4 py-2.5 rounded-button bg-primary-foreground/5 border border-primary-foreground/10 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-button gradient-bg text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  Subscribe <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-primary-foreground/5">
        <div className="container mx-auto max-w-7xl px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/30">
          <p>&copy; {new Date().getFullYear()} OEFA Agency. All rights reserved.</p>
          <p>Made with <span className="text-red-400">oefa S/W</span> in Bangladesh</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
