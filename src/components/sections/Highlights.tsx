import { Lightbulb, Zap, Globe } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const highlights = [
  {
    icon: Lightbulb,
    title: "Digital Transformation Experts",
    description: "We help enterprises navigate complex digital transformations with strategic roadmaps and proven methodologies.",
  },
  {
    icon: Zap,
    title: "Agile & Scalable Solutions",
    description: "Our agile teams deliver high-quality solutions rapidly, ensuring your business stays ahead of the competition.",
  },
  {
    icon: Globe,
    title: "Global Technology Consulting",
    description: "With a worldwide presence, we bring deep industry expertise and technical knowledge to every engagement.",
  },
];

const Highlights = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-8 hover-lift group h-full">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
