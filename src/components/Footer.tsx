"use client";

import portfolio from "@/data/portfolio.json";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-8 py-6 text-center md:px-16">
      <p className="text-xs text-white/25">
        &copy; {new Date().getFullYear()} {portfolio.personal.name}. All rights reserved.
      </p>
    </footer>
  );
}
