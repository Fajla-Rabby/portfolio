"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { ExternalLink, Github } from "lucide-react";
import portfolio from "@/data/portfolio.json";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const previewRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    mousePosRef.current = { x: e.clientX, y: e.clientY };
    if (previewRef.current) {
      previewRef.current.style.left = `${e.clientX + 20}px`;
      previewRef.current.style.top = `${e.clientY - 100}px`;
    }
  }, []);

  return (
    <section id="projects" className="section-padding relative">
      <div ref={ref} className="mx-auto max-w-[1600px] px-8 md:px-16">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-3"
        >
          <span className="text-lg text-[#c0582e]">&#x2731;</span>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
            Selected Projects
          </h2>
        </motion.div>

        {/* Project list */}
        <div>
          {portfolio.projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ y: 30, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onMouseMove={handleMouseMove}
              className="group border-b border-white/10 py-8 first:border-t"
            >
              <div className="flex items-start gap-6">
                {/* Number */}
                <span
                  className="mt-2 text-sm text-white/30"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  _{String(i + 1).padStart(2, "0")}.
                </span>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4">
                    <h3
                      className="text-2xl text-white/50 transition-colors duration-300 group-hover:text-[#c0582e] sm:text-3xl md:text-4xl"
                      style={{ fontFamily: "var(--font-josefin)", fontWeight: 300 }}
                    >
                      {project.title}
                    </h3>

                    {/* Links */}
                    <div className="flex gap-3 opacity-0 transition-opacity group-hover:opacity-100">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title} live site`}
                          className="text-white/40 transition-colors hover:text-[#c0582e]"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="text-white/40 transition-colors hover:text-[#c0582e]"
                        >
                          <Github size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Tech */}
                  <div className="mt-3 flex flex-wrap gap-3">
                    {project.tech.map((t, ti) => (
                      <span key={t} className="flex items-center gap-2 text-sm text-white/40">
                        {ti > 0 && <span className="text-[#c0582e]">&#x2022;</span>}
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating preview — positioned via ref, no re-renders */}
        <div
          ref={previewRef}
          className="pointer-events-none fixed z-50 hidden overflow-hidden rounded-lg lg:block"
          style={{
            width: 300,
            height: 190,
            opacity: hoveredIndex !== null && portfolio.projects[hoveredIndex]?.image ? 1 : 0,
            transition: "opacity 0.2s ease",
          }}
        >
          {hoveredIndex !== null && portfolio.projects[hoveredIndex]?.image && (
            <img
              src={portfolio.projects[hoveredIndex].image!}
              alt={portfolio.projects[hoveredIndex].title}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}
