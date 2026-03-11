"use client";

import { motion } from "framer-motion";
import portfolio from "@/data/portfolio.json";

export default function VerticalSidebar() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed bottom-10 left-3 z-40 hidden xl:flex flex-col items-center"
    >
      <a
        href={`mailto:${portfolio.personal.email}`}
        className="vertical-text text-xs tracking-widest text-white/40 transition-colors hover:text-white/80"
        style={{ fontFamily: "var(--font-anton)" }}
      >
        {portfolio.personal.email}
      </a>
    </motion.div>
  );
}
