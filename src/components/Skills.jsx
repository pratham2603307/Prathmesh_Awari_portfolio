import { motion } from "framer-motion";
import SheetHeading from "./SheetHeading";
import { skills } from "../content";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 border-t border-line-dim/60 blueprint-grid">
      <div className="absolute inset-0 bg-navy/85 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <SheetHeading title="Tools" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.groups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="border border-line-dim rounded-sm p-5 hover:border-line transition-colors text-left"
            >
              <p className="font-mono text-[10px] tracking-widest uppercase text-cyan mb-4">
                {group.label}
              </p>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-paper-dim">
                    <span className="w-1 h-1 bg-amber rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
