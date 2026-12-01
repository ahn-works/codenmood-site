"use client";

import { ArrowRight, Sparkles, Layers } from "lucide-react";
import { assetUrl } from "@/lib/assets";
import { SiteContent } from "@/lib/i18n";

interface HeroProps {
  content: SiteContent["hero"];
}

export function Hero({ content }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#FAFAFA] dark:border-zinc-800/80 dark:bg-[#09090B]"
    >
      {/* Subtle architectural dot background */}
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/12" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Product-Led Pitch */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              <span className="font-mono text-xs font-semibold tracking-tight text-slate-700 dark:text-zinc-300">
                {content.subtitle}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.18] tracking-tight text-slate-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.25rem]">
              {content.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-lg">
              {content.description}
            </p>

            {/* Primary Startup Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <span>{content.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
              >
                <span>{content.secondaryCta}</span>
              </a>
            </div>

            {/* Real Product Lineup Status Strip (No fabricated numbers) */}
            <div className="mt-12 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-8 dark:border-zinc-800/80 sm:grid-cols-3">
              {content.statusItems.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200/80 bg-white/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-950 dark:text-zinc-100">
                      {item.name}
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                    {item.stack}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Product-Led Dark Hybrid Showcase (Real App Screens) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-800 bg-[#0B0F17] p-5 text-white shadow-2xl">
              {/* Top Console Meta */}
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-emerald-400" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                    {content.stageBadge}
                  </span>
                </div>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  LIVE ASSETS
                </span>
              </div>

              {/* Dual Real App Screen Showcase */}
              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
                  <div className="border-b border-slate-100 bg-slate-50 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-slate-500">
                    OOMU · Feed
                  </div>
                  <img
                    src={assetUrl("/assets/oomu-feed.png")}
                    alt="OOMU Local Social Feed Screen"
                    className="aspect-[700/448] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
                  <div className="border-b border-slate-100 bg-slate-50 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-slate-500">
                    OOMU · Host Detail
                  </div>
                  <img
                    src={assetUrl("/assets/oomu-detail.png")}
                    alt="OOMU Host Detail Screen"
                    className="aspect-[700/448] w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Real AI Synergy Engine Snippet */}
              <div className="mt-4 rounded-xl border border-emerald-500/25 bg-slate-900/90 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{content.visualCaption}</span>
                  </div>
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                  {content.visualSubcaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
