import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease: "easeOut", delay },
});

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-50">
      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(#1a56db 1px, transparent 1px), linear-gradient(to right, #1a56db 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      {/* Blobs */}
      <motion.div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none" animate={{ y: [0, -18, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-stone-200/80 rounded-full blur-3xl pointer-events-none" animate={{ y: [0, 14, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }} />

      <div className="relative max-w-6xl mx-auto px-6 w-full py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div {...fadeIn(0.1)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-body font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Open to new opportunities
            </motion.div>

            <motion.h1 {...fadeUp(0.2)} className="font-display text-5xl lg:text-7xl font-bold text-stone-900 leading-[1.08] mb-6">
              Mohammed<br />
              <span className="italic font-normal text-accent">Mudassir</span>
            </motion.h1>

            <motion.p {...fadeUp(0.35)} className="font-body text-stone-500 font-light mb-3 tracking-wide uppercase text-sm">
              FullStack Developer · ASU Graduate · NASA L'Space
            </motion.p>

            <motion.p {...fadeUp(0.45)} className="font-body text-stone-600 text-lg leading-relaxed mb-10 max-w-lg">
              {personalInfo.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.55)} className="flex flex-wrap gap-4">
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }} className="px-6 py-3 bg-accent text-white text-sm font-body font-medium rounded-full hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5">
                View My Work
              </a>
              <a href={`mailto:${personalInfo.email}`} className="px-6 py-3 border border-stone-300 text-stone-700 text-sm font-body font-medium rounded-full hover:border-accent hover:text-accent transition-all duration-200 hover:-translate-y-0.5">
                Get in Touch
              </a>
            </motion.div>

            <motion.div {...fadeIn(0.7)} className="flex items-center gap-6 mt-10">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors font-body text-sm font-medium flex items-center gap-1.5 group">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors font-body text-sm font-medium flex items-center gap-1.5 group">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right: card */}
          <motion.div
            className="hidden lg:flex justify-center items-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            <div className="relative">
              <motion.div
                className="w-72 h-72 rounded-3xl bg-white border border-stone-200 shadow-xl flex flex-col items-center justify-center gap-4 p-8"
                whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center text-4xl font-display font-bold text-accent">M</div>
                <div className="text-center">
                  <p className="font-display font-semibold text-stone-900 text-lg">Mohammed Mudassir</p>
                  <p className="font-body text-stone-400 text-sm mt-1">FullStack Developer</p>
                  <p className="font-mono text-xs text-accent mt-2">@shaikh-Mudassir</p>
                </div>
                <div className="flex gap-3 mt-2">
                  <div className="text-center"><p className="font-display font-bold text-stone-900 text-xl">2+</p><p className="font-body text-stone-400 text-xs">Years Exp</p></div>
                  <div className="w-px bg-stone-200" />
                  <div className="text-center"><p className="font-display font-bold text-stone-900 text-xl">10+</p><p className="font-body text-stone-400 text-xs">Technologies</p></div>
                  <div className="w-px bg-stone-200" />
                  <div className="text-center"><p className="font-display font-bold text-stone-900 text-xl">NASA</p><p className="font-body text-stone-400 text-xs">Current Role</p></div>
                </div>
              </motion.div>

              <motion.div className="absolute -top-4 -right-8 bg-white shadow-md border border-stone-100 rounded-2xl px-4 py-2 font-mono text-xs text-accent" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                React.js ⚛️
              </motion.div>
              <motion.div className="absolute -bottom-4 -left-8 bg-white shadow-md border border-stone-100 rounded-2xl px-4 py-2 font-mono text-xs text-stone-600" animate={{ y: [0, 8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
                AWS Lambda ☁️
              </motion.div>
              <motion.div className="absolute top-1/2 -right-12 bg-accent text-white shadow-md rounded-2xl px-4 py-2 font-mono text-xs" animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
                TypeScript 🔷
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-300" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }}>
          <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
          <motion.div className="w-px h-10 bg-gradient-to-b from-stone-300 to-transparent" animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
      </div>
    </section>
  );
}
