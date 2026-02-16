import { Users, Eye, Headphones, Server, CloudCog } from "lucide-react";

const features = [
  { icon: Users, text: "Experienced Developers" },
  { icon: Eye, text: "Transparent Process" },
  { icon: Headphones, text: "24/7 Support" },
  { icon: Server, text: "Scalable Architecture" },
  { icon: CloudCog, text: "Cloud Expertise" },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Why Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose Evolve Solution</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((f) => (
            <div key={f.text} className="glass-card rounded-xl p-6 text-center hover-lift">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <f.icon className="text-primary" size={22} />
              </div>
              <p className="text-sm font-medium text-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
