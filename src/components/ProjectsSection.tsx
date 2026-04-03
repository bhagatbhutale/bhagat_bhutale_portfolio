import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import speedmindImg from "@/assets/project-speedmind.jpg";
import diaryflowImg from "@/assets/project-diaryflow.jpg";
import trackerImg from "@/assets/project-tracker.jpg";

const projects = [
  {
    title: "SpeedMind AI",
    desc: "AI SaaS platform with blog generation, resume analysis, image generation, and background removal.",
    tech: ["React", "Node.js", "OpenAI", "Tailwind"],
    image: speedmindImg,
    demo: "#",
    github: "#",
  },
  {
    title: "DiaryFlow Web App",
    desc: "Secure diary web application with reminders, analytics dashboard, and search filters.",
    tech: ["React", "Express", "MongoDB", "JWT"],
    image: diaryflowImg,
    demo: "#",
    github: "#",
  },
  {
    title: "Coding Interview Tracker",
    desc: "A platform to track DSA problems, progress analytics, and coding streaks.",
    tech: ["Next.js", "PostgreSQL", "Tailwind", "Chart.js"],
    image: trackerImg,
    demo: "#",
    github: "#",
  },
  {
    title: "DiaryFlow Web App",
    desc: "Secure diary web application with reminders, analytics dashboard, and search filters.",
    tech: ["React", "Express", "MongoDB", "JWT"],
    image: diaryflowImg,
    demo: "#",
    github: "#",
  },
  {
    title: "DiaryFlow Web App",
    desc: "Secure diary web application with reminders, analytics dashboard, and search filters.",
    tech: ["React", "Express", "MongoDB", "JWT"],
    image: diaryflowImg,
    demo: "#",
    github: "#",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding">
    <div className="container mx-auto">
      <SectionHeading title="Projects" subtitle="Some things I've built" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              className="glass-card overflow-hidden group"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={p.demo} className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  <a href={p.github} className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
                    <Github size={14} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
