import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Abstract technology background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center pt-24">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight animate-fade-up max-w-4xl mx-auto">
          Redefining Innovation with{" "}
          <span className="text-gradient">Scalable Digital Solutions</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-up-delay-1">
          Evolve Solution transforms businesses with cutting-edge technology,
          agile development, and future-ready solutions.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up-delay-2">
          <a
            href="#services"
            className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity glow"
          >
            Get Started
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
          >
            Talk to Experts
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
