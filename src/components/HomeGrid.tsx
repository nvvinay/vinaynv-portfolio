/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  GraduationCap,
  Trophy,
  Cpu,
  MapPin,
  Copy,
  Check,
  Download,
  Award,
  User,
  Star,
  ExternalLink,
  Briefcase,
} from "lucide-react";
import { motion } from "motion/react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SOFT_SKILLS,
  WORK_ENTRIES,
} from "../data";

interface HomeGridProps {
  onNavigate: (view: string) => void;
}

export function HomeGrid({ onNavigate }: HomeGridProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadResume = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      const response = await fetch(PROFILE.resumeAssetPath);
      if (!response.ok) throw new Error("Failed to fetch resume PDF");
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", "Vinay_NV_Resume.pdf");
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      const link = document.createElement("a");
      link.href = PROFILE.resumeAssetPath;
      link.setAttribute("download", "Vinay_NV_Resume.pdf");
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 110 },
    },
  };

  const tickerItems = [
    { name: "DEEPFISH AI LLP", sub: "CO-FOUNDER • DPIIT STARTUP" },
    { name: "ELEVATE LABS", sub: "DATA ANALYST INTERN" },
    { name: "INFOSYS SPRINGBOARD", sub: "AI INTERN" },
    { name: "ACM STUDENT CHAPTER", sub: "JNNCE TREASURER" },
    { name: "NEWGEN IEDC", sub: "₹2.5L GRANT FUNDING" },
    { name: "MAHE MOBILITY 2026", sub: "TOP 10 TEAMS" },
  ];

  return (
    <motion.main
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-6xl mx-auto px-4 py-8 relative z-10 transition-colors duration-300 space-y-8"
    >
      {/* 1. MASTER UPPER CONTAINER CARD: HERO BLOCK */}
      <motion.div
        variants={itemVariants}
        className="rounded-[40px] md:rounded-[56px] bg-[var(--bg-section)] p-6 md:p-10 border border-[var(--border)] shadow-[var(--card-shadow)] relative overflow-hidden flex flex-col items-center gap-8 md:gap-11 py-8 md:py-14 transition-all duration-300"
      >
        {/* Subtle decorative mesh background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#2563EB12_1px,transparent_1px)] dark:bg-[radial-gradient(#60A5FA14_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />

        {/* Top bar headers inside the hero block */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-4 border-b border-[var(--border)] pb-6 relative z-10">
          {/* Email, Copy, Phone & Resume group */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[11px] md:text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] font-medium transition"
            >
              {PROFILE.email}
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[10px] md:text-[11px] text-[var(--text)] font-semibold font-mono tracking-tight transition duration-200 cursor-pointer shrink-0"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3 h-3 text-[var(--accent)]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[var(--accent-secondary)]" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.resumeAssetPath}
              download="Vinay_NV_Resume.pdf"
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[10px] md:text-[11px] text-[var(--text)] font-semibold font-mono tracking-tight transition duration-200 cursor-pointer shrink-0"
            >
              <Download className="w-3 h-3 text-[var(--accent-secondary)]" />
              <span>Download Resume</span>
            </a>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[10px] md:text-[11px] text-[var(--text)] font-semibold font-mono tracking-tight transition duration-200 shrink-0"
            >
              <Phone className="w-3 h-3 text-[var(--accent-secondary)]" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 text-[11px] md:text-xs font-mono font-medium text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1 mr-2">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              {PROFILE.location}
            </span>
            <span className="text-[var(--border)]">|</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent)] transition"
            >
              LinkedIn
            </a>
            <span className="text-[var(--border)]">/</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent)] transition"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Hero Tagline Heading */}
        <div className="w-full text-center space-y-4 max-w-[850px] relative z-10 pb-2">
          <h1 className="font-sans font-extrabold text-4xl md:text-7xl tracking-tight text-[var(--text)] leading-tight select-text">
            {PROFILE.name}
            <span className="block text-xl md:text-4xl font-semibold text-[var(--accent)] mt-2">
              AI &amp; ML Engineer
            </span>
          </h1>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-xs md:text-sm tracking-normal leading-relaxed">
            Final-year B.E. AI &amp; ML student at JNNCE, Shivamogga, and{" "}
            <strong className="highlight-iedc font-semibold">
              Co-founder of DeepFish AI LLP
            </strong>
            , a DPIIT-recognised startup under Startup India. Building real-time AI systems across Machine Learning, Deep Learning, Computer Vision, and Data Analysis.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex flex-wrap items-center justify-center gap-3 z-10">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate("projects")}
            className="px-6 py-3.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs md:text-sm font-semibold tracking-tight uppercase hover:opacity-90 border border-[var(--accent)] transition-all duration-300 cursor-pointer shadow-sm inline-flex items-center gap-1.5"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </motion.button>
        </div>

        {/* Integrated Marquee Ticker */}
        <div className="w-[calc(100%+3rem)] md:w-[calc(100%+5rem)] -mx-6 md:-mx-10 pt-8 border-t border-[var(--border)] overflow-hidden relative z-10">
          <div className="ticker-container opacity-75 hover:opacity-100 transition duration-300">
            <div className="ticker-track flex items-center gap-16 md:gap-24">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  className="flex items-center gap-16 md:gap-24 shrink-0"
                  aria-hidden={dupIdx === 1}
                >
                  {tickerItems.map((item) => (
                    <div
                      key={`${dupIdx}-${item.name}`}
                      className="flex flex-col items-center justify-center select-none cursor-default shrink-0 min-w-[150px]"
                    >
                      <span className="font-sans font-extrabold text-sm md:text-base tracking-[0.12em] text-[var(--text)]">
                        {item.name}
                      </span>
                      <span className="text-[7px] font-mono tracking-widest text-[var(--text-secondary)] mt-1">
                        {item.sub}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. ABOUT SECTION */}
      <motion.section
        id="about"
        variants={itemVariants}
        className="rounded-[28px] md:rounded-[36px] bg-[var(--bg-section)] p-6 md:p-8 border border-[var(--border)] shadow-[var(--card-shadow)] space-y-5"
      >
        <div className="flex items-center justify-between">
          <span className="key-stack-title text-[11px] font-mono font-bold tracking-[0.18em] uppercase">
            ABOUT ME
          </span>
          <User className="w-4 h-4 text-[var(--accent)]" />
        </div>

        <p className="text-sm md:text-base text-[var(--text)] leading-relaxed max-w-4xl">
          {PROFILE.about}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[var(--border)]">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)] block">
              Soft Skills
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SOFT_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="key-stack-pill text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)] block">
              Languages
            </span>
            <div className="flex flex-wrap gap-1.5">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="key-stack-pill text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. PROJECTS SECTION (DEEPFISH AI & SAFETEEN PROMINENT + ALL 4 PROJECTS) */}
      <motion.section id="projects" variants={itemVariants} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
          <div>
            <span className="key-stack-title text-[11px] font-mono font-bold tracking-[0.18em] uppercase block">
              PROJECTS
            </span>
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-[var(--text)] mt-1">
              Featured AI &amp; Engineering Work
            </h2>
          </div>
          <button
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:text-[var(--accent-secondary)] transition cursor-pointer self-start sm:self-auto"
          >
            <span>Open Projects Archive</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Two Most Prominent Flagship Projects: DeepFish AI & SAFETEEN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((proj) => (
            <motion.div
              key={proj.title}
              whileHover={{ y: -3, transition: { type: "spring", stiffness: 300 } }}
              className="bento-card rounded-[28px] md:rounded-[36px] p-6 md:p-8 flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-3 py-1 rounded-full bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] font-bold uppercase tracking-wider">
                    <Star className="w-3 h-3 fill-current" />
                    {proj.badge || "Flagship Project"}
                  </span>
                  <span className="text-2xl select-none">{proj.emoji}</span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-[var(--text)]">
                    {proj.title}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mt-1">
                    {proj.subtitle}
                  </p>
                </div>

                <ul className="space-y-2 text-xs md:text-[13px] text-[var(--text-secondary)]">
                  {proj.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[var(--accent)] font-bold shrink-0">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-3 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="key-stack-pill text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://${proj.link}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:text-[var(--accent-secondary)] transition"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Repository</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Remaining Two Projects: Microsleep Detection & CellRoute AI */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((proj) => (
            <motion.div
              key={proj.title}
              whileHover={{ y: -3, transition: { type: "spring", stiffness: 300 } }}
              className="bento-card rounded-[28px] md:rounded-[32px] p-6 md:p-7 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] font-semibold uppercase">
                    {proj.year}
                  </span>
                  <span className="text-xl select-none">{proj.emoji}</span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg md:text-xl tracking-tight text-[var(--text)]">
                    {proj.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">
                    {proj.subtitle}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {proj.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[var(--accent)] font-bold shrink-0">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-3 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="key-stack-pill text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://${proj.link}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:text-[var(--accent-secondary)] transition"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Repository</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. TECHNICAL SKILLS SECTION */}
      <motion.section
        id="skills"
        variants={itemVariants}
        whileHover={{ y: -3, transition: { type: "spring", stiffness: 300 } }}
        className="rounded-[28px] md:rounded-[32px] bg-[var(--bg-section)] p-6 md:p-8 border border-[var(--border)] shadow-[var(--card-shadow)] space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="key-stack-title text-[11px] font-mono font-bold tracking-[0.18em] uppercase block">
              TECHNICAL SKILLS
            </span>
            <h2 className="font-display font-bold text-xl md:text-2xl text-[var(--text)] mt-1">
              Engineering &amp; AI Stack
            </h2>
          </div>
          <Cpu className="w-5 h-5 text-[var(--accent)]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl p-4 bg-[var(--bg-inner)] border border-[var(--border)] space-y-3 shadow-xs"
            >
              <h3 className="key-stack-title text-[11px] font-mono font-bold uppercase tracking-wider">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="key-stack-pill text-[12px] font-mono font-semibold px-2.5 py-1 rounded-lg cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 5. EXPERIENCE SECTION */}
      <motion.section
        id="experience"
        variants={itemVariants}
        whileHover={{ y: -3, transition: { type: "spring", stiffness: 300 } }}
        className="rounded-[28px] md:rounded-[32px] bg-[var(--bg-section)] p-6 md:p-8 border border-[var(--border)] shadow-[var(--card-shadow)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 md:mb-8">
          <div className="flex items-center gap-2.5">
            <Briefcase className="w-5 h-5 text-[var(--accent)]" />
            <h2 className="font-sans font-bold text-lg md:text-2xl text-[var(--text)] tracking-tight">
              Experience
            </h2>
          </div>
          <button
            onClick={() => onNavigate("work")}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:text-[var(--accent-secondary)] transition cursor-pointer self-start sm:self-auto"
          >
            <span>View Full Experience</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="relative border-l border-[var(--border)] ml-2 pl-6 space-y-8">
          {WORK_ENTRIES.map((entry, index) => (
            <div
              key={`roadmap-${index}`}
              className="relative rounded-2xl p-5 bg-[var(--bg)] border border-[var(--border)] space-y-3.5"
            >
              <div
                className="absolute -left-[32px] top-6 w-[14px] h-[14px] bg-[var(--bg-inner)] border-[2px] rounded-full"
                style={{
                  borderColor:
                    index % 2 === 0 ? "var(--accent)" : "var(--accent-secondary)",
                }}
              />
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="timeline-title font-bold text-[15px] md:text-[17px] leading-snug">
                    {entry.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="timeline-meta text-[13px] font-semibold text-[var(--accent)]">
                      {entry.company}
                    </span>
                    {entry.locationOrMode && (
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] font-medium">
                        {entry.locationOrMode}
                      </span>
                    )}
                  </div>
                </div>
                <span className="timeline-meta text-[12px] font-mono shrink-0">
                  {entry.period}
                </span>
              </div>

              {entry.description && (
                <p className="text-xs md:text-[13px] text-[var(--text)] leading-relaxed">
                  {entry.description}
                </p>
              )}

              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)] block">
                  Key Responsibilities
                </span>
                <ul className="space-y-1.5">
                  {entry.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="timeline-desc text-[12px] md:text-[13px] leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-[var(--accent)] font-bold shrink-0">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {entry.tags && entry.tags.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)] block">
                    {entry.tagsLabel || "Technologies"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="key-stack-pill text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      {/* 6. ACHIEVEMENTS SECTION */}
      <motion.section
        id="achievements"
        variants={itemVariants}
        whileHover={{ y: -3, transition: { type: "spring", stiffness: 300 } }}
        className="rounded-[28px] md:rounded-[32px] bg-[var(--bg-section)] p-6 md:p-8 border border-[var(--border)] shadow-[var(--card-shadow)] space-y-5"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="key-stack-title text-[11px] font-mono font-bold tracking-[0.18em] uppercase block">
              ACHIEVEMENTS
            </span>
            <h2 className="font-display font-bold text-xl md:text-2xl text-[var(--text)] mt-1">
              Grants, Startup Recognition &amp; Honours
            </h2>
          </div>
          <Trophy className="w-5 h-5 text-[var(--accent)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item}
              className="rounded-2xl p-4 bg-[var(--bg-inner)] border border-[var(--border)] hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] transition flex items-start gap-3"
            >
              <div className="p-2 rounded-xl bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] shrink-0 mt-0.5">
                <Trophy className="w-4 h-4" />
              </div>
              <p className="text-xs md:text-sm text-[var(--text)] font-medium leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 7. EDUCATION & CERTIFICATIONS SECTIONS */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Education */}
        <section
          id="education"
          className="bento-card rounded-[28px] md:rounded-[32px] bg-[var(--bg-section)] p-6 md:p-8 space-y-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="key-stack-title text-[11px] font-mono font-bold tracking-[0.18em] uppercase block">
                EDUCATION
              </span>
              <h2 className="font-display font-bold text-xl text-[var(--text)] mt-1">
                Academic Background
              </h2>
            </div>
            <GraduationCap className="w-5 h-5 text-[var(--accent)]" />
          </div>

          <div className="space-y-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl p-4 bg-[var(--bg)] border border-[var(--border)] space-y-1.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-sm text-[var(--text)]">
                    {edu.institution}
                  </h3>
                  <span className="text-[11px] font-mono text-[var(--text-secondary)]">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {edu.degree}
                </p>
                <span className="inline-block text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)]">
                  {edu.score}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section
          id="certifications"
          className="bento-card rounded-[28px] md:rounded-[32px] bg-[var(--bg-section)] p-6 md:p-8 space-y-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="key-stack-title text-[11px] font-mono font-bold tracking-[0.18em] uppercase block">
                CERTIFICATIONS
              </span>
              <h2 className="font-display font-bold text-xl text-[var(--text)] mt-1">
                Verified Credentials
              </h2>
            </div>
            <Award className="w-5 h-5 text-[var(--accent-secondary)]" />
          </div>

          <div className="space-y-3.5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl p-4 bg-[var(--bg)] border border-[var(--border)] hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] transition flex items-start gap-3"
              >
                <div className="p-2 rounded-xl bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-[var(--text)]">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] font-mono text-[var(--text-secondary)] mt-0.5">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </motion.div>

      {/* 8. CONTACT SECTION / FOOTER CONVERSATION STARTER CARD */}
      <motion.section
        id="contact"
        variants={itemVariants}
        className="rounded-[40px] md:rounded-[48px] bg-[var(--bg-section)] p-6 md:p-14 border border-[var(--border)] shadow-[var(--card-shadow)] relative overflow-hidden flex flex-col items-center justify-center text-center space-y-6 transition duration-300"
      >
        <div className="w-14 h-14 rounded-full bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] flex items-center justify-center mb-1">
          <Mail className="w-7 h-7" />
        </div>

        <div className="space-y-2 max-w-lg">
          <h2 className="font-sans font-extrabold text-2xl md:text-4xl text-[var(--text)] tracking-tight">
            Let&apos;s build something impactful
          </h2>
          <p className="text-xs md:text-sm text-[var(--text-secondary)]">
            Reach out to {PROFILE.name} in {PROFILE.location} for AI &amp; ML engineering roles, software development, or startup collaborations.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 relative z-10">
          <button
            onClick={() => onNavigate("contact")}
            className="px-5 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-semibold uppercase hover:opacity-90 active:scale-98 transition duration-200 cursor-pointer flex items-center gap-1.5 shadow-xs"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Form</span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="px-5 py-3 rounded-full bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] font-semibold hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition duration-200 flex items-center gap-1.5"
          >
            <Mail className="w-4 h-4 text-[var(--accent)]" />
            <span>{PROFILE.email}</span>
          </a>

          <a
            href={PROFILE.phoneHref}
            className="px-5 py-3 rounded-full bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] font-semibold hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition duration-200 flex items-center gap-1.5"
          >
            <Phone className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span>{PROFILE.phone}</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 rounded-full bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] font-semibold hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] uppercase transition duration-200 flex items-center gap-1.5"
          >
            <Linkedin className="w-4 h-4 text-[var(--accent)]" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 rounded-full bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] font-semibold hover:bg-[var(--hover-bg)] hover:border-[var(--accent)] hover:text-[var(--accent)] uppercase transition duration-200 flex items-center gap-1.5"
          >
            <Github className="w-4 h-4 text-[var(--accent)]" />
            <span>GitHub</span>
          </a>
        </div>
      </motion.section>

    </motion.main>
  );
}
