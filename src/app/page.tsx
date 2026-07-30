"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import DigitalPortfolioSheet from "@/components/DigitalPortfolioSheet";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/ProjectModal";
import { ProjectItem } from "@/data/portfolio-data";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#C5A880] selection:text-neutral-900">
      
      {/* Clean Minimal Navigation Bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Direct Freelance Portfolio Showcase: Photo, About Me, Core Competencies, Selected Projects */}
        <DigitalPortfolioSheet onSelectProject={(proj) => setSelectedProject(proj)} />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Interactive Project Preview Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </div>
  );
}
