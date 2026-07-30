"use client";

import React, { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, Mail } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio-data";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    }
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#competencies" },
    { label: "Projects", href: "#projects" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF9F6]/90 dark:bg-[#121110]/90 backdrop-blur-md border-b border-[#C5A880]/30 shadow-sm py-3"
          : "bg-[#FAF9F6]/80 dark:bg-[#121110]/80 backdrop-blur-sm py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a href="#about" className="flex items-center gap-2.5 group text-left">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#C5A880] shadow-sm overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0 group-hover:scale-105 transition-transform">
            <img src={portfolioConfig.profileImage} alt={portfolioConfig.name} className="w-full h-full object-cover object-top" />
          </div>
          <div>
            <span className="font-serif font-bold text-base sm:text-lg tracking-wider block leading-tight text-neutral-900 dark:text-neutral-100">
              {portfolioConfig.name}
            </span>
            <span className="text-[10px] tracking-widest text-[#C5A880] uppercase block font-mono">
              FREELANCE DEVELOPER
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-300 hover:text-[#C5A880] dark:hover:text-[#D4C3A3] transition-colors relative py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Theme Toggle & Email CTA */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-[#C5A880]/40 bg-[#C5A880]/5 text-neutral-700 dark:text-neutral-200 hover:bg-[#C5A880]/20 transition-all cursor-pointer"
            title="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#D4C3A3]" /> : <Moon className="w-4 h-4 text-[#A8895E]" />}
          </button>

          <a
            href={portfolioConfig.emailHref}
            className="px-4 py-2 rounded-full bg-[#1A1A1A] dark:bg-[#F5F2EB] text-[#FAF9F6] dark:text-[#121110] text-xs font-mono font-semibold tracking-wider uppercase hover:bg-[#C5A880] dark:hover:bg-[#C5A880] dark:hover:text-[#121110] transition-all duration-300 shadow-sm flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email Me</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center sm:hidden gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-[#C5A880]/40 bg-[#C5A880]/5 text-neutral-700 dark:text-neutral-200"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-800 dark:text-neutral-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] dark:bg-[#121110] border-b border-[#C5A880]/30 px-6 py-6 space-y-4 shadow-xl">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-mono tracking-widest text-neutral-800 dark:text-neutral-200 py-2 border-b border-neutral-200 dark:border-neutral-800 uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2">
            <a
              href={portfolioConfig.emailHref}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-[#1A1A1A] dark:bg-[#F5F2EB] text-[#FAF9F6] dark:text-[#121110] text-center text-xs font-mono font-bold tracking-wider uppercase block shadow-md"
            >
              Email Me Direct
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
