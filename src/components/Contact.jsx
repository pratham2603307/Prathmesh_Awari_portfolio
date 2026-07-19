import { useState } from "react";
import { motion } from "framer-motion";
import SheetHeading from "./SheetHeading";
import { contact, profile } from "../content";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sent
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // No backend wired up yet — this opens the user's email client with the
    // message pre-filled. Swap this for Formspree / EmailJS / your own API
    // when you're ready to collect submissions directly.
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28 border-t border-line-dim/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14 items-start text-left">
        <div>
          <SheetHeading title="Contact" />
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-2xl sm:text-3xl text-paper mb-4 max-w-md"
          >
            {contact.heading}
          </motion.h3>
          <p className="text-paper-dim text-sm leading-relaxed max-w-md mb-8">{contact.body}</p>

          <div className="space-y-4 font-mono text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-paper hover:text-cyan transition-colors w-fit focus-ring rounded"
            >
              <span className="text-cyan">→</span> {profile.email}
            </a>
            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-paper-dim hover:text-cyan transition-colors w-fit focus-ring rounded"
              >
                <span className="text-line">→</span> GitHub
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-paper-dim hover:text-cyan transition-colors w-fit focus-ring rounded"
              >
                <span className="text-line">→</span> LinkedIn
              </a>
            )}
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border border-line-dim rounded-sm p-6 sm:p-8 space-y-5"
        >
          <div>
            <label htmlFor="name" className="block font-mono text-[10px] tracking-widest uppercase text-cyan mb-2">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-line-dim focus:border-cyan outline-none py-2 text-paper text-sm transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-mono text-[10px] tracking-widest uppercase text-cyan mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-line-dim focus:border-cyan outline-none py-2 text-paper text-sm transition-colors"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block font-mono text-[10px] tracking-widest uppercase text-cyan mb-2">
              Project details
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-line-dim focus:border-cyan outline-none py-2 text-paper text-sm transition-colors resize-none"
              placeholder="What are you trying to build?"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-cyan text-navy-deep font-mono text-xs tracking-widest uppercase font-semibold px-6 py-3.5 rounded-sm hover:opacity-90 transition-opacity focus-ring cursor-pointer"
          >
            {status === "sent" ? "Opening your email client…" : "Send message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
