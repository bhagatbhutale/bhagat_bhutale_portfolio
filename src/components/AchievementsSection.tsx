import { motion } from "framer-motion";
import { TrendingUp, Code2, Rocket, GitBranch } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const stats = [
  { icon: TrendingUp, value: "100+", label: "DSA Problems Solved" },
  { icon: Rocket, value: "Top 5 ", label: "Out of 100 Students in College" },
  // { icon: Code2, value: "15+", label: "Advanced Projects" },
  // { icon: GitBranch, value: "Active", label: "GitHub Contributor" },
];

const AchievementsSection = () => (
  <section id="achievements" className="section-padding">
    <div className="container mx-auto">
      <SectionHeading title="Achievements" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-4xl mx-auto">
        {stats.map(({ icon: Icon, value, label }, i) => (
          <AnimatedSection key={label} delay={i * 0.1}>
            <motion.div whileHover={{ scale: 1.05 }} className="glass-card p-6 text-center">
              <div className="w-11 h-11 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Icon size={20} />
              </div>
              <p className="text-2xl md:text-3xl font-bold gradient-text mb-1">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
