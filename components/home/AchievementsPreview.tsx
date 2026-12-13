"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { certificates } from "./CertificatesMarquee";

const previewCertificates = certificates.slice(0, 3);

export default function AchievementsPreview() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <motion.div
        className="relative max-w-container-max mx-auto"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          variants={fadeInUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-accent font-label text-label-lg uppercase tracking-widest block mb-4">
              Achievements
            </span>
            <h2 className="font-display text-display-lg md:text-display-xl text-primary">
              Proof of Work
            </h2>
          </div>
          <Link href="/achievements" className="btn-outline shrink-0">
            See the Full Record
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewCertificates.map((cert) => (
            <motion.article
              key={cert.id}
              variants={fadeInUp}
              className="bento-card overflow-hidden flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden">
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-accent/25 via-accent/10 to-transparent flex items-center justify-center">
                    <span className="material-symbols-outlined text-6xl text-accent/30">
                      workspace_premium
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-accent text-xs font-semibold uppercase tracking-wider border border-accent/20">
                  {cert.category}
                </span>
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="text-muted text-label-sm uppercase tracking-widest">
                  {cert.issuer}
                </span>
                <h3 className="font-display text-display-sm text-primary">
                  {cert.title}
                </h3>
                <p className="text-secondary text-body-sm leading-relaxed line-clamp-2">
                  {cert.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
