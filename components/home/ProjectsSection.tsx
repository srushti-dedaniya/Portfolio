"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { projects } from "@/data/projects";
import { Project } from "@/types/project";
import ProjectModal from "./ProjectModal";

const colorMap = {
  blue: "from-blue-500/20 to-blue-600/5",
  purple: "from-purple-500/20 to-purple-600/5",
  red: "from-red-500/20 to-red-600/5",
  emerald: "from-emerald-500/20 to-emerald-600/5",
};

const statusColorMap = {
  Live: "bg-emerald-500/20 text-emerald-400",
  "In Development": "bg-amber-500/20 text-amber-400",
  Completed: "bg-accent/20 text-accent",
};

interface ProjectsSectionProps {
  limit?: number;
  showFilters?: boolean;
  showViewAll?: boolean;
}

export default function ProjectsSection({
  limit,
  showFilters = false,
  showViewAll = false,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    []
  );

  const visibleProjects = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter((project) => project.category === activeCategory);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [activeCategory, limit]);

  return (
    <>
      <section id="projects" className="py-24 px-6 md:px-12">
        <motion.div
          className="max-w-container-max mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={fadeInUp} className="mb-16">
            <span className="text-accent font-label text-label-lg uppercase tracking-widest block mb-4">
              Selected Work
            </span>
            <h2 className="font-display text-display-lg md:text-display-xl text-primary">
              Built to Be Used
            </h2>
          </motion.div>

          {showFilters && (
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-3 mb-10 -mt-6"
            >
              {categories.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-body-sm font-medium border transition-all duration-300 ${
                      active
                        ? "bg-accent/20 text-accent border-accent/40"
                        : "bg-white/[0.03] text-secondary border-white/5 hover:border-accent/30 hover:text-primary"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                variants={fadeInUp}
                onClick={() => setSelectedProject(project)}
                className="bento-card overflow-hidden flex flex-col cursor-pointer group"
              >
                {project.imageUrl ? (
                  <div
                    className={`h-48 md:h-64 bg-cover bg-center bg-gradient-to-br transition-transform duration-500 group-hover:scale-105 ${
                      colorMap[project.color]
                    }`}
                    style={{ backgroundImage: `url('${project.imageUrl}')` }}
                  />
                ) : (
                  <div
                    className={`h-48 md:h-64 bg-gradient-to-br ${
                      colorMap[project.color]
                    } flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-6xl text-white/20">
                      deployed_code
                    </span>
                  </div>
                )}

                <div className="p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    {project.status && (
                      <span
                        className={`px-3 py-1 rounded-full font-label text-xs font-medium ${
                          statusColorMap[project.status]
                        }`}
                      >
                        {project.status}
                      </span>
                    )}
                    <span className="text-muted font-label text-body-sm">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-display-sm text-primary">
                    {project.title}
                  </h3>

                  {project.tagline && (
                    <p className="text-accent font-label text-body-sm font-medium -mt-2">
                      {project.tagline}
                    </p>
                  )}

                  <p className="text-secondary text-body-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.stats && (
                    <div className="flex gap-4 mt-2">
                      {project.stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                          <span className="text-accent font-display text-body-lg font-bold block">
                            {stat.value}
                          </span>
                          <span className="text-muted text-label-sm">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-accent text-body-sm mt-2 font-medium">
                    <span>Open the Build</span>
                    <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {showViewAll && (
            <motion.div variants={fadeInUp} className="flex justify-center mt-12">
              <Link href="/projects" className="btn-outline">
                See Every Build
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
