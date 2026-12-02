/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Github, ExternalLink, Star } from "lucide-react";
import { PROJECTS } from "../data";

export function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<
    "all" | "featured" | "cv" | "mobile-ai" | "routing"
  >("all");

  const getCategoryLabel = (category: string): string => {
    switch (category) {
      case "cv":
        return "Computer Vision";
      case "mobile-ai":
        return "Mobile & Edge AI";
      case "routing":
        return "V2X Routing";
      default:
        return category.toUpperCase();
    }
  };

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeTab === "all") return true;
    if (activeTab === "featured") return Boolean(p.featured);
    return p.category === activeTab;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
      {/* Intro Header */}
      <div className="space-y-3.5 text-center md:text-left">
        <h2 className="font-display font-bold text-2xl tracking-tight text-[var(--text)]">
          Projects &amp; AI Systems
        </h2>
        <p className="text-[var(--text-secondary)] text-xs md:text-sm max-w-xl leading-relaxed">
          Real-time AI pipelines, edge computer vision applications, Android accessibility ecosystems, and intelligent V2X routing built by Vinay N V, led by flagship projects DeepFish AI and SAFETEEN.
        </p>
      </div>

      {/* Primary Category Switch Filter */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] pb-2.5">
        {(["all", "featured", "cv", "mobile-ai", "routing"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-medium uppercase tracking-tight cursor-pointer transition-all duration-300 ${
              activeTab === tab
                ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-sm font-semibold"
                : "text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--hover-bg)]"
            }`}
          >
            {tab === "all"
              ? "All Projects"
              : tab === "featured"
              ? "Flagship"
              : tab === "cv"
              ? "Computer Vision"
              : tab === "mobile-ai"
              ? "Mobile & Edge AI"
              : "V2X Routing"}
          </button>
        ))}
      </div>

      {/* OVERLAPPING STACKING CARDS GRID */}
      <div className="relative space-y-10 pb-16 min-h-[400px]">
        {filteredProjects.map((proj, idx) => {
          const stickyTopPos = 120 + idx * 24;

          return (
            <div
              key={proj.title}
              className="pcard bento-card rounded-3xl p-6 md:p-8 flex flex-col gap-6 items-start justify-between scroll-reveal revealed bg-[var(--bg-inner)] transition duration-300"
              style={{
                top: `${stickyTopPos}px`,
                zIndex: idx + 1,
              }}
            >
              <div className="w-full space-y-4">
                {/* Year Badge + Category + Featured Pill Row */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {proj.featured && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] font-bold uppercase tracking-wider">
                      <Star className="w-3 h-3 fill-current" />
                      Flagship Project
                    </span>
                  )}
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] font-semibold uppercase">
                    {proj.year}
                  </span>
                  <div className="px-2.5 py-0.5 rounded-full bg-[var(--bg)] text-[var(--text-secondary)] border border-[var(--border)] text-[9px] font-mono tracking-tight uppercase">
                    {getCategoryLabel(proj.category)}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    {proj.emoji && <span className="text-2xl select-none">{proj.emoji}</span>}
                    <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-[var(--text)]">
                      {proj.title}
                    </h3>
                  </div>
                  <h4 className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                    {proj.subtitle}
                  </h4>
                </div>

                <p className="text-[var(--text-secondary)] text-xs md:text-sm leading-relaxed max-w-2xl">
                  {proj.about}
                </p>

                {/* Features Checklist */}
                <div className="space-y-2 pt-1">
                  <span className="text-[10px] font-bold font-mono text-[var(--text-secondary)] uppercase tracking-widest block">
                    Key Highlights
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[var(--text-secondary)] text-xs">
                    {proj.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-1.5">
                        <span className="text-[var(--accent)] shrink-0 select-none font-bold">
                          •
                        </span>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges List */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="key-stack-pill text-[10px] font-mono px-2.5 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Repo Actions Row */}
                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[var(--border)]">
                  <a
                    href={`https://${proj.link}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--accent)] hover:text-[var(--accent-secondary)] font-semibold transition"
                  >
                    <Github className="w-4 h-4" />
                    Source Repository
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
