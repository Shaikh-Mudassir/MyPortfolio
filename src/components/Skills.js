import React from "react";
import { motion } from "framer-motion";
import { skills } from "../data";
import { useInView } from "../hooks/useInView";

const categoryColors = {
  "Languages": "bg-blue-50 text-blue-700 border-blue-100",
  "Frontend": "bg-violet-50 text-violet-700 border-violet-100",
  "Backend & APIs": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Databases & Cloud": "bg-amber-50 text-amber-700 border-amber-100",
  "Core CS Concepts": "bg-cyan-50 text-cyan-700 border-cyan-100",
  "Tools & DevOps": "bg-rose-50 text-rose-700 border-rose-100",
};

const categoryIcons = {
  "Languages": "⌨️",
  "Frontend": "🎨",
  "Backend & APIs": "⚙️",
  "Databases & Cloud": "☁️",
  "Core CS Concepts": "🧠",
  "Tools & DevOps": "🛠️",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <section id="skills" className="py-28 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Technical Skills</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-stone-900">
            My <span className="italic font-normal">toolkit</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skills.map((group) => {
            const colorClass = categoryColors[group.category] || "bg-stone-50 text-stone-600 border-stone-200";
            return (
              <motion.div
                key={group.category}
                variants={cardVariants}
                className="bg-white rounded-2xl border border-stone-100 p-6 transition-all duration-200"
                whileHover={{ y: -5, boxShadow: "0 16px 40px -12px rgba(0,0,0,0.1)", borderColor: "rgba(26,86,219,0.2)" }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">{categoryIcons[group.category]}</span>
                  <h3 className="font-body font-semibold text-stone-800 text-sm">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-medium ${colorClass}`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.15 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
