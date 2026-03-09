import SectionWrapper, { FadeIn } from "@/components/SectionWrapper";
import Badge from "@/components/Badge";
import { careers } from "@/data/siteData";
import { Briefcase, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Careers = () => (
  <>
    <section className="bg-navy text-primary-foreground pt-32 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <FadeIn>
          <Badge variant="gradient" className="mb-4">Careers</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Join Our <span className="gradient-text">Team</span>
          </h1>
          <p className="text-lg text-primary-foreground/60 max-w-2xl">
            Build your career while building amazing products. We're looking for talented people who love what they do.
          </p>
        </FadeIn>
      </div>
    </section>

    <SectionWrapper>
      <FadeIn>
        <h2 className="font-heading text-2xl font-bold mb-8">Open Positions</h2>
      </FadeIn>
      <div className="space-y-4 max-w-3xl">
        {careers.map((job, i) => (
          <FadeIn key={job.id} delay={i * 0.1}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-card border border-border bg-card hover:shadow-deep transition-all duration-300 gap-4">
              <div>
                <h3 className="font-heading font-semibold">{job.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Briefcase size={14} /> {job.department}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                  <Badge variant="outline">{job.type}</Badge>
                </div>
              </div>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-button text-sm font-semibold gradient-bg text-accent-foreground hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Apply Now
              </Link>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>

    <SectionWrapper dark>
      <div className="text-center max-w-2xl mx-auto">
        <FadeIn>
          <h2 className="font-heading text-3xl font-bold mb-4">Don't see your role?</h2>
          <p className="text-primary-foreground/60 mb-8">We're always on the lookout for exceptional talent. Send us your resume.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-button gradient-bg text-accent-foreground font-semibold hover:opacity-90 transition-opacity">
            Get in Touch
          </Link>
        </FadeIn>
      </div>
    </SectionWrapper>
  </>
);

export default Careers;
