import SectionWrapper, { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { pricingPlans } from "@/data/siteData";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => (
  <>
    <section className="bg-navy text-primary-foreground pt-32 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <FadeIn>
          <Badge variant="gradient" className="mb-4">Pricing</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Transparent <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-lg text-primary-foreground/60 max-w-2xl">
            Choose a plan that fits your project scope. All plans include our commitment to quality.
          </p>
        </FadeIn>
      </div>
    </section>

    <SectionWrapper>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {pricingPlans.map((plan, i) => (
          <FadeIn key={plan.name} delay={i * 0.1}>
            <div className={`p-8 rounded-card border h-full flex flex-col ${plan.popular ? "border-accent gradient-border shadow-deep" : "border-border bg-card"}`}>
              {plan.popular && <Badge variant="gradient" className="self-start mb-4">Most Popular</Badge>}
              <h3 className="font-heading text-xl font-semibold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">{plan.description}</p>
              <div className="font-heading text-4xl font-bold mb-6">
                {plan.price === "Custom" ? "Custom" : <>
                  <span className="text-lg align-top">$</span>{plan.price}
                </>}
              </div>
              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check size={16} className="text-accent mt-0.5 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`text-center py-3 rounded-button font-semibold text-sm transition-all ${
                  plan.popular
                    ? "gradient-bg text-accent-foreground hover:opacity-90"
                    : "border border-border text-foreground hover:bg-muted"
                }`}
              >
                Get Started
              </Link>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  </>
);

export default Pricing;
