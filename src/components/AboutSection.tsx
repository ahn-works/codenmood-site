"use client";

import { ExternalLink, ShieldCheck } from "lucide-react";
import { SiteContent } from "@/lib/i18n";

interface AboutSectionProps {
  content: SiteContent["about"];
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-zinc-800/80 dark:bg-[#0C0D10] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Company Philosophy + Founder Leadership Card */}
          <div className="min-w-0 lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              // {content.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-4xl">
              {content.sectionTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
              {content.description}
            </p>

            {/* Founder Card */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-950 dark:text-zinc-50">
                    {content.founderName}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {content.founderRole}
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-5 w-5" />
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {content.founderBio}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href="https://github.com/ahn-works"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-zinc-100 dark:text-slate-950 dark:hover:bg-zinc-200"
                >
                  <span>{content.githubCta}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Engineering Track Record Timeline */}
          <div className="min-w-0 lg:col-span-7">
            <h3 className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
              {content.trackRecordTitle}
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {content.milestones.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#FAFAFA] p-5 transition hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
                >
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {item.period}
                  </span>
                  <h4 className="mt-2 text-base font-bold text-slate-950 dark:text-zinc-50">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 font-mono text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    {item.org}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
