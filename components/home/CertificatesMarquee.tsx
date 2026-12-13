"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import CertificateModal from "./CertificateModal";

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  imageUrl?: string;
  date: string;
  description: string;
  longDescription: string;
  credentialUrl?: string;
  category: string;
  color: string;
  highlights: string[];
}

export const certificates: Certificate[] = [
  {
    id: "9",
    title: "AETHER HackConquest 2026 — 1st Runner-Up",
    issuer: "AETHER HackConquest",
    date: "2026",
    description:
      "1st Runner-Up among the Top 15 teams from 1,300+ registrations, with an INR 6,000 prize for Civic-Eye.",
    longDescription:
      "At AETHER HackConquest 2026, our team placed 1st Runner-Up after finishing among the Top 15 teams selected from more than 1,300 registrations. We won an INR 6,000 prize for Civic-Eye, our civic issue reporting platform that lets citizens report public problems and track their resolution through a structured workflow.",
    category: "Hackathon",
    color: "emerald",
    highlights: [
      "1st Runner-Up at AETHER HackConquest 2026",
      "Ranked among the Top 15 teams from 1,300+ registrations",
      "Won an INR 6,000 prize for Civic-Eye",
      "Built a civic issue reporting and resolution workflow",
    ],
  },
  {
    id: "1",
    title: "HackFusion 2026",
    issuer: "IEEE UMIT × SPIT Hackathon",
    imageUrl: "/images/certificates/HackFusion_image.jpeg",
    date: "2026",
    description: "36 hours, 50+ teams, and one question: how do you keep a site running without the chaos? We answered with SiteOps.",
    longDescription: "HackFusion 2026 was a 36-hour sprint organized by IEEE UMIT and SPIT. Our team built SiteOps, a platform for site operations that keeps teams coordinated with real-time task tracking and project visibility. With 50+ teams in the room, the challenge was not just writing features — it was deciding which ones mattered before the clock ran out.",
    credentialUrl: "/images/certificates/Hackfusion.jpg",
    category: "Hackathon",
    color: "emerald",
    highlights: [
      "Built SiteOps, a real-time site operations platform",
      "Shipped a full-stack working prototype in 36 hours",
      "Focused on coordination, task tracking, and project visibility",
      "Competed against 50+ teams at a state-level hackathon",
      "Organized by IEEE UMIT and SPIT",
    ],
  },
  {
    id: "3",
    title: "Codeamble 2026",
    issuer: "Zone of Engineering Innovators (ZEN)",
    imageUrl: "/images/certificates/Codeamble_image.jpeg",
    date: "2026",
    description:
      "Cleared Round 2 of Codeamble 2026 with SwasthyaLink, an offline-first AI healthcare platform, finishing at the live finale in Navi Mumbai.",
    longDescription:
      "Codeamble 2026, organized by the Zone of Engineering Innovators (ZEN), ran a multi-stage funnel: an online technical blueprinting round first, then a 24-hour physical finale at A. C. Patil College of Engineering in Kharghar, Navi Mumbai. Our team reached Round 2 with SwasthyaLink, an offline-first AI healthcare platform, contributing the frontend interfaces. We competed against 120+ teams from across India with a ₹5,00,000+ prize pool on the line.",
    credentialUrl: "/images/certificates/Codeamble.jpg",
    category: "Hackathon",
    color: "purple",
    highlights: [
      "Reached Round 2 of a national-level 24-hour hackathon",
      "Contributed frontend interfaces to SwasthyaLink",
      "Built an offline-first AI healthcare platform",
      "Cleared the online round and the offline grand finale in Navi Mumbai",
      "Competed against 120+ teams from across India",
    ],
  },
  {
    id: "4",
    title: "Python 3.4.3 Training & Certification",
    issuer: "EduPyramids, SINE, IIT Bombay",
    imageUrl: "/images/certificates/Python-image.jpg",
    date: "March 2026",
    description:
      "A structured Python training that ended with a 100% score and 4 academic credits.",
    longDescription:
      "Completed the Python 3.4.3 Training by EduPyramids and SINE, IIT Bombay, run at Shah and Anchor Kutchhi Engineering College. The program covered Python fundamentals through applied problem solving, and the final assessment was an online exam conducted remotely from IIT Bombay. I scored 100% and earned 4 academic credits.",
    credentialUrl: "/images/certificates/Python.pdf",
    category: "Certification",
    color: "blue",
    highlights: [
      "Completed Python 3.4.3 Training by EduPyramids and SINE, IIT Bombay",
      "Scored 100% in the final assessment",
      "Earned 4 academic credits",
      "Cleared an online exam conducted remotely from IIT Bombay",
      "Training held at Shah and Anchor Kutchhi Engineering College",
    ],
  },
  {
    id: "2",
    title: "Robotics Techno-Connect Competition",
    issuer: "University of Mumbai",
    imageUrl: "/images/certificates/Techno-connect_image.jpeg",
    date: "2026",
    description: "An IoT air-quality system with a hardware sensor unit and a live software dashboard, built for the University of Mumbai's Robotics Techno-Connect.",
    longDescription: "Presented at the Robotics Techno-Connect Competition organized by the University of Mumbai with Janyu Technologies. We built both halves of the system: a sensor-driven hardware unit collecting real-time air quality data, and a software dashboard for live monitoring and analytics. The unit tracked PM2.5, CO2, temperature, and humidity, and triggered purification automatically when readings dropped below safe thresholds.",
    credentialUrl: "/images/certificates/Techno-Connect.jpg",
    category: "Hackathon",
    color: "blue",
    highlights: [
      "Built both the hardware unit and the software dashboard",
      "Tracked PM2.5, CO2, temperature, and humidity in real time",
      "Visualised live air-quality data and analytics",
      "Triggered purification automatically below safe thresholds",
      "Presented at University of Mumbai with Janyu Technologies",
    ],
  },
  {
    id: "5",
    title: "ISRO Hackathon 2026",
    issuer: "Indian Space Research Organisation (ISRO)",
    imageUrl: "/images/certificates/ISRO-image.jpg",
    date: "2026",
    description: "A national-level ISRO hackathon where we built dashboards and environmental data visualizations for an urban heat mitigation solution.",
    longDescription: "Competed in the ISRO Hackathon 2026, a national-level event organized by the Indian Space Research Organisation. Our team developed dashboards and environmental data visualizations for an urban heat mitigation solution, turning satellite and environmental data into decisions people could act on. It was a reminder that hard problems are usually systems problems — data, constraints, and trade-offs.",
    credentialUrl: "/images/certificates/ISRO Hackathon 2026 Certificate.pdf",
    category: "Hackathon",
    color: "orange",
    highlights: [
      "Competed in ISRO's national-level hackathon",
      "Built dashboards for an urban heat mitigation solution",
      "Created environmental data visualizations",
      "Worked with satellite and environmental data",
      "Organized by the Indian Space Research Organisation (ISRO)",
    ],
  },
  {
    id: "6",
    title: "Frontend Odyssey 2026 — Finalist",
    issuer: "Frontend Arena",
    imageUrl: "/images/certificates/Frontend-Arena Certificate.png",
    date: "2026",
    description: "Selected as a finalist by Frontend Arena for frontend development and UI design.",
    longDescription: "Frontend Odyssey 2026, run by Frontend Arena, selected finalists on the strength of their frontend development and UI design work. Being named a finalist was a validation of the fundamentals I use daily: responsive layout, accessible interfaces, and attention to the details users actually feel.",
    credentialUrl: "/images/certificates/Frontend-Arena Certificate.png",
    category: "Certification",
    color: "emerald",
    highlights: [
      "Named a finalist in Frontend Odyssey 2026",
      "Selected by Frontend Arena for frontend development",
      "Recognised for UI design work",
      "Validated responsive and accessible web development skills",
      "Focused on modern frontend development practices",
    ],
  },
  {
    id: "7",
    title: "SIES College Hackathon",
    issuer: "SIES College of Arts, Science & Commerce",
    imageUrl: "/images/certificates/SIES College Photo.jpeg",
    date: "2026",
    description: "A fast-paced campus hackathon where the goal was simple: build something real, present it clearly, and defend the decisions.",
    longDescription: "Participated in the SIES College Hackathon organized by SIES College of Arts, Science & Commerce. The format rewarded teams who could move from idea to working prototype quickly, then explain their choices to a panel. Our team split the build, kept scope tight, and presented the result to judges and industry experts.",
    credentialUrl: "/images/certificates/SIES College Hackathon Certificate.jpeg",
    category: "Hackathon",
    color: "violet",
    highlights: [
      "Competed in the SIES College Hackathon",
      "Built a working prototype under time constraints",
      "Split the build across the team and kept scope tight",
      "Presented the solution to judges and industry experts",
      "Organized by SIES College of Arts, Science & Commerce",
    ],
  },
  {
    id: "8",
    title: "Epinoia Hackathon — IIM Indore",
    issuer: "IIM Indore",
    imageUrl: "/images/certificates/IIM Indore.jpg",
    date: "2026",
    description: "4th place at IIM Indore's Epinoia as part of Team Hula Hoops, competing as a national finalist at Atharv Ranbhoomi '26.",
    longDescription: "Epinoia, organized by Manlit, Atharv Ranbhoomi and IIM Indore, put teams in front of real business and technology problems. Competing as part of Team Hula Hoops, we placed 4th and finished as national finalists at Atharv Ranbhoomi '26, presenting the solution to judges from IIM Indore.",
    credentialUrl: "/images/certificates/IIM Indore Certificate.jpeg",
    category: "Hackathon",
    color: "red",
    highlights: [
      "Placed 4th at the Epinoia national-level hackathon",
      "Finished as a national finalist at Atharv Ranbhoomi '26",
      "Competed as part of Team Hula Hoops",
      "Organized by Manlit, Atharv Ranbhoomi and IIM Indore",
      "Presented the solution to judges from IIM Indore",
    ],
  },
];

