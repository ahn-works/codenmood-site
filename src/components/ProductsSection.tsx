"use client";

import { useState } from "react";
import { ExternalLink, Terminal, CheckCircle2, Smartphone, Code2 } from "lucide-react";
import { assetUrl } from "@/lib/assets";
import { SiteContent } from "@/lib/i18n";

interface ProductsSectionProps {
  content: SiteContent["products"];
}

export function ProductsSection({ content }: ProductsSectionProps) {
  const [oomuTab, setOomuTab] = useState<"feed" | "detail" | "discover">("feed");
  const [apiEndpointId, setApiEndpointId] = useState<"compatibility" | "insight">(
    "compatibility"
  );
  const [prScreen, setPrScreen] = useState<"dashboard" | "schedule" | "daynight">(
    "dashboard"
  );

  const oomuImageMap: Record<"feed" | "detail" | "discover", string> = {
    feed: assetUrl("/assets/oomu-feed.png"),
    detail: assetUrl("/assets/oomu-detail.png"),
    discover: assetUrl("/assets/oomu-discover.png"),
  };

  const prImageMap: Record<"dashboard" | "schedule" | "daynight", string> = {
    dashboard: assetUrl("/assets/pr-dashboard.jpg"),
    schedule: assetUrl("/assets/pr-schedule.jpg"),
    daynight: assetUrl("/assets/pr-daynight.jpg"),
  };

  const activeOomuTab =
    content.oomu.tabs.find((t) => t.id === oomuTab) ?? content.oomu.tabs[0];
  const activeEndpoint =
    content.mindAi.endpoints.find((e) => e.id === apiEndpointId) ??
    content.mindAi.endpoints[0];

  return (
    <section
      id="products"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-zinc-800/80 dark:bg-[#0C0D10] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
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

        <div className="mt-12 space-y-8">
          {/* PRODUCT 01: OOMU */}
          <article className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-slate-500 dark:text-zinc-400">
                  {content.oomu.index}
                </span>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  {content.oomu.status}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <img
                  src={assetUrl("/assets/oomu-logo.png")}
                  alt="OOMU Logo"
                  className="h-9 w-auto rounded-md border border-slate-200 bg-white px-2 py-1 dark:border-zinc-700"
                />
                <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                  {content.oomu.tagline}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-[1.7rem]">
                {content.oomu.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
                {content.oomu.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {content.oomu.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {content.oomu.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://ahn-works.github.io/datating_test/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  <span>{content.oomu.demoCta}</span>
                </a>
                <a
                  href="https://github.com/ahn-works/datating_test"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600"
                >
                  <Code2 className="h-4 w-4" />
                  <span>{content.oomu.repoCta}</span>
                </a>
              </div>
            </div>

            {/* Interactive Real OOMU Screenshot Switcher */}
            <div className="min-w-0 lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {content.oomu.tabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setOomuTab(tab.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                          oomuTab === tab.id
                            ? "bg-slate-950 text-white dark:bg-emerald-500 dark:text-slate-950"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                    Real Flutter UI
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900">
                  <img
                    src={oomuImageMap[oomuTab]}
                    alt={activeOomuTab.caption}
                    className="mx-auto max-h-[360px] w-full object-contain bg-white"
                  />
                </div>
                <p className="mt-2.5 font-mono text-xs text-slate-500 dark:text-zinc-400">
                  {activeOomuTab.caption}
                </p>
              </div>
            </div>
          </article>

          {/* PRODUCT 02: Saju & Mind AI Engine (Dark Hybrid Obsidian Card) */}
          <article className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-800 bg-[#0B0F17] p-5 text-white shadow-xl sm:p-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-zinc-400">
                  {content.mindAi.index}
                </span>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  {content.mindAi.status}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-[1.7rem]">
                {content.mindAi.name}
              </h3>

              <p className="mt-1 font-mono text-xs text-emerald-400">
                {content.mindAi.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {content.mindAi.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {content.mindAi.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {content.mindAi.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs font-medium text-emerald-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive JSON API Schema Inspector */}
            <div className="min-w-0 lg:col-span-6">
              <div className="rounded-2xl border border-white/10 bg-[#06090F] p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-zinc-300">
                    <Terminal className="h-4 w-4 text-emerald-400" />
                    <span>{content.mindAi.inspectorTitle}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {content.mindAi.endpoints.map((ep) => (
                      <button
                        key={ep.id}
                        type="button"
                        onClick={() => setApiEndpointId(ep.id)}
                        className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                          apiEndpointId === ep.id
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-white/5 text-zinc-300 hover:bg-white/10"
                        }`}
                      >
                        {ep.path}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                    {activeEndpoint.method}
                  </span>
                  <code className="break-all font-mono text-xs text-white">
                    https://api.codenmood.site{activeEndpoint.path}
                  </code>
                </div>
                <p className="mb-3 text-xs leading-relaxed text-zinc-400">
                  {activeEndpoint.summary}
                </p>

                <div className="space-y-3">
                  <div>
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Request Payload
                    </span>
                    <pre className="overflow-x-auto rounded-lg border border-white/10 bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
                      {activeEndpoint.request}
                    </pre>
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                      Inference Response
                    </span>
                    <pre className="overflow-x-auto rounded-lg border border-emerald-500/25 bg-emerald-950/20 p-3 font-mono text-[11px] leading-relaxed text-emerald-200">
                      {activeEndpoint.response}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PRODUCT 03: PhotoRoll Galaxy (Native Android Proof) */}
          <article className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-slate-500 dark:text-zinc-400">
                  {content.photoroll.index}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                  <Smartphone className="h-3 w-3" />
                  {content.photoroll.status}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-2xl">
                {content.photoroll.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {content.photoroll.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {content.photoroll.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <a
                  href="https://github.com/ahn-works/photoroll"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <span>{content.photoroll.repoCta}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-zinc-800 sm:col-span-7">
                  <img
                    src={assetUrl("/assets/pr-feature.jpg")}
                    alt="PhotoRoll Galaxy Feature Banner"
                    className="w-full object-cover"
                  />
                  <div className="flex flex-wrap gap-1.5 border-t border-white/10 p-2.5">
                    {content.photoroll.screens.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setPrScreen(s.id)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                          prScreen === s.id
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-white/10 text-zinc-300 hover:bg-white/20"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-zinc-800 sm:col-span-5">
                  <img
                    src={prImageMap[prScreen]}
                    alt={`PhotoRoll ${prScreen} screenshot`}
                    className="mx-auto max-h-[260px] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
