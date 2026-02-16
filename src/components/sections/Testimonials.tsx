import { Quote } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    quote: "Evolve Solution transformed our entire digital infrastructure. Their team delivered a scalable platform that handles 10x our previous traffic with zero downtime.",
    name: "Sarah Chen",
    role: "CTO, TechVentures Inc.",
    avatar: "SC",
  },
  {
    quote: "The AI-powered analytics solution they built gives us insights we never had before. Our decision-making speed improved by 40% in the first quarter.",
    name: "Michael Rodriguez",
    role: "VP Engineering, DataFlow Corp",
    avatar: "MR",
  },
  {
    quote: "Professional, responsive, and technically brilliant. Their cloud migration strategy saved us $200K annually while improving performance across the board.",
    name: "Emily Thompson",
    role: "Director of IT, GlobalRetail",
    avatar: "ET",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <SectionTitle
          label="Testimonials"
          title="What Our Clients Say"
          description="Trusted by leading enterprises across industries."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-8 h-full flex flex-col">
                <Quote className="text-primary/30 mb-4" size={32} />
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
