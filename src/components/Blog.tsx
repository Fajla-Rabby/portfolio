"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import portfolio from "@/data/portfolio.json";

export default function Blog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blog" className="section-padding relative">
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
            Blog
          </h2>
        </motion.div>

        {/* Blog list */}
        <div>
          {portfolio.blog.map((post, i) => (
            <motion.a
              key={post.title}
              href={post.url}
              target={post.url !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ y: 30, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="group block border-b border-white/10 py-6 first:border-t"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-sm text-white/35">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <h3
                    className="text-xl font-light text-white/60 transition-colors group-hover:text-[#c0582e] sm:text-2xl"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    {post.title}
                  </h3>
                  <div className="mt-2 flex gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-sm text-white/35">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight
                  size={20}
                  className="mt-2 shrink-0 text-white/20 transition-all group-hover:text-[#c0582e] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
