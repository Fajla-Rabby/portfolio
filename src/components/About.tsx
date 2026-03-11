"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import portfolio from "@/data/portfolio.json";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative">
      <div ref={ref} className="mx-auto max-w-[1600px] px-8 md:px-16">
        {/* Section header — nevo style with asterisk */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-3"
        >
          <span className="text-lg text-[#c0582e]">&#x2731;</span>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
            About Me
          </h2>
        </motion.div>

        {/* Title */}
        <motion.h3
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 text-3xl font-light text-white/90 sm:text-4xl"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          This is me. I&apos;m{" "}
          <strong className="font-semibold text-white">{portfolio.personal.name}</strong>.
        </motion.h3>

        {/* Bio */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 max-w-2xl space-y-4"
        >
          {portfolio.personal.fullBio.split("\n\n").map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-white/60 sm:text-lg">
              {p}
            </p>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {portfolio.stats.map((stat) => (
            <div key={stat.label}>
              <div
                className="text-4xl font-light text-[#c0582e]"
                style={{ fontFamily: "var(--font-anton)" }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-sm uppercase tracking-wider text-white/45">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
