import { motion } from "framer-motion";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-navy-deep text-paper-dim selection:bg-cyan selection:text-navy-deep font-sans">
      {/* SECTION 01: HERO */}
      <section id="hero" className="relative py-28 sm:py-36 blueprint-grid overflow-hidden border-b border-line-dim/40">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/20 via-navy-deep/70 to-navy-deep pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-left">
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-cyan"
            >
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-paper uppercase leading-none">
                Design. Build.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-amber">
                  Optimize.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-paper-dim text-sm sm:text-lg max-w-xl leading-relaxed mt-2"
            >
              Hello, I'm a Full Stack Software Developer focused on building responsive web applications, enterprise automation solutions, and backend systems that are scalable, secure, and built for real-world use.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-4"
            >
              <a
                href="#about"
                className="bg-cyan hover:opacity-90 text-navy-deep font-mono text-[10px] tracking-widest uppercase font-semibold px-6 py-3.5 rounded-sm transition-opacity focus-ring"
              >
                Explore System
              </a>
              <a
                href="#contact"
                className="border border-line hover:border-cyan text-paper font-mono text-[10px] tracking-widest uppercase font-semibold px-6 py-3.5 rounded-sm transition-colors focus-ring"
              >
                Inquire
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTIONS */}
      <main>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* FOOTER */}
      <footer className="relative py-12 border-t border-line-dim/60 bg-navy-deep text-center select-none">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] tracking-wider text-line-dim">
            © {new Date().getFullYear()} — COMPILER RUNNING SUCCESSFULLY.
          </p>
          <p className="font-mono text-[10px] tracking-wider text-cyan">
            ENGINEERED WITH REACT, VITE & TAILWIND
          </p>
        </div>
      </footer>
    </div>
  );
}
