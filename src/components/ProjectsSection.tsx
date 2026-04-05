import { useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import speedmindImg from "@/assets/project-speedmind.jpg";
import diaryflowImg from "@/assets/project-diaryflow.jpg";
import trackerImg from "@/assets/project-tracker.jpg";
import studentRegisteration from "@/assets/StudentRegistseration.png"

const projects = [
  {
    id: 1,
    title: "SpeedMind AI",
    category: "fullstack",
    desc: "AI SaaS platform with multiple tools.",
    fullDesc:
      "SpeedMind AI is a SaaS platform offering blog generation, resume analysis, image tools and more.",
    features: ["AI Blog Generator", "Resume Analyzer", "Image Generator"],
    tech: ["React", "Node.js", "OpenAI", "Tailwind"],
    image: speedmindImg,
    demo: "#",
    github: "#",
  },
  {
    id: 2,
    title: "World Countries Explorer: ReactJS Webapp",
    category: "frontend",
    desc: "Secure diary app with analytics.",
    fullDesc:
      " Developed a dynamic ReactJS web application that fetches and displays information about countries worldwide using the REST Countries API. Implemented features include: All Countries View: Display all countries with flags, population, capital, and region. Country Search  Filter: Search countries by name and filter by region dynamically. Country Detail Page: View detailed information of a selected country including population, subregion, top-level domain, currencies, languages, borders, and flag. Responsive Navigation: Integrated React Router DOM for seamless navigation between pages. State Management  Loading States: Efficient handling of API requests and loader display during data fetch. Reusable Components: Navbar, Footer, Country Cards, Filters, ensuring maintainable and scalable code structure.",
    features: [
      "Implemented search",
      "Filter By Region",
      "Detailed Country View",
      "Dynamic Routing",
      "Built reusable components ",
      "handled API loading states for smooth UX",
    ],
    tech: [
      "ReactJS",
      "Axios",
      "React Router DOM",
      "REST Countries API",
      "CSS / Tailwind CSS",
    ],
    image: "worldAtlas.png",
    demo: "https://developer-lala-aqg1.vercel.app",
    github: "#",
  },
  {
    id: 3,
    title: "ShoppyGlobe - E-commerce Web App",
    category: "frontend",
    desc: "Track DSA progress & streaks.",
    fullDesc:
      "Built a scalable e-commerce platform with Redux-based cart management and dynamic routing; reduced initial load time by 35% using lazy loading and code splitting, and improved product filtering efficiency by 40% with optimized Redux selectors and debounced search. Built a full-stack e-commerce platform with dynamic product listing, filters, and cart functionality. Integrated REST APIs and Redux for seamless state management..",
    features: [
      "REST API",
      "Dynamic Product Content",
      "React-Router-dom",
      "Products Fetch",
      "Filter",
      "Search",
      "ItemCart",
    ],
    tech: ["React.js", "Tailwind", "REST APIs", "Redux", "State Management"],
    image: "shoppyglobe.png",
    demo: "https://shoppyglobeecom.netlify.app",
    github: "#",
  },
  {
    id: 4,
    title: "Library Management System",
    category: "frontend",
    desc: "User can do browse books, view details, and add new books",
    fullDesc: "  ",
    features: [
      "Home Page",
      "Browse Book Page",
      "Book Details Page",
      "Add Book Page",
      "404 Page",
      "Search Book",
      "Filter Book",
      "Add Book",
    ],
    tech: ["React.js", "Tailwind", "React Icons", "Redux", "State Management"],
    image: "LibraryMgmentSystem.png",
    demo: "https://shoppyglobeecom.netlify.app",
    github: "#",
  },
  {
    id: 5,
    title: "ShoesFame Landing Page",
    category: "frontend",
    desc: "This is a Landing Page of the ShoesStore",
    fullDesc:
      "Track coding problems, maintain streaks and view analytics of progress.",
    features: ["Navbar", "Landing Page"],
    tech: ["React.js", "TailwindCss", "Resuable Code"],
    image: "ShoesFame.png",
    demo: "https://shoesbrandpage.vercel.app",
    github: "https://github.com/bhagatbhutale/Brand-Page-React",
  },
  {
    id: 6,
    title: "Contact Form",
    category: "frontend",
    desc: "Contact Form Landing Page In React",
    fullDesc: "no",
    features: [""],
    tech: ["React", "Tailwind", "Resuable Component"],
    image: "contactForm.png",
    demo: "https://contactformb2.netlify.app",
    github: "https://github.com/bhagatbhutale/ContactForm_in_React",
  },
  {
    id: 7,
    title: "Student Registration",
    category: "frontend",
    desc: "Student Registration In React",
    fullDesc: "no",
    features: ["Student data save in Local Storage Used"],
    tech: ["React", "Tailwind"],
    image:studentRegisteration,
    demo: "https://registrationpageb1.netlify.app/",
    github: "/",
  },
];

const filters = ["all", "frontend", "backend", "fullstack"];

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto">
        <SectionHeading
          title="Projects"
          subtitle="Things I've built with passion"
        />

        {/* FILTERS */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-10 py-5 rounded-full text-sm capitalize transition ${
                activeFilter === f
                  ? "bg-yellow-400 text-white"
                  : "bg-muted hover:bg-primary/20"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {filteredProjects.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.1}>
                <motion.div
                  layout
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="glass-card overflow-hidden cursor-pointer"
                  onClick={() => setSelectedProject(p)}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {p.desc}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between mt-5 ">
                      <button className="bg-yellow-300  px-4 py-3 rounded-lg">
                        LiveDemo
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-background max-w-lg w-full rounded-xl p-6 relative"
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8 }}
            >
              <button
                className="absolute top-3 right-3"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>

              <img src={selectedProject.image} className="rounded-lg mb-4" />

              <h3 className="text-xl font-semibold mb-2">
                {selectedProject.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                {selectedProject.fullDesc}
              </p>

              <ul className="text-sm mb-4 list-disc pl-5">
                {selectedProject.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 bg-primary/10 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  className="flex items-center gap-1 text-primary"
                >
                  <ExternalLink size={14} /> Live
                </a>

                <a
                  href={selectedProject.github}
                  target="_blank"
                  className="flex items-center gap-1"
                >
                  <Github size={14} /> Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
