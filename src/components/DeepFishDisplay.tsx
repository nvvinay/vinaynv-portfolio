import React from "react";
import { Fish } from "lucide-react";
import { PROFILE } from "../data";

export function DeepFishDisplay() {
  return (
    <div className="h-[360px] p-6 flex flex-col justify-center items-center text-center bg-[var(--bg-inner)] rounded-[32px] border border-[var(--border)] shadow-[var(--card-shadow)]">
      <div className="space-y-4 max-w-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          DPIIT Startup India • Co-Founded by Vinay N V
        </p>
        <h3 className="font-bold text-lg flex items-center justify-center gap-2 text-[var(--text)]">
          <div className="w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center bg-[var(--hover-bg)] text-[var(--accent)]">
            <Fish className="w-6 h-6" />
          </div>
          DeepFish AI
        </h3>
        <p className="text-[var(--text-secondary)] font-medium text-sm leading-5">
          Real-Time Fish Species Identification Using Deep Learning
        </p>
        <p className="text-[var(--text)] font-bold text-[12px] leading-5">
          DeepFish AI LLP • DPIIT Startup India &amp; MSME Registered • 93% Detection Performance
        </p>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-xs font-semibold uppercase tracking-wider rounded-full shadow-xs text-[var(--accent-fg)] bg-[var(--accent)] hover:opacity-90 transition"
        >
          Source Repository
        </a>
      </div>
    </div>
  );
}
