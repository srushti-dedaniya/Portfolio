"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { experiences } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <motion.div
        className="relative max-w-container-max mx-auto"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-50px" }}
      >
        <motion.div variants={fadeInUp} className="mb-16">
          <span className="text-accent font-label text-label-lg uppercase tracking-widest block mb-4">
            Experience So Far
          </span>
            <h2 className="font-display text-display-lg md:text-display-xl text-primary">
              Learning by Shipping
            </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/40 via-accent/20 to-transparent md:left-6" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="relative pl-12 md:pl-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-30px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="absolute left-[9px] md:left-[17px] top-8 z-10">
                  <motion.div
                    className="w-5 h-5 rounded-full bg-accent border-4 border-background"
                    animate={{
                      boxShadow: [
                        "0 0 0 0 rgba(124,58,237,0.4)",
                        "0 0 0 10px rgba(124,58,237,0)",
                        "0 0 0 0 rgba(124,58,237,0.4)",
                      ],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: index * 0.4,
                    }}
                  />
                </div>

                <motion.article
                  className="glass-panel p-6 md:p-8 relative overflow-hidden group"
                  whileHover={{
                    scale: 1.01,
                    borderColor: "rgba(124, 58, 237, 0.4)",
                  }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 blur-3xl rounded-full group-hover:bg-accent/10 transition-colors duration-500" />

                  <div className="relative flex flex-col gap-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {exp.current && (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-label text-xs font-medium">
                          Current
                        </span>
                      )}
                      <span className="px-4 py-1.5 rounded-full bg-accent/15 text-accent text-xs font-semibold uppercase tracking-wider border border-accent/20">
                        {exp.duration}
                      </span>
                      <span className="text-muted text-label-sm uppercase tracking-widest">
                        {exp.mode}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-display-sm md:text-body-xl text-primary font-semibold">
                        {exp.position}
                      </h3>
                      <p className="text-accent text-body-lg mt-1">
                        {exp.company}
                      </p>
                    </div>

                    {exp.description && (
                      <p className="text-secondary text-body-md leading-relaxed">
                        {exp.description}
                      </p>
                    )}

                    <div>
                      <h4 className="text-muted text-label-md uppercase tracking-widest mb-3">
                        What I Do There
                      </h4>
                      <div className="flex flex-col gap-3">
                        {exp.responsibilities.map((item, i) => (
                          <div key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 flex-shrink-0" />
                            <span className="text-secondary text-body-md leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {exp.techStack && exp.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {exp.techStack.map((tech) => (
                          <span key={tech} className="tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.article>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
