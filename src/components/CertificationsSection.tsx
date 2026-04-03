import { Award } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const certs = [
  { title: "Java Full stack Web Development", org: "Qspider ", year: "Ongoing" },
  { title: "Full Stack Web Development Certification", org: "Internshala", year: "6 Months" },
  { title: "Full stack Web Developer", org: "ApnaCollege.com", year: "2024" },
];

const CertificationsSection = () => (
  <section id="certifications" className="section-padding bg-secondary/30">
    <div className="container mx-auto">
      <SectionHeading title="Certifications" />
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {certs.map((c, i) => (
          <AnimatedSection key={c.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -4 }}
              className="glass-card p-6 text-center group hover:border-primary/40 transition-colors"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Award size={22} />
              </div>
              <h3 className="font-semibold text-sm mb-1">{c.title}</h3>
              <p className="text-xs text-muted-foreground">
                {" "}
                <b>{c.org}</b> · Duration {c.year}
              </p>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
