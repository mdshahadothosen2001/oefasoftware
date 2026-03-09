import { useState } from "react";
import { Link } from "react-router-dom";
import { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, MapPin, Phone, Send, Home, ChevronRight, Clock, Shield,
  MessageSquare, FileCheck, Linkedin, Twitter, Github, Instagram,
  CheckCircle2, ChevronDown, Lock,
} from "lucide-react";

const services = [
  "Mobile App Development", "Web Development", "E-commerce", "ERP System",
  "SaaS Development", "API Integration", "UI/UX Design", "Other",
];
const budgets = ["Under $5k", "$5k–$15k", "$15k–$50k", "$50k–$100k", "$100k+"];
const timelines = ["ASAP", "1–3 months", "3–6 months", "6+ months"];

const faqs = [
  { q: "How long does it take to build a mobile app?", a: "Typically 3–6 months depending on complexity. Simple apps can launch in 6–8 weeks." },
  { q: "Do you sign NDAs?", a: "Yes, we sign NDAs before any project discussions." },
  { q: "What is your payment structure?", a: "We work with milestone-based payments: 30% upfront, 40% at mid-point, 30% on delivery." },
  { q: "Do you provide post-launch support?", a: "Yes, all projects include 3 months free support. Extended plans available." },
  { q: "Can you work with our existing team?", a: "Absolutely, we offer flexible engagement models including staff augmentation." },
];

const inputClass =
  "w-full px-4 py-3 rounded-button border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-colors";

