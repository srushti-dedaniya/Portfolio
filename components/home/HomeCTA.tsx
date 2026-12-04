"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function HomeCTA() {
  return (
    <section className="py-24 px-6 md:px-12">
      <motion.div
        className="relative max-w-container-max mx-auto glass-panel p-10 md:p-16 overflow-hidden text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

        <div className="relative flex flex-col items-center gap-6">
          <span className="text-accent font-label text-label-lg uppercase tracking-widest">
            Open to the Right Work
          </span>
          <h2 className="font-display text-display-lg md:text-display-xl text-primary max-w-3xl text-balance">
            Bring the idea. I&apos;ll bring the build.
          </h2>
          <p className="text-secondary text-body-xl max-w-2xl">
            I&apos;m looking for internships and collaborations where the problems
            are real and the work matters. If you&apos;re building something worth
            caring about, I&apos;d like to hear about it.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <Link href="/projects" className="btn-primary">
              See the Builds
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
            <Link href="/contact" className="btn-outline">
              Start the Conversation
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
