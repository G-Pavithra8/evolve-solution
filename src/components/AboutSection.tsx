import aboutImage from "@/assets/about-image.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">About Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Driving Digital Transformation Since 2019
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Evolve Solution is a global IT company dedicated to empowering businesses through innovative technology solutions. We specialize in building robust, scalable, and future-ready digital products that accelerate growth.
            </p>
            <div className="space-y-4">
              <div className="glass-card rounded-lg p-5">
                <h4 className="font-semibold text-foreground mb-1">Our Mission</h4>
                <p className="text-sm text-muted-foreground">
                  To deliver world-class technology solutions that empower businesses to thrive in the digital era.
                </p>
              </div>
              <div className="glass-card rounded-lg p-5">
                <h4 className="font-semibold text-foreground mb-1">Our Vision</h4>
                <p className="text-sm text-muted-foreground">
                  To become a trusted global partner for digital innovation, enabling organizations to achieve their full potential.
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src={aboutImage}
              alt="Evolve Solution team working"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