const Contact = () => {
  const [form, setForm] = useState({
    name: "", email: "", company: "", service: "", budget: "", timeline: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    else if (form.name.trim().length > 100) e.name = "Max 100 characters";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Invalid email";
    if (form.company.trim().length > 100) e.company = "Max 100 characters";
    if (!form.service) e.service = "Please select a service";
    if (!form.budget) e.budget = "Please select a budget";
    if (!form.timeline) e.timeline = "Please select a timeline";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length > 2000) e.message = "Max 2000 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const set = (key: string, val: string) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => { const n = { ...prev }; delete n[key]; return n; });
  };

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
              <Link to="/" className="hover:text-primary-foreground/80 transition-colors flex items-center gap-1"><Home size={14} /> Home</Link>
              <ChevronRight size={14} />
              <span className="text-primary-foreground">Contact</span>
            </nav>
          </FadeIn>
          <FadeIn delay={0.05}>
            <Badge variant="gradient" className="mb-4">Start Your Project</Badge>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-[56px] font-bold mb-5 leading-tight">
              Let's Build Something <span className="gradient-text">Great Together</span>
            </h1>
            <p className="text-lg text-primary-foreground/60 max-w-2xl mb-8">
              Tell us about your project and we'll get back to you within 24 hours
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: MessageSquare, text: "Free Consultation" },
                { icon: FileCheck, text: "NDA on Request" },
                { icon: Clock, text: "Response within 24hrs" },
              ].map((b) => (
                <div key={b.text} className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary-foreground/15 text-sm text-primary-foreground/70">
                  <b.icon size={14} className="text-accent" /> {b.text}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Main 2-col */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left — Info */}
            <div className="lg:col-span-2 space-y-6">
              <FadeIn>
                {/* Location */}
                <div className="p-6 rounded-card border border-border bg-card">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-button gradient-bg flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold mb-1">Office Location</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        OEFA Agency HQ<br />
                        Level 8, Tech tower<br />
                        Dhaka, Bangladesh
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.05}>
                <div className="p-6 rounded-card border border-border bg-card space-y-5">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-button gradient-bg flex items-center justify-center shrink-0">
                      <Mail size={18} className="text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold mb-1 text-sm">Email</p>
                      <a href="mailto:hello@oefa.agency" className="text-sm text-muted-foreground hover:text-accent transition-colors block">hello@oefa.agency</a>
                      <a href="mailto:support@oefa.agency" className="text-sm text-muted-foreground hover:text-accent transition-colors block">support@oefa.agency</a>
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-button gradient-bg flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold mb-1 text-sm">Phone</p>
                      <p className="text-sm text-muted-foreground">+971 50 123 4567</p>
                      <p className="text-sm text-muted-foreground">+971 4 567 8901</p>
                    </div>
                  </div>
                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-button gradient-bg flex items-center justify-center shrink-0">
                      <Clock size={18} className="text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold mb-1 text-sm">Business Hours</p>
                      <p className="text-sm text-muted-foreground">Mon – Fri: 9:00 AM – 7:00 PM (GST)</p>
                      <p className="text-sm text-muted-foreground">Saturday: 10:00 AM – 3:00 PM</p>
                      <p className="text-sm text-muted-foreground">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Map - Dhaka, Bangladesh */}
              <FadeIn delay={0.1}>
                <div className="aspect-[4/3] rounded-card overflow-hidden">
                  <iframe
                    title="OEFA Office - Dhaka, Bangladesh"
                    src="https://www.google.com/maps?q=23.8103,90.4125&z=14&output=embed"
                    width="100%"
                    height="100%"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{ border: 0 }}
                  />
                </div>
              </FadeIn>

              {/* Socials */}
              <FadeIn delay={0.12}>
                <div className="flex gap-3">
                  {[
                    { icon: Linkedin, label: "LinkedIn" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Github, label: "GitHub" },
                    { icon: Instagram, label: "Instagram" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      aria-label={s.label}
                      className="w-10 h-10 rounded-button border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-colors"
                    >
                      <s.icon size={18} />
                    </a>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <FadeIn delay={0.08}>
                <div className="p-8 rounded-card border border-border bg-card shadow-lg">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-16"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                          className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6"
                        >
                          <CheckCircle2 size={36} className="text-accent-foreground" />
                        </motion.div>
                        <h3 className="font-heading text-2xl font-bold mb-3">Message Sent!</h3>
                        <p className="text-muted-foreground mb-6">Thank you! We'll get back to you within 24 hours.</p>
                        <button
                          onClick={() => {
                            setSubmitted(false);
                            setForm({ name: "", email: "", company: "", service: "", budget: "", timeline: "", message: "" });
                          }}
                          className="text-sm text-accent hover:underline"
                        >
                          Send another message
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <h2 className="font-heading text-xl font-bold mb-6">Send Us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                          <div className="grid sm:grid-cols-2 gap-5">
                            <Field label="Full Name" error={errors.name}>
                              <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} placeholder="John Doe" />
                            </Field>
                            <Field label="Email Address" error={errors.email}>
                              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputClass} placeholder="john@company.com" />
                            </Field>
                          </div>
                          <Field label="Company Name" error={errors.company}>
                            <input type="text" value={form.company} onChange={(e) => set("company", e.target.value)} className={inputClass} placeholder="Your company" />
                          </Field>
                          <div className="grid sm:grid-cols-3 gap-5">
                            <Field label="Service Needed" error={errors.service}>
                              <select value={form.service} onChange={(e) => set("service", e.target.value)} className={inputClass}>
                                <option value="">Select service</option>
                                {services.map((s) => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </Field>
                            <Field label="Budget Range" error={errors.budget}>
                              <select value={form.budget} onChange={(e) => set("budget", e.target.value)} className={inputClass}>
                                <option value="">Select budget</option>
                                {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                              </select>
                            </Field>
                            <Field label="Timeline" error={errors.timeline}>
                              <select value={form.timeline} onChange={(e) => set("timeline", e.target.value)} className={inputClass}>
                                <option value="">Select timeline</option>
                                {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
                              </select>
                            </Field>
                          </div>
                          <Field label="Message" error={errors.message}>
                            <textarea rows={4} value={form.message} onChange={(e) => set("message", e.target.value)} className={`${inputClass} resize-none`} placeholder="Tell us about your project..." />
                          </Field>
                          <button type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-3.5 rounded-button gradient-bg text-accent-foreground font-semibold hover:opacity-90 transition-opacity">
                            Send Message <Send size={16} />
                          </button>
                          <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1.5">
                            <Lock size={12} /> Your information is 100% secure and never shared.
                          </p>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10 text-center">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </FadeIn>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.04}>
                <div className="rounded-card border border-border bg-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-sm pr-4">{faq.q}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={18} className="text-muted-foreground shrink-0" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
  <div>
    <label className="block text-sm font-medium mb-1.5">{label}</label>
    {children}
    {error && <p className="text-xs text-destructive mt-1">{error}</p>}
  </div>
);

export default Contact;
