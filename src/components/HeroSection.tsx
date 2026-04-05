import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown, FileDown } from "lucide-react";
import profileImg from "@/assets/profile.jpg";
import TextType from "./TextType";

const HeroSection = () => {
  return (
    <section
      className="min-h-screen flex items-center relative overflow-hidden"
      id="hero"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow [animation-delay:1.5s]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 pt-20">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex-1 text-center md:text-left"
          >
            <p className="text-sm font-medium text-primary mb-3 tracking-wider uppercase">
              Full Stack Developer
            </p>
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
              Hi, I'm <span className="gradient-text"> Bhagat Bhutale</span>
            </h1>
            {/* <p className="text-3xl md:text-xl lg:text-5xl lg:leading-[1.4]  mb-8">
              I build a Full stack Web Application Using MERN stack Technology.
            </p> */}

            <div className=" text-2xl md:text-4xl lg:text-6xl mb-5 font-semibold lg:leading=[1.5]">
              <TextType
                text={[
                  "I am a Full Stack Web Developer",
                  "MERN stack developer crafting scalable solutions",
                  "I Build End to End Full Stack WebApp",
                  "Creating fast, responsive & user-friendly Websites",
                ]}
                typingSpeed={100}
                pauseDuration={1500}
                showCursor
                cursorCharacter=".."
                deletingSpeed={50}
                cursorBlinkDuration={0.5}
              />
            </div>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <a
                href="#projects"
                className="gradient-btn px-6 py-3 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg font-medium text-sm border border-border bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              >
                Contact Me
              </a>
              <a
                href="/BhagatBhutaleResume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                <FileDown size={16} /> Resume
              </a>
            </div>

            <div className="flex gap-4 justify-center md:justify-start">
              {[
                {
                  icon: Github,
                  href: "https://github.com/bhagatbhutale",
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/bhagat-bhutale/",
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: "mailto:bhagatbhutale003@gmail.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right – profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl">
              <img
                src={profileImg}
                alt="BhagatBhutale"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-3 rounded-full border-2 border-primary/20 animate-float pointer-events-none" />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16"
        >
          <a href="#about" className="text-muted-foreground animate-bounce">
            <ArrowDown size={24} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
