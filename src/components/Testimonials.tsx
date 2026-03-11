"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import portfolio from "@/data/portfolio.json";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative">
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
            Testimonials
          </h2>
        </motion.div>

        {/* Testimonial list */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ y: 30, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="border-l border-white/10 pl-6"
            >
              <blockquote className="mb-6 text-base leading-relaxed text-white/50 italic sm:text-lg">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div>
                <div className="text-base font-semibold text-white/70">{t.name}</div>
                <div className="text-sm text-white/40">
                  {t.role}, {t.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
