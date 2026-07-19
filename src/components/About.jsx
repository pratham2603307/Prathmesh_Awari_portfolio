import { motion } from "framer-motion";
import SheetHeading from "./SheetHeading";
import { about } from "../content";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 border-t border-line-dim/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SheetHeading title="About"/>

        <div className="grid md:grid-cols-[1fr_1px_1fr] gap-10 md:gap-0 text-left">
          <div className="space-y-5 md:pr-10">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-paper-dim leading-relaxed text-[15px] sm:text-base"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <div className="hidden md:block bg-line-dim" />

          <div className="md:pl-10 flex flex-col justify-center gap-6 mt-4 md:mt-0">
            {[
              { label: "Currently", value: "Software Developer Intern" },
              { label: "Studying", value: "B.E. Electronics & Telecom, Final Year" },
              { label: "Working style", value: "Async-friendly, documentation-first" },
              { label: "Open to", value: "Freelance & contract engagements" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="border-l-2 border-line pl-4"
              >
                <p className="font-mono text-[10px] tracking-widest uppercase text-cyan mb-1">
                  {item.label}
                </p>
                <p className="text-paper text-sm">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
