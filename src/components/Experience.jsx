import { motion } from "framer-motion";
import SheetHeading from "./SheetHeading";
import { experience, education } from "../content";

function TimelineItem({ item, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      className="relative pl-9 pb-10 last:pb-0 border-l border-line-dim last:border-transparent text-left"
    >
      <span className="absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full bg-navy border-2 border-cyan" />
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
        <h3 className="font-display text-lg text-paper">{item.role || item.degree}</h3>
        <span className="font-mono text-[11px] tracking-widest uppercase text-amber">
          {item.period}
        </span>
      </div>
      <p className="text-paper-dim text-sm mb-3">{item.org || item.school}</p>
      {item.points && (
        <ul className="space-y-2">
          {item.points.map((pt, idx) => (
            <li key={idx} className="text-paper-dim text-sm leading-relaxed flex gap-2">
              <span className="text-line mt-1.5 shrink-0">▸</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28 border-t border-line-dim/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-16">
        <div>
          <SheetHeading title="Experience"/>
          <div className="space-y-1">
            {experience.map((e, i) => (
              <TimelineItem key={e.role} item={e} i={i} />
            ))}
          </div>
        </div>

        <div>
          <SheetHeading title="Education" note="// how I got here" />
          <div className="space-y-1">
            {education.map((e, i) => (
              <TimelineItem key={e.degree} item={e} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
