import SectionWrapper, { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { processSteps } from "@/data/siteData";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Process = () => (
  <>
    <section className="bg-navy text-primary-foreground pt-32 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <FadeIn>
          <Badge variant="gradient" className="mb-4">Our Process</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            How We <span className="gradient-text">Work</span>
          </h1>
          <p className="text-lg text-primary-foreground/60 max-w-2xl">
            A proven methodology that turns ideas into exceptional digital products.
          </p>
        </FadeIn>
      </div>
    </section>

    <SectionWrapper>
      <div className="max-w-3xl mx-auto">
        {processSteps.map((step, i) => (
          <FadeIn key={step.step} delay={i * 0.1}>
            <div className="flex gap-6 mb-12 last:mb-0">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-sm font-bold text-accent-foreground flex-shrink-0">
                  {step.step}
                </div>
                {i < processSteps.length - 1 && <div className="w-px flex-1 bg-border mt-3" />}
              </div>
              <div className="pb-8">
                <h3 className="font-heading text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>

    <SectionWrapper dark>
      <div className="text-center max-w-2xl mx-auto">
        <FadeIn>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Ready to start?</h2>
          <p className="text-primary-foreground/60 mb-8">Let's begin with a free consultation to understand your needs.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-button gradient-bg text-accent-foreground font-semibold hover:opacity-90 transition-opacity">
            Book a Call <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </div>
    </SectionWrapper>
  </>
);

export default Process;
