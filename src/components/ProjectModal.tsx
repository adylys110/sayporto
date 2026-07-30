"use client";

import React, { useState, useEffect } from "react";
import { ProjectItem } from "@/data/portfolio-data";
import { X, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [currentImage, setCurrentImage] = useState(0);

  // Reset image index when project changes
  useEffect(() => {
    setCurrentImage(0);
  }, [project?.id]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const images = project.images ?? [];
  const hasMultiple = images.length > 1;

  const prev = () => setCurrentImage((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setCurrentImage((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      {/* Modal Box */}
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#FAF9F6] dark:bg-[#1A1816] border border-[#C5A880]/60 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── IMAGE CAROUSEL ── */}
        {images.length > 0 && (
          <div className="relative w-full bg-neutral-900 overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <img
              key={currentImage}
              src={images[currentImage]}
              alt={`${project.title} — screenshot ${currentImage + 1}`}
              className="w-full h-full object-cover object-top"
            />

            {/* Gradient overlay at bottom */}
            <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Image counter */}
            {hasMultiple && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      i === currentImage ? "bg-white w-4" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Prev / Next Buttons */}
            {hasMultiple && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        )}

        {/* ── CONTENT ── */}
        <div className="p-6 sm:p-8">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors z-10"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Category label */}
          <p className="text-[10px] font-mono tracking-widest text-[#C5A880] uppercase mb-2">
            {project.category}
          </p>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-serif font-semibold text-neutral-900 dark:text-neutral-100 leading-snug mb-4">
            {project.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-neutral-800 dark:text-neutral-200"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-light leading-relaxed mb-6 border-t border-[#C5A880]/20 pt-5">
            <p>{project.longDescription || project.description}</p>
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                    i === currentImage
                      ? "border-[#C5A880] opacity-100"
                      : "border-transparent opacity-50 hover:opacity-75"
                  }`}
                >
                  <img
                    src={src}
                    alt={`thumbnail ${i + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#C5A880]/20">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-[#F5F2EB] text-white dark:text-neutral-900 text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#C5A880] dark:hover:bg-[#C5A880] transition-colors flex items-center gap-2 shadow-md"
              >
                Live Demo
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-[#C5A880] text-neutral-800 dark:text-neutral-200 text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#C5A880]/15 transition-colors flex items-center gap-2"
              >
                Source Code
                <GitHubIcon className="w-3.5 h-3.5" />
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="text-xs font-mono text-neutral-400 italic">
                — Private / Internal Project —
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
