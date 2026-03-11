"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import portfolio from "@/data/portfolio.json";

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding relative">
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
            My Stack
          </h2>
        </motion.div>

        {/* Skills grid — minimal */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ y: 30, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <h3
                className="mb-4 text-lg font-semibold text-white/80"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="rounded-full border border-white/10 px-4 py-2 text-base text-white/55 transition-all hover:border-[#c0582e]/50 hover:text-white/80"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
