"use client";

import { useState } from "react";
import { X } from "lucide-react";
import portfolio from "@/data/portfolio.json";

const menuItems = [
  { label: "Home", href: "#home", color: "#e8c840" },
  { label: "About Me", href: "#about", color: "#8b5cf6" },
  { label: "Experience", href: "#skills", color: "#22c55e" },
  { label: "Projects", href: "#projects", color: "#6366f1" },
  { label: "Blog", href: "#blog", color: "#06b6d4" },
  { label: "Contact", href: "#contact", color: "#ef4444" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      {/* Hamburger button — top right */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-8 right-8 z-[100] flex flex-col gap-[6px]"
          aria-label="Open menu"
        >
          <span className="block h-[2px] w-7 bg-white" />
          <span className="block h-[2px] w-7 bg-white" />
        </button>
      )}

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Side panel — copper background */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[101] w-full max-w-md menu-panel transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 text-white"
          aria-label="Close menu"
        >
          <X size={28} strokeWidth={1.5} />
        </button>

        <div className="flex h-full flex-col justify-center px-12">
          {/* Social + Menu columns */}
          <div className="flex gap-16">
            {/* Social */}
            <div>
              <h4 className="mb-6 text-sm font-semibold tracking-[0.2em] uppercase text-white/70">
                Social
              </h4>
              <div className="space-y-3">
                {portfolio.social
                  .filter((s) => s.platform !== "Email")
                  .map((s) => (
                    <a
                      key={s.platform}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-lg text-white transition-opacity hover:opacity-70"
                    >
                      {s.platform}
                    </a>
                  ))}
                <a
                  href={portfolio.personal.resumeUrl}
                  className="block text-lg font-semibold uppercase text-white transition-opacity hover:opacity-70"
                >
                  Resume
                </a>
              </div>
            </div>

            {/* Menu */}
            <div>
              <h4 className="mb-6 text-sm font-semibold tracking-[0.2em] uppercase text-white/70">
                Menu
              </h4>
              <div className="space-y-4">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(item.href);
                    }}
                    className="flex items-center gap-3 text-lg text-white transition-opacity hover:opacity-70"
                  >
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Get in touch */}
          <div className="mt-16">
            <h4 className="mb-3 text-sm font-semibold tracking-[0.2em] uppercase text-white/70">
              Get In Touch
            </h4>
            <a
              href={`mailto:${portfolio.personal.email}`}
              className="text-lg text-white transition-opacity hover:opacity-70"
            >
              {portfolio.personal.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
