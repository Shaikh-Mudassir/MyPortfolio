import React from "react";
import { motion } from "framer-motion";
import { projects } from "../data";
import { useInView } from "../hooks/useInView";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" className="py-28 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-16">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Projects</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-stone-900">
              Things I've <span className="italic font-normal">built</span>
            </h2>
          </div>

          {projects.length === 0 ? (
            <motion.div
              className="flex flex-col items-center justify-center py-20 rounded-3xl border-2 border-dashed border-stone-200 text-center"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.span
                className="text-5xl mb-4 block"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                🚧
              </motion.span>
              <h3 className="font-display text-2xl font-semibold text-stone-700 mb-2">Projects coming soon</h3>
              <p className="font-body text-stone-400 text-sm max-w-sm">
                I'm currently adding my projects here. Check back soon or visit my GitHub in the meantime.
              </p>
              <motion.a
                href="http://github.com/shaikh-Mudassir"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 px-5 py-2.5 rounded-full border border-stone-300 text-sm font-body font-medium text-stone-600 hover:border-accent hover:text-accent transition-all"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                View GitHub →
              </motion.a>
            </motion.div>
          ) : (
            <motion.div
              className="grid md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              {projects.map((project, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  className="group bg-white rounded-2xl border border-stone-100 p-6 transition-all duration-300"
                  whileHover={{ y: -6, boxShadow: "0 20px 40px -12px rgba(0,0,0,0.12)" }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{project.icon || "📦"}</span>
                    <div className="flex gap-2">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-stone-900 text-lg mb-2">{project.name}</h3>
                  <p className="font-body text-stone-500 text-sm leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack?.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 bg-stone-50 border border-stone-200 rounded-lg font-mono text-xs text-stone-600">{tech}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
