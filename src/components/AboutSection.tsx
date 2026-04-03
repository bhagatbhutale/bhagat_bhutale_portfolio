import { Code2, Database, Layout, Server } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const highlights = [
  { icon: Layout, label: "Frontend", desc: "React, Next.js, Tailwind" },
  { icon: Server, label: "Backend", desc: "Node.js, Express, APIs" },
  { icon: Database, label: "Database", desc: "MongoDB, PostgreSQL" },
  { icon: Code2, label: "DevOps", desc: "Git, Docker, Vercel" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto">
      <SectionHeading title="About Me" />

      <div className="max-w-3xl mx-auto">
        <AnimatedSection>
          <div className="glass-card p-8 md:p-10 mb-10">
            <p className="text-muted-foreground leading-relaxed text-lg">
              Hi, I'm Bhagat Bhutale — a passionate Full Stack Developer with a
              strong interest in building modern, scalable web applications. I
              specialize in the MERN stack and have developed projects ranging
              from full-stack platforms to AI-powered tools. I enjoy turning
              ideas into real-world applications and continuously improving my
              skills in both frontend and backend development. As a fresher, I
              am eager to begin my career in software development, contribute to
              impactful projects, and grow in a collaborative environment. I
              believe in continuous learning, clean coding practices, and
              building user-focused solutions.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map(({ icon: Icon, label, desc }, i) => (
            <AnimatedSection key={label} delay={i * 0.1}>
              <div className="glass-card p-5 text-center group hover:border-primary/40 transition-colors">
                <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-sm mb-1">{label}</h3>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
