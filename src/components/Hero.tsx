"use client";

import { motion } from "framer-motion";
import portfolio from "@/data/portfolio.json";

export default function Hero() {
  const titleWords = portfolio.personal.title.split(" ");
  const firstName = portfolio.personal.name.split(" ")[0];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-8 md:px-16">
        {/* Big title — Anton font, nevo style */}
        <motion.h1
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8 leading-[0.95]"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          <span className="block text-[clamp(4rem,12vw,10rem)] uppercase text-[#c0582e]">
            {titleWords[0] || "BACKEND"}
          </span>
          <span className="block text-[clamp(4rem,12vw,10rem)] uppercase text-white ml-4">
            {titleWords.slice(1).join(" ") || "DEVELOPER"}
          </span>
        </motion.h1>

        {/* Bio with randomly bolded words */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bio-text mb-8 max-w-xl text-base leading-relaxed sm:text-lg"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          Hi! I&apos;m {firstName} also known as{" "}
          <strong>{firstName.toUpperCase()}</strong>. A{" "}
          <strong>{portfolio.personal.title}</strong> with hands-on experience{" "}
          <strong>through</strong> building high-performance, scalable,{" "}
          <strong>and responsive</strong> backend solutions.
        </motion.p>

        {/* CTA Button — copper, nevo style */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block rounded-lg bg-[#c0582e] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-white transition-all hover:bg-[#d4734a]"
          >
            My Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
}
