import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Shield, Users, Clock, Layers, Cloud, Award, Target, Eye, Heart, Lightbulb } from "lucide-react";

const values = [
  { icon: Shield, title: "Integrity", description: "We uphold the highest ethical standards in everything we do." },
  { icon: Users, title: "Collaboration", description: "We work as one team with our clients to achieve shared goals." },
  { icon: Lightbulb, title: "Innovation", description: "We constantly push boundaries to deliver cutting-edge solutions." },
  { icon: Heart, title: "Client Success", description: "Our clients' success is the ultimate measure of our performance." },
];

const leaders = [
  { name: "James Mitchell", role: "CEO & Founder", initials: "JM" },
  { name: "Sarah Chen", role: "Chief Technology Officer", initials: "SC" },
  { name: "David Park", role: "VP of Engineering", initials: "DP" },
  { name: "Lisa Rodriguez", role: "Head of Design", initials: "LR" },
];

const whyUs = [
  { icon: Award, text: "Experienced Developers with 7+ years average experience" },
  { icon: Target, text: "Transparent Process with real-time project tracking" },
  { icon: Clock, text: "24/7 Support with dedicated account managers" },
  { icon: Layers, text: "Scalable Architecture built for enterprise growth" },
  { icon: Cloud, text: "Cloud Expertise across AWS, Azure, and GCP" },
  { icon: Eye, text: "Quality Assurance with comprehensive testing" },
];

const process = [
  { step: "01", title: "Discovery", description: "We analyze your business needs and define project scope." },
  { step: "02", title: "Strategy", description: "Our architects design the optimal technical solution." },
  { step: "03", title: "Development", description: "Agile sprints deliver working software incrementally." },
  { step: "04", title: "Testing", description: "Rigorous QA ensures reliability and performance." },
  { step: "05", title: "Deployment", description: "Smooth launch with monitoring and optimization." },
  { step: "06", title: "Support", description: "Ongoing maintenance and continuous improvement." },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="About Evolve Solution"
        description="A global technology consulting firm pioneering digital transformation for enterprises since 2019."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      {/* Overview */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Pioneering Technology Solutions Since 2019
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Evolve Solution was founded with a vision to bridge the gap between cutting-edge technology and real business outcomes. Today, we are a team of 80+ professionals serving 300+ enterprise clients globally.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our expertise spans full-stack engineering, cloud infrastructure, AI/ML, and strategic IT consulting. We pride ourselves on delivering solutions that are not just technically excellent, but strategically aligned with our clients' business objectives.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"><Target className="text-primary" size={20} /></div>
                  <div><h4 className="font-semibold text-foreground text-sm">Mission</h4><p className="text-xs text-muted-foreground mt-1">Empower businesses through innovative technology.</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"><Eye className="text-primary" size={20} /></div>
                  <div><h4 className="font-semibold text-foreground text-sm">Vision</h4><p className="text-xs text-muted-foreground mt-1">Be the most trusted global tech partner.</p></div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle label="Our Values" title="What Drives Us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-8 text-center hover-lift h-full">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <v.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle label="Leadership" title="Meet Our Team" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leaders.map((l, i) => (
              <AnimatedSection key={l.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-8 text-center hover-lift">
                  <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary text-xl font-bold">
                    {l.initials}
                  </div>
                  <h3 className="font-bold text-foreground">{l.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{l.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle label="Why Us" title="Why Choose Evolve Solution" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {whyUs.map((item, i) => (
              <AnimatedSection key={item.text} delay={i * 0.08}>
                <div className="flex items-start gap-4 glass-card rounded-xl p-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle label="Our Process" title="How We Work" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {process.map((p, i) => (
              <AnimatedSection key={p.step} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-8 hover-lift">
                  <span className="text-3xl font-bold text-primary/30">{p.step}</span>
                  <h3 className="text-lg font-bold text-foreground mt-2 mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
