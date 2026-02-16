import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { jobs } from "@/data/jobs";
import { MapPin, Clock, Briefcase, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<typeof jobs[number] | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSelectedJob(null);
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="Join Our Team"
        description="Build the future of technology with a team of passionate engineers, designers, and strategists."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      {/* Culture */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="rounded-2xl overflow-hidden aspect-video">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Team culture" className="w-full h-full object-cover" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3 block">Our Culture</span>
              <h2 className="text-3xl font-bold text-foreground mb-6">A Culture of Growth & Innovation</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At Evolve Solution, we foster an environment where creativity thrives and every team member has the opportunity to make an impact. We believe in continuous learning, open collaboration, and celebrating wins together.
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {["Remote-first flexible work environment", "Continuous learning & conference budgets", "Health & wellness benefits", "Equity participation for all employees"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionTitle label="Open Positions" title="Current Opportunities" />
          <div className="max-w-4xl mx-auto space-y-4">
            {jobs.map((job, i) => (
              <AnimatedSection key={job.title} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover-lift">
                  <div>
                    <h3 className="font-bold text-foreground">{job.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 mb-2">{job.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Briefcase size={12} /> {job.department}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {job.location}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {job.type}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap"
                  >
                    Apply Now
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card rounded-2xl p-8 max-w-lg w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setSelectedJob(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
              <h3 className="text-xl font-bold text-foreground mb-1">Apply for {selectedJob.title}</h3>
              <p className="text-sm text-muted-foreground mb-6">{selectedJob.department} · {selectedJob.location}</p>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <span className="text-primary text-2xl">✓</span>
                  </div>
                  <p className="text-foreground font-semibold">Application Submitted!</p>
                  <p className="text-sm text-muted-foreground mt-1">We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { name: "name", label: "Full Name", type: "text" },
                    { name: "email", label: "Email", type: "email" },
                    { name: "phone", label: "Phone", type: "tel" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">{field.label}</label>
                      <input
                        type={field.type}
                        required
                        value={formData[field.name as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        className="w-full h-10 rounded-lg border border-border bg-muted/30 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Cover Letter</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-lg border border-border bg-muted/30 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>
                  <button type="submit" className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                    Submit Application
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Careers;
