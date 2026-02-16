import { MapPin, Clock } from "lucide-react";

const jobs = [
  { title: "Senior React Developer", location: "Remote", type: "Full-Time" },
  { title: "Backend Engineer (Node.js)", location: "Hybrid", type: "Full-Time" },
  { title: "UI/UX Designer", location: "Remote", type: "Contract" },
];

const CareersSection = () => {
  return (
    <section id="careers" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Join Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Careers at Evolve</h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="glass-card rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover-lift"
            >
              <div>
                <h3 className="font-semibold text-foreground">{job.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
                </div>
              </div>
              <a
                href="#contact"
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity text-center"
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
