import { motion } from "framer-motion";
import SheetHeading from "./SheetHeading";
import { projects } from "../content";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28 border-t border-line-dim/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SheetHeading title="Selected Work" />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className={`group relative border border-line-dim rounded-sm p-6 sm:p-7 hover:border-cyan/60 transition-colors text-left ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-3xl text-line-dim group-hover:text-cyan/40 transition-colors">
                  {p.id}
                </span>
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] tracking-widest uppercase text-cyan opacity-0 group-hover:opacity-100 transition-opacity focus-ring"
                  >
                    View →
                  </a>
                ) : null}
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-paper mb-3">{p.title}</h3>
              <p className="text-paper-dim text-sm leading-relaxed mb-5 max-w-2xl">{p.summary}</p>

              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] tracking-widest uppercase text-paper-dim border border-line-dim px-2.5 py-1 rounded-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
