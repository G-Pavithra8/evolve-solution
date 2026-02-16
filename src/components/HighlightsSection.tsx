import { Lightbulb, Zap, Award } from "lucide-react";

const highlights = [
  {
    icon: Lightbulb,
    title: "Smart Solutions for Startups",
    description: "Tailored tech strategies that scale with your growth and vision.",
  },
  {
    icon: Zap,
    title: "Faster Development & Agile Delivery",
    description: "Rapid sprints, transparent processes, and on-time project delivery.",
  },
  {
    icon: Award,
    title: "500+ Projects | 5+ Years",
    description: "Proven track record of delivering excellence across industries.",
  },
];

const HighlightsSection = () => {
  return (
    <section className="relative z-10 -mt-20 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className={`glass-card rounded-xl p-8 hover-lift animate-fade-up-delay-${i + 1}`}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
