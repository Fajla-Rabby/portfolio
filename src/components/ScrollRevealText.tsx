"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollRevealTextProps {
  text: string;
}

export default function ScrollRevealText({ text }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.15"],
  });

  const words = text.split(" ");

  return (
    <div ref={containerRef} className="px-8 py-32 md:px-16">
      <div className="mx-auto max-w-[1600px]">
        <p
          className="text-3xl font-light leading-snug sm:text-4xl md:text-5xl lg:text-6xl"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} word={word} range={[start, end]} progress={scrollYProgress} />
            );
          })}
        </p>
      </div>
    </div>
  );
}

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const opacity = useTransform(progress, range, [0.12, 0.85]);

  return (
    <motion.span style={{ opacity }} className="mr-[0.35em] inline-block text-white">
      {word}
    </motion.span>
  );
}
