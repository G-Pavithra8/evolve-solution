import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const AboutPreview = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3 block">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
              Pioneering Technology Solutions Since 2019
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Evolve Solution is a global technology consulting firm that partners with enterprises
              to deliver transformative digital solutions. With a team of 80+ expert developers and
              consultants, we've successfully delivered 750+ projects across diverse industries.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Target className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">Our Mission</h4>
                  <p className="text-sm text-muted-foreground mt-1">To empower businesses with innovative technology that drives sustainable growth.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Eye className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">Our Vision</h4>
                  <p className="text-sm text-muted-foreground mt-1">To be the most trusted technology partner for enterprises worldwide.</p>
                </div>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Learn More About Us <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
