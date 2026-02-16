import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, HeartPulse, GraduationCap, Banknote, ShoppingCart, Factory } from "lucide-react";

const industries = [
  { icon: Banknote, title: "Financial Services", description: "Secure, compliant fintech solutions for banking, insurance, and investment firms." },
  { icon: HeartPulse, title: "Healthcare", description: "HIPAA-compliant platforms for telemedicine, EMR systems, and health analytics." },
  { icon: ShoppingCart, title: "Retail & E-Commerce", description: "Scalable e-commerce platforms with AI-powered personalization engines." },
  { icon: GraduationCap, title: "Education", description: "EdTech solutions including LMS platforms and interactive learning experiences." },
  { icon: Factory, title: "Manufacturing", description: "IoT-enabled smart factory solutions and supply chain optimization." },
  { icon: Building2, title: "Real Estate", description: "PropTech platforms for property management and virtual tours." },
];

const approaches = [
  { step: "01", title: "Assessment", description: "Comprehensive analysis of your current technology landscape and business objectives." },
  { step: "02", title: "Strategy", description: "Develop a tailored digital transformation roadmap aligned with your goals." },
  { step: "03", title: "Implementation", description: "Execute the strategy with agile methodologies and continuous feedback loops." },
  { step: "04", title: "Optimization", description: "Continuous monitoring, optimization, and strategic pivots as needed." },
];

const Consulting = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="Enterprise Consulting"
        description="Strategic technology advisory to align your IT infrastructure with business objectives and drive digital transformation."
        image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80"
      />

      {/* Strategy Approach */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle label="Our Approach" title="Strategic Consulting Framework" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approaches.map((a, i) => (
              <AnimatedSection key={a.step} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-8 hover-lift h-full">
                  <span className="text-3xl font-bold text-primary/30">{a.step}</span>
                  <h3 className="text-lg font-bold text-foreground mt-3 mb-2">{a.title}</h3>
                  <p className="text-sm text-muted-foreground">{a.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle label="Industries" title="Industries We Serve" description="Deep domain expertise across diverse industry verticals." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <AnimatedSection key={ind.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-8 hover-lift h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <ind.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{ind.title}</h3>
                  <p className="text-sm text-muted-foreground">{ind.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-12 md:p-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Transform Your Business?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">Schedule a free consultation with our enterprise architects to explore how we can accelerate your digital journey.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors glow">
                Schedule Consultation <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Consulting;
