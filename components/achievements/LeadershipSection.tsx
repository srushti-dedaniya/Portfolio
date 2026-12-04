"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { leadership } from "@/data/leadership";

export default function LeadershipSection() {
  if (leadership.length === 0) return null;

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden border-t border-border">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <motion.div
        className="relative max-w-container-max mx-auto"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.div variants={fadeInUp} className="mb-12">
          <span className="text-accent font-label text-label-lg uppercase tracking-widest block mb-4">
            Beyond the Code
          </span>
          <h2 className="font-display text-display-lg md:text-display-xl text-primary">
            Organizing Is Building Too.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {leadership.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="glass-panel p-6 flex items-start gap-4 group transition-all duration-300 hover:border-accent/30"
            >
              <span className="w-11 h-11 rounded-full bg-accent/15 text-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-xl">groups</span>
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-muted text-label-sm uppercase tracking-widest">
                  {item.role}
                </span>
                <h3 className="font-display text-body-lg text-primary font-semibold">
                  {item.title}
                </h3>
                <p className="text-secondary text-body-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
