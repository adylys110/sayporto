"use client";

import React, { useState } from "react";
import { portfolioConfig, ProjectItem, CompetencyItem } from "@/data/portfolio-data";
import {
  Code2,
  Palette,
  Database,
  Mail,
  MapPin,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export default function DigitalPortfolioSheet({
  onSelectProject,
}: {
  onSelectProject?: (project: ProjectItem) => void;
}) {
  const [activeCompetency, setActiveCompetency] = useState<string | null>(null);

  const getIcon = (iconName: CompetencyItem["iconName"]) => {
    switch (iconName) {
      case "code":
        return <Code2 className="w-4 h-4 text-[#C5A880]" />;
      case "palette":
        return <Palette className="w-4 h-4 text-[#C5A880]" />;
      case "database":
        return <Database className="w-4 h-4 text-[#C5A880]" />;
      default:
        return <Code2 className="w-4 h-4 text-[#C5A880]" />;
    }
  };

  return (
    <section id="about" className="pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Main Card Container */}
      <div className="relative bg-[#FAF9F6] dark:bg-[#1A1816] rounded-2xl sm:rounded-3xl border border-[#C5A880]/50 shadow-xl dark:shadow-2xl p-6 sm:p-12 lg:p-16 overflow-hidden marble-bg transition-colors duration-300">

        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C5A880]/60 rounded-tl-2xl" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#C5A880]/60 rounded-tr-2xl" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#C5A880]/60 rounded-bl-2xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C5A880]/60 rounded-br-2xl" />

        {/* ------------------------------------------------------------------ */}
        {/* HEADER */}
        {/* ------------------------------------------------------------------ */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#C5A880]/60 pb-6 mb-10 gap-4">
          <div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-light tracking-wide text-neutral-900 dark:text-neutral-100 uppercase">
              {portfolioConfig.name}
            </h1>
            <p className="text-xs sm:text-sm font-mono tracking-widest text-neutral-600 dark:text-neutral-400 mt-1 uppercase">
              {portfolioConfig.subtitle}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="inline-block px-3 py-1 rounded border border-[#C5A880]/50 bg-[#C5A880]/10 text-[#C5A880] text-xs font-mono tracking-widest uppercase">
              {portfolioConfig.portfolioYearTag}
            </span>
          </div>
        </header>

        {/* ------------------------------------------------------------------ */}
        {/* ROW 1: PROFILE PHOTO + ABOUT + COMPETENCIES */}
        {/* ------------------------------------------------------------------ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-16 items-start">

          {/* Profile Photo */}
          <div id="competencies" className="lg:col-span-4 flex flex-col items-center justify-center text-center">
            <div className="relative group p-2 rounded-full border-2 border-[#C5A880] shadow-2xl bg-white dark:bg-neutral-800 transition-transform duration-500 hover:scale-105">
              <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden border-4 border-white dark:border-neutral-900 bg-neutral-100 dark:bg-neutral-900 relative">
                <img
                  src={portfolioConfig.profileImage}
                  alt={portfolioConfig.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A880]/30 to-[#FAF9F6] dark:to-neutral-900 flex flex-col items-center justify-center p-4 -z-10">
                  <Sparkles className="w-12 h-12 text-[#C5A880] mb-2 animate-pulse" />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <span className="text-xs font-mono text-[#C5A880] tracking-widest uppercase block">
                ✦ FREELANCE WEB DEVELOPER ✦
              </span>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-xs mx-auto">
                {portfolioConfig.aboutPlaceholderNote}
              </p>
            </div>
          </div>

          {/* About + Competencies */}
          <div className="lg:col-span-8 space-y-10">

            {/* About Me */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <h2 className="text-lg sm:text-xl font-serif font-semibold tracking-wider text-neutral-900 dark:text-neutral-100 uppercase">
                  {portfolioConfig.aboutTitle}
                </h2>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C5A880] to-transparent" />
              </div>
              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                {portfolioConfig.aboutText}
              </p>
            </div>

            {/* Core Competencies */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <h2 className="text-lg sm:text-xl font-serif font-semibold tracking-wider text-neutral-900 dark:text-neutral-100 uppercase">
                  {portfolioConfig.competenciesTitle}
                </h2>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C5A880] to-transparent" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {portfolioConfig.competencies.map((comp) => {
                  const isExpanded = activeCompetency === comp.id;
                  return (
                    <div
                      key={comp.id}
                      onClick={() => setActiveCompetency(isExpanded ? null : comp.id)}
                      className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                        isExpanded
                          ? "bg-[#C5A880]/10 border-[#C5A880] shadow-md"
                          : "bg-white/60 dark:bg-[#23201D]/60 border-[#C5A880]/30 hover:border-[#C5A880]/70 hover:bg-white dark:hover:bg-[#2A2623]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded bg-[#C5A880]/15">
                            {getIcon(comp.iconName)}
                          </span>
                          <h3 className="font-mono text-xs font-bold tracking-wider uppercase text-neutral-900 dark:text-neutral-100">
                            {comp.title}
                          </h3>
                        </div>
                        <span className="text-xs text-[#C5A880] font-mono">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </div>

                      <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light mt-1">
                        {comp.summary}
                      </p>

                      {isExpanded && (
                        <div className="mt-4 pt-3 border-t border-[#C5A880]/20 flex flex-wrap gap-1.5 animate-fadeIn">
                          {comp.detailedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C5A880]/20 text-neutral-900 dark:text-neutral-100"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 text-right italic">
                * Click any competency card to reveal full technical stack
              </p>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ROW 2: SELECTED PROJECTS */}
        {/* ------------------------------------------------------------------ */}
        <div id="projects" className="space-y-8 mb-16">
          <div className="flex items-center gap-4">
            <h2 className="text-lg sm:text-xl font-serif font-semibold tracking-wider text-neutral-900 dark:text-neutral-100 uppercase">
              {portfolioConfig.projectsTitle}
            </h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C5A880] to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioConfig.projects.map((proj, idx) => (
              <div
                key={proj.id}
                onClick={() => onSelectProject && onSelectProject(proj)}
                className="group flex flex-col rounded-xl border border-[#C5A880]/30 bg-white/70 dark:bg-[#23201D]/70 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C5A880] transition-all duration-300 cursor-pointer"
              >
                {/* Project Thumbnail */}
                <div className="w-full h-44 overflow-hidden bg-neutral-100 dark:bg-neutral-900 relative">
                  {proj.images && proj.images.length > 0 ? (
                    <img
                      src={proj.images[0]}
                      alt={proj.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#C5A880]/40">
                      <ExternalLink className="w-8 h-8" />
                    </div>
                  )}
                  {/* Image count badge */}
                  {proj.images && proj.images.length > 1 && (
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-mono">
                      1 / {proj.images.length}
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A880]">
                      {String(idx + 1).padStart(2, "0")} / {proj.category}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#C5A880] transition-colors flex-shrink-0" />
                  </div>

                  <h3 className="font-serif font-medium text-base text-neutral-900 dark:text-neutral-100 leading-snug group-hover:text-[#C5A880] transition-colors mb-2">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-neutral-600 dark:text-neutral-300 font-light leading-relaxed mb-4 flex-1">
                    {proj.description}
                  </p>

                  <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800/60 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {proj.tags.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-200/60 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                        >
                          #{t}
                        </span>
                      ))}
                      {proj.tags.length > 2 && (
                        <span className="text-[10px] font-mono px-1 py-0.5 text-neutral-500">
                          +{proj.tags.length - 2}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono text-[#C5A880] flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                      View <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* CONTACT BAR */}
        {/* ------------------------------------------------------------------ */}
        <footer className="pt-8 border-t border-[#C5A880]/60 flex flex-col md:flex-row items-center justify-between gap-6 text-xs sm:text-sm font-mono tracking-wider text-neutral-700 dark:text-neutral-300">

          <a
            href={portfolioConfig.emailHref}
            className="flex items-center gap-2.5 hover:text-[#C5A880] transition-colors group"
          >
            <span className="p-2 rounded-full bg-[#C5A880]/15 text-[#C5A880] group-hover:bg-[#C5A880] group-hover:text-neutral-900 transition-colors">
              <Mail className="w-4 h-4" />
            </span>
            <span>Email | {portfolioConfig.emailLabel}</span>
          </a>

          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-full bg-[#C5A880]/15 text-[#C5A880]">
              <MapPin className="w-4 h-4" />
            </span>
            <span>Location | {portfolioConfig.locationLabel}</span>
          </div>

        </footer>

      </div>
    </section>
  );
}
