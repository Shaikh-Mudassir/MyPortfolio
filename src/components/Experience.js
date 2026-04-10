import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experience } from "../data";
import { useInView } from "../hooks/useInView";

export default function Experience() {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Header */}
          <div className="mb-16">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Experience</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-stone-900">
              Where I've <span className="italic font-normal">worked</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Company tabs */}
            <div className="flex lg:flex-col gap-2">
              {experience.map((exp, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`text-left px-4 py-3 rounded-xl border font-body text-sm font-medium transition-colors duration-200 ${
                    active === i
                      ? "bg-accent text-white border-accent shadow-sm"
                      : "bg-stone-50 text-stone-600 border-stone-100 hover:border-accent/30 hover:text-accent"
                  }`}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  <p className={`font-semibold text-sm ${active === i ? "text-white" : "text-stone-800"}`}>{exp.company}</p>
                  <p className={`text-xs mt-0.5 ${active === i ? "text-blue-200" : "text-stone-400"}`}>{exp.period}</p>
                </motion.button>
              ))}
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-2 relative min-h-64">
              <AnimatePresence mode="wait">
                {experience[active] && (
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex flex-wrap items-start gap-3 mb-6">
                      <div>
                        <h3 className="font-display font-semibold text-xl text-stone-900">{experience[active].role}</h3>
                        <p className="font-body text-accent font-medium text-sm mt-0.5">{experience[active].company}</p>
                      </div>
                      <div className="ml-auto text-right">
                        <span className="inline-block px-3 py-1 bg-stone-50 border border-stone-200 rounded-full font-mono text-xs text-stone-500">
                          {experience[active].period}
                        </span>
                        <p className="font-body text-xs text-stone-400 mt-1">{experience[active].location}</p>
                      </div>
                    </div>

                    <ul className="space-y-4">
                      {experience[active].bullets.map((bullet, j) => (
                        <motion.li
                          key={j}
                          className="flex gap-3"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: j * 0.08, duration: 0.4 }}
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                          <p className="font-body text-stone-600 text-sm leading-relaxed">{bullet}</p>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