export default function CertificatesMarquee() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <>
      <section id="certificates" className="relative py-24 px-6 md:px-12 overflow-hidden">
        {/* Background Glow */}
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
              Achievements
            </span>
            <h2 className="font-display text-display-lg md:text-display-xl text-primary">
              Proof of Work
            </h2>
          </motion.div>

          {/* Journey Layout */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/40 via-accent/20 to-transparent hidden md:block" />
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/40 via-accent/20 to-transparent md:hidden" />

            <div className="flex flex-col gap-16 md:gap-24">
              {certificates.map((cert, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <motion.div
                    key={cert.id}
                    className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                    initial={{ opacity: 0, x: isLeft ? -60 : 60, scale: 0.95 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: false, margin: "-30px" }}
                    transition={{ duration: 0.7, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {/* Image Side */}
                    <div className="flex-1 w-full md:max-w-[50%]">
                      <motion.div
                        className="relative rounded-2xl overflow-hidden cursor-pointer group"
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedCert(cert)}
                      >
                        {/* Glow behind image */}
                        <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-accent/20 via-accent/5 to-transparent blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5">
                          {cert.imageUrl ? (
                            <img
                              src={cert.imageUrl}
                              alt={cert.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-surface-light to-background flex items-center justify-center">
                              <span className="material-symbols-outlined text-7xl text-white/10">
                                workspace_premium
                              </span>
                            </div>
                          )}

                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                          {/* Category Badge */}
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-accent text-xs font-semibold uppercase tracking-wider border border-accent/20">
                              {cert.category}
                            </span>
                          </div>

                          {/* View Button */}
                          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="px-4 py-2 rounded-full bg-accent text-white text-xs font-semibold flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-sm">open_in_new</span>
                              View Details
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Center Dot - Desktop */}
                    <div className="relative z-10 flex-shrink-0 hidden md:flex items-center justify-center">
                      <motion.div
                        className="w-6 h-6 rounded-full bg-accent border-4 border-background"
                        animate={{
                          boxShadow: [
                            "0 0 0 0 rgba(124,58,237,0.4)",
                            "0 0 0 10px rgba(124,58,237,0)",
                            "0 0 0 0 rgba(124,58,237,0.4)",
                          ],
                        }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 }}
                      />
                    </div>

                    {/* Mobile Dot */}
                    <div className="relative z-10 flex-shrink-0 md:hidden absolute left-[-12px] top-6">
                      <div className="w-4 h-4 rounded-full bg-accent border-4 border-background" />
                    </div>

                    {/* Content Side */}
                    <div className="flex-1 w-full md:max-w-[50%]">
                      <motion.div
                        className="glass-panel p-6 md:p-8 relative overflow-hidden group"
                        whileHover={{ scale: 1.02, borderColor: "rgba(124, 58, 237, 0.4)" }}
                      >
                        {/* Decorative glow */}
                        <div className={`absolute ${isLeft ? "top-0 right-0" : "top-0 left-0"} w-32 h-32 bg-accent/5 blur-3xl rounded-full group-hover:bg-accent/10 transition-colors duration-500`} />

                        {/* Date + Category */}
                        <div className={`flex items-center gap-3 mb-4 ${isLeft ? "md:justify-start" : "md:justify-start"}`}>
                          <span className="px-4 py-1.5 rounded-full bg-accent/15 text-accent text-xs font-semibold uppercase tracking-wider border border-accent/20">
                            {cert.date}
                          </span>
                          <span className="text-muted text-label-sm uppercase tracking-widest">
                            {cert.issuer}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-display text-display-sm md:text-body-xl text-primary font-semibold mb-4">
                          {cert.title}
                        </h3>

                        {/* Description */}
                        <p className="text-secondary text-body-lg leading-relaxed mb-5">
                          {cert.description}
                        </p>

                        {/* Highlights */}
                        <div className="flex flex-col gap-3 mb-6">
                          {cert.highlights.map((point, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 flex-shrink-0" />
                              <span className="text-secondary text-body-md leading-relaxed">
                                {point}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Download Button */}
                        {cert.credentialUrl && (
                          <motion.a
                            href={cert.credentialUrl}
                            download
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/15 text-accent text-body-sm font-semibold border border-accent/20 hover:bg-accent/25 hover:border-accent/40 transition-all duration-300"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <span className="material-symbols-outlined text-lg">download</span>
                            Download Certificate
                          </motion.a>
                        )}

                        {/* Bottom accent line */}
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </>
  );
}
