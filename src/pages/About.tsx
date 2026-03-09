import SectionWrapper, { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { teamMembers, stats } from "@/data/siteData";
import AnimatedCounter from "@/components/AnimatedCounter";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const About = () => (
  <>
    <section className="bg-navy text-primary-foreground pt-32 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <FadeIn>
          <Badge variant="gradient" className="mb-4">About Us</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Building the <span className="gradient-text">Future</span>, Together
          </h1>
          <p className="text-lg text-primary-foreground/60 max-w-2xl">
            We're a team of passionate engineers, designers, and strategists dedicated to crafting exceptional digital experiences.
          </p>
        </FadeIn>
      </div>
    </section>

    <SectionWrapper>
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <FadeIn>
          <h2 className="font-heading text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            At OEFA, we believe technology should empower businesses to achieve their full potential. We combine technical excellence with creative thinking to deliver solutions that make a real impact.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Founded with a vision to bridge the gap between ideas and execution, we've grown into a trusted partner for startups and enterprises alike.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="p-6 rounded-card border border-border bg-card text-center">
                <div className="text-2xl font-heading font-bold gradient-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <FadeIn>
        <h2 className="font-heading text-3xl font-bold mb-8">Our Team</h2>
      </FadeIn>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {teamMembers.map((member, i) => (
          <FadeIn key={member.name} delay={i * 0.1}>
            <div className="text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-muted mb-3" />
              <h3 className="font-heading text-sm font-semibold">{member.name}</h3>
              <p className="text-xs text-muted-foreground">{member.role}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>

    <SectionWrapper dark>
      <div className="text-center max-w-2xl mx-auto">
        <FadeIn>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Join our team</h2>
          <p className="text-primary-foreground/60 mb-8">We're always looking for talented people who share our passion for excellence.</p>
          <Link to="/careers" className="inline-flex items-center gap-2 px-8 py-4 rounded-button gradient-bg text-accent-foreground font-semibold hover:opacity-90 transition-opacity">
            View Open Positions <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </div>
    </SectionWrapper>
  </>
);

export default About;
