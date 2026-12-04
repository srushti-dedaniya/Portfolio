"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const highlights = [
  { label: "Core Focus", value: "Full-Stack" },
  { label: "Projects Built", value: "6" },
  { label: "Hackathons Entered", value: "6" },
  { label: "Based In", value: "Mumbai" },
];

export default function HomeIntro() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none -translate-y-1/2" />

      <motion.div
        className="relative max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 items-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex flex-col gap-6">
          <motion.span
            variants={fadeInUp}
            className="text-accent font-label text-label-lg uppercase tracking-widest"
          >
            The Short Version
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-display text-display-lg md:text-display-xl text-primary"
          >
            An idea is only{" "}
            <span className="text-accent">half the job</span>.
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-secondary text-body-xl leading-relaxed max-w-2xl"
          >
            The other half is making it real: an interface someone actually
            understands, an API that holds up under pressure, and a database
            that doesn&apos;t quietly fall apart. I move between React, Node, and
            Android, and I&apos;m happiest when a rough concept turns into
            something people can use.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
            <Link href="/about" className="btn-primary">
              Read the Full Story
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
            <Link href="/contact" className="btn-outline">
              Say Hello
            </Link>
          </motion.div>
        </div>

        <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="glass-panel p-6 text-center group cursor-default transition-all duration-300 hover:border-accent/30"
            >
              <span className="text-accent font-display text-display-md font-bold block">
                {item.value}
              </span>
              <span className="text-muted text-label-sm uppercase tracking-widest">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
