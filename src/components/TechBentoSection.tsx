"use client";

import { Cpu, Smartphone, Database, Cloud, ArrowRight } from "lucide-react";
import { SiteContent } from "@/lib/i18n";

interface TechBentoSectionProps {
  content: SiteContent["tech"];
}

export function TechBentoSection({ content }: TechBentoSectionProps) {
  return (
    <section
      id="technology"
      className="border-b border-slate-200/80 bg-[#FAFAFA] py-20 dark:border-zinc-800/80 dark:bg-[#09090B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            // {content.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-4xl">
            {content.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-lg">
            {content.sectionDesc}
          </p>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Tile 1: LLM & NLP Pipeline (Obsidian Featured Card) */}
          <div className="min-w-0 rounded-2xl border border-slate-800 bg-[#0B0F17] p-6 text-white shadow-lg sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-emerald-400">
                {content.llm.kicker}
              </span>
              <Cpu className="h-5 w-5 text-emerald-400" />
            </div>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight">
              {content.llm.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {content.llm.description}
            </p>

            {/* Pipeline Flow */}
            <div className="mt-7 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              {content.llm.steps.map((step, index) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-200">
                    {step}
                  </span>
                  {index < content.llm.steps.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tile 2: Real-Time Cross-Platform Engine */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-slate-500 dark:text-zinc-400">
                {content.crossPlatform.kicker}
              </span>
              <Smartphone className="h-5 w-5 text-slate-700 dark:text-zinc-300" />
            </div>
            <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-2xl">
              {content.crossPlatform.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {content.crossPlatform.description}
            </p>

            <div className="mt-5 space-y-2.5">
              {content.crossPlatform.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <span className="font-mono text-xs font-bold text-slate-900 dark:text-zinc-100">
                    {item.name}
                  </span>
                  <span className="text-right text-xs text-slate-500 dark:text-zinc-400">
                    {item.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tile 3: Data & Workflow Automation */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-slate-500 dark:text-zinc-400">
                {content.automation.kicker}
              </span>
              <Database className="h-5 w-5 text-slate-700 dark:text-zinc-300" />
            </div>
            <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-2xl">
              {content.automation.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {content.automation.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {content.automation.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tile 4: Cloud & Production Infrastructure */}
          <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-500 dark:text-zinc-400">
                  {content.cloud.kicker}
                </span>
                <Cloud className="h-5 w-5 text-slate-700 dark:text-zinc-300" />
              </div>
              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-2xl">
                {content.cloud.title}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
                {content.cloud.description}
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {content.cloud.providers.map((provider) => (
                <div
                  key={provider}
                  className="flex items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-3 text-center font-mono text-xs font-semibold text-slate-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  {provider}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
