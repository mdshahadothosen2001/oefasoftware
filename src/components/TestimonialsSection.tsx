import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { FadeIn } from "@/components/SectionWrapper";
import AnimatedCounter from "@/components/AnimatedCounter";

const testimonials = [
  {
    name: "Sarah Mitchell",
    initials: "SM",
    role: "CEO, RetailMax",
    rating: 5,
    quote:
      "OEFA delivered our entire e-commerce platform 2 weeks ahead of schedule. The attention to detail and communication throughout the project was outstanding. Our conversion rate jumped 40% after launch.",
  },
  {
    name: "Ahmed Al-Karimi",
    initials: "AK",
    role: "CTO, MediCore Health",
    rating: 5,
    quote:
      "The ERP system OEFA built completely transformed how we manage our 12 clinics. Complex workflows that used to take hours now happen automatically. Best tech investment we've made.",
  },
  {
    name: "Lisa Tran",
    initials: "LT",
    role: "Founder, SwiftDeliver",
    rating: 5,
    quote:
      "Our Flutter app hit 100k downloads in the first 3 months. OEFA understood our vision perfectly and built exactly what we needed — on time and on budget.",
  },
  {
    name: "Marcus Johnson",
    initials: "MJ",
    role: "Director of Operations, LogiTrack",
    rating: 5,
    quote:
      "We evaluated 6 agencies before choosing OEFA. The technical depth of their team is unmatched. Our fleet management system handles 500+ vehicles flawlessly.",
  },
  {
    name: "Priya Sharma",
    initials: "PS",
    role: "Product Manager, FinanceFlow",
    rating: 5,
    quote:
      "OEFA built our SaaS platform from scratch in 4 months. The architecture they chose scaled from 50 to 2,000 users without a single issue. Truly impressive team.",
  },
  {
    name: "David Chen",
    initials: "DC",
    role: "Co-Founder, EduLearn",
    rating: 5,
    quote:
      "Working with OEFA felt like having an in-house team. Weekly demos, transparent communication, zero surprises. They delivered a world-class LMS platform.",
  },
];

const trustBar = [
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 4.9, suffix: "/5", label: "Average Rating", isDecimal: true },
  { value: 6, suffix: "+", label: "Years of Excellence" },
];

function useVisibleCount() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setCount(1);
      else if (window.innerWidth < 1024) setCount(2);
      else setCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

const TestimonialsSection = () => {
  const visible = useVisibleCount();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonials.length;
  const maxIndex = total - visible;

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(next, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, next]);

  const handleManualNav = (fn: () => void) => {
    if (timerRef.current) clearInterval(timerRef.current);
    fn();
  };

  const dotCount = maxIndex + 1;

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-navy">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-electric/[0.06] blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 relative z-10">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-14">
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold gradient-text mb-3 block">
              Client Love
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[42px] font-bold text-primary-foreground tracking-tight mb-3">
              What Our Clients Say
            </h2>
            <p className="text-primary-foreground/45 text-base md:text-lg max-w-lg mx-auto font-body">
              Trusted by startups, SMEs, and enterprises across the globe
            </p>
          </div>
        </FadeIn>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{ x: `calc(-${current} * (100% / ${visible} + 20px / ${visible}))` }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ gap: 20 }}
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  className="flex-shrink-0"
                  style={{ width: `calc((100% - ${(visible - 1) * 20}px) / ${visible})` }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="group relative p-7 rounded-xl border border-primary-foreground/[0.05] bg-[#111827] hover:border-electric/30 hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col">
                    {/* Decorative quote */}
                    <span className="absolute top-5 left-6 text-5xl font-serif gradient-text opacity-20 leading-none select-none pointer-events-none">
                      "
                    </span>

                    {/* Stars */}
                    <div className="flex gap-0.5 mb-5 mt-2">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star
                          key={j}
                          size={15}
                          className="fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-[15px] text-primary-foreground/[0.85] leading-[1.8] font-body flex-1">
                      "{t.quote}"
                    </p>

                    {/* Divider */}
                    <div className="h-px bg-primary-foreground/[0.07] my-5" />

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-sm font-heading font-bold text-accent-foreground shrink-0">
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-heading text-[15px] font-semibold text-primary-foreground">
                          {t.name}
                        </p>
                        <p className="text-[13px] font-heading gradient-text">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => handleManualNav(prev)}
            className="absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-primary-foreground/10 bg-navy/80 backdrop-blur flex items-center justify-center text-primary-foreground/50 hover:text-primary-foreground hover:border-electric/40 hover:bg-electric/10 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => handleManualNav(next)}
            className="absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-primary-foreground/10 bg-navy/80 backdrop-blur flex items-center justify-center text-primary-foreground/50 hover:text-primary-foreground hover:border-electric/40 hover:bg-electric/10 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: dotCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => handleManualNav(() => setCurrent(i))}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-7 gradient-bg"
                  : "w-2 bg-primary-foreground/20 hover:bg-primary-foreground/40"
              }`}
            />
          ))}
        </div>

        {/* Trust bar */}
        <FadeIn delay={0.2}>
          <div className="mt-16 pt-10 border-t border-primary-foreground/[0.07]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              {trustBar.map((stat, i) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <span className="text-3xl md:text-4xl font-heading font-bold gradient-text">
                    {stat.isDecimal ? (
                      <>4.9{stat.suffix}</>
                    ) : (
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    )}
                  </span>
                  <span className="text-sm text-primary-foreground/40 mt-1 font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default TestimonialsSection;
