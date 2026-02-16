import { Code, Globe, Smartphone, Cloud, Palette, Brain } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Full Stack Development",
    description: "End-to-end web application development with modern tech stacks and scalable architecture.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Responsive, fast, and SEO-optimized websites that drive engagement and conversions.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile apps built for performance and user experience.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Cloud migration, infrastructure management, and DevOps automation at scale.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that blends aesthetics with functionality for seamless experiences.",
  },
  {
    icon: Brain,
    title: "AI Solutions",
    description: "Machine learning, NLP, and intelligent automation to supercharge your business operations.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Services</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="glass-card rounded-xl p-8 hover-lift group cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <service.icon className="text-primary" size={28} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
