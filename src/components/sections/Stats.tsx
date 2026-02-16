import { useEffect, useState, useRef } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const stats = [
  { value: 750, suffix: "+", label: "Projects Delivered" },
  { value: 300, suffix: "+", label: "Enterprise Clients" },
  { value: 7, suffix: "+", label: "Years Experience" },
  { value: 80, suffix: "+", label: "Expert Developers" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 50;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-gradient">
      {count}{suffix}
    </div>
  );
};

const Stats = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="glass-card rounded-2xl p-12 md:p-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <Counter target={stat.value} suffix={stat.suffix} />
                  <p className="mt-3 text-sm text-muted-foreground font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Stats;
