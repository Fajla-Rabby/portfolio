"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface CodeBlockProps {
  text: string;
}

export default function CodeBlock({ text }: CodeBlockProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ y: 30, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="flex justify-end px-8 py-16 md:px-16"
    >
      <div className="max-w-lg">
        <p className="code-tag">&lt;span&gt;</p>
        <p className="code-body">{text}</p>
        <p className="code-tag">&lt;/span&gt;</p>
      </div>
    </motion.div>
  );
}
