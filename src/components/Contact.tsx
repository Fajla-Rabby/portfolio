"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";
import portfolio from "@/data/portfolio.json";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSent(false), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding relative">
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
            Get In Touch
          </h2>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left: text */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3
              className="mb-6 text-3xl font-light text-white/80 sm:text-4xl"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              Let&apos;s work together.
            </h3>
            <p className="mb-8 max-w-md text-base text-white/40">
              Have a project in mind or want to collaborate? Drop me a message.
            </p>
            <a
              href={`mailto:${portfolio.personal.email}`}
              className="text-lg text-[#c0582e] transition-opacity hover:opacity-70"
              style={{ fontFamily: "var(--font-anton)" }}
            >
              {portfolio.personal.email}
            </a>
          </motion.div>

          {/* Right: form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm uppercase tracking-wider text-white/40">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-base text-white/80 placeholder:text-white/25 outline-none transition-colors focus:border-[#c0582e]"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm uppercase tracking-wider text-white/40">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-base text-white/80 placeholder:text-white/25 outline-none transition-colors focus:border-[#c0582e]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm uppercase tracking-wider text-white/40">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full resize-none border-b border-white/10 bg-transparent px-0 py-3 text-base text-white/80 placeholder:text-white/25 outline-none transition-colors focus:border-[#c0582e]"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#c0582e] px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition-all hover:bg-[#d4734a] disabled:opacity-60"
            >
              {sending ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Sending...
                </>
              ) : sent ? (
                "Sent!"
              ) : (
                <>
                  <Send size={14} />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
