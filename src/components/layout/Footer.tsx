import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Send } from "lucide-react";
import { useState } from "react";

const footerLinks = {
  company: [
    { label: "About Us", to: "/about" },
    { label: "Careers", to: "/careers" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ],
  services: [
    { label: "Full Stack Engineering", to: "/services" },
    { label: "Cloud & DevOps", to: "/services" },
    { label: "AI & Machine Learning", to: "/services" },
    { label: "IT Consulting", to: "/consulting" },
    { label: "UI/UX Engineering", to: "/services" },
  ],
  resources: [
    { label: "Case Studies", to: "/consulting" },
    { label: "Documentation", to: "/blog" },
    { label: "Tech Stack", to: "/about" },
    { label: "Privacy Policy", to: "/" },
  ],
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (!email) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    setSubscribed(true);
    setEmail("");

    setTimeout(() => {
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-xl font-extrabold uppercase tracking-wider text-foreground">
              Evolve <span className="text-gradient">Solution</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-sm">
              Engineering digital excellence for future-ready enterprises. We transform businesses through innovative technology solutions and strategic consulting.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-foreground capitalize mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-semibold text-foreground">Subscribe to our newsletter</h4>
            <p className="text-sm text-muted-foreground mt-1">
              Stay updated with the latest in technology and innovation.
            </p>
          </div>

          <div className="flex flex-col w-full md:w-auto">
            <div className="flex items-center gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 md:w-64 h-10 rounded-lg border border-border bg-muted/30 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                onClick={handleSubscribe}
                className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <Send size={14} /> Subscribe
              </button>
            </div>

            {subscribed && (
              <p className="text-green-400 text-sm mt-2">
                Successfully subscribed!
              </p>
            )}
          </div>
        </div>

        {/* Contact & Copyright */}
        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-primary" /> evolvesolution20@gmail.com
            </span>
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-primary" /> +1 (555) 123-4567
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-primary" /> Olympia Technology Park, Guindy, Chennai
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Evolve Solution. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
