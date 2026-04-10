import React from "react";
import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { personalInfo } from "../data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="grid lg:grid-cols-2 gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Left */}
          <div>
            <motion.p variants={itemVariants} className="font-mono text-xs text-accent tracking-widest uppercase mb-3">About Me</motion.p>
            <motion.h2 variants={itemVariants} className="font-display text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-6">
              Crafting digital
              <span className="italic font-normal"> experiences</span>
              <br />from idea to production.
            </motion.h2>
            <motion.p variants={itemVariants} className="font-body text-stone-600 leading-relaxed mb-6">
              {personalInfo.bio}
            </motion.p>
            <motion.p variants={itemVariants} className="font-body text-stone-500 leading-relaxed mb-8">
              Whether it's architecting a serverless AWS backend, building reusable React component libraries, or optimising PostgreSQL queries — I bring care and craft to every layer of the stack.
            </motion.p>
            <motion.div variants={itemVariants} className="flex gap-4">
              <motion.a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full border border-stone-200 text-sm font-body font-medium text-stone-600 hover:border-accent hover:text-accent transition-all" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                GitHub Profile →
              </motion.a>
              <motion.a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full border border-stone-200 text-sm font-body font-medium text-stone-600 hover:border-accent hover:text-accent transition-all" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                LinkedIn →
              </motion.a>
            </motion.div>
          </div>

          {/* Right: stat cards */}
          <motion.div variants={containerVariants} className="grid grid-cols-2 gap-6">
            {[
              { label: "Current Role", value: "SDE @ NASA L'Space", icon: "🚀" },
              { label: "Education", value: "M.S. — Arizona State University", icon: "🎓" },
              { label: "Location", value: "Tempe, Arizona", icon: "📍" },
              { label: "Availability", value: "Open to Opportunities", icon: "✅" },
            ].map((item) => (
              <motion.div
                key={item.label}
                variants={itemVariants}
                className="p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:border-accent/30 hover:shadow-sm transition-all duration-200"
                whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(26,86,219,0.1)" }}
              >
                <span className="text-2xl mb-3 block">{item.icon}</span>
                <p className="font-body text-xs text-stone-400 uppercase tracking-wide mb-1">{item.label}</p>
                <p className="font-body font-medium text-stone-800 text-sm leading-snug">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
