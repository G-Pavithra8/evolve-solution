import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { services } from "@/data/services";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="Our Services"
        description="Comprehensive technology solutions designed for enterprise-grade performance, security, and scalability."
        image="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container mx-auto px-6 space-y-20">
          {services.map((service, i) => (
            <AnimatedSection key={service.slug} delay={0.1}>
              <div className="glass-card rounded-2xl p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-10">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                        <service.icon className="text-primary" size={28} />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.overview}</p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      Get Started <ArrowRight size={14} />
                    </Link>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-4">Key Features</h4>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={16} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <h4 className="font-semibold text-foreground mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((t) => (
                        <span key={t} className="text-xs bg-muted/50 text-muted-foreground px-3 py-1.5 rounded-full border border-border">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
