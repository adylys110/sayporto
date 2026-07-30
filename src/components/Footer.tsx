"use client";

import React from "react";
import { portfolioConfig } from "@/data/portfolio-data";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FAF9F6] dark:bg-[#121110] border-t border-[#C5A880]/30 py-10 sm:py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full border border-[#C5A880] overflow-hidden shrink-0">
              <img
                src={portfolioConfig.profileImage}
                alt={portfolioConfig.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <span className="font-serif font-bold tracking-wider text-sm uppercase text-neutral-900 dark:text-neutral-100 block">
                {portfolioConfig.name}
              </span>
              <p className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
                {portfolioConfig.subtitle}
              </p>
            </div>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full border border-[#C5A880]/40 bg-[#C5A880]/5 text-[#C5A880] hover:bg-[#C5A880] hover:text-neutral-900 transition-all duration-300 flex items-center gap-2 group cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            <span className="text-[10px] font-mono tracking-widest hidden sm:inline pr-1">TOP</span>
          </button>

        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-[#C5A880]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
          <p>{portfolioConfig.copyrightText}</p>
          <a
            href={portfolioConfig.emailHref}
            className="text-[#C5A880] hover:underline transition-colors"
          >
            {portfolioConfig.emailLabel}
          </a>
        </div>

      </div>
    </footer>
  );
}
