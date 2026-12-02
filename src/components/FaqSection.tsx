"use client";

import { ChevronDown } from "lucide-react";
import { SiteContent } from "@/lib/i18n";

interface FaqSectionProps {
  content: SiteContent["faq"];
}

export function FaqSection({ content }: FaqSectionProps) {
  return (
    <section
      id="faq"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-zinc-800/80 dark:bg-[#0C0D10] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              // {content.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-3xl">
              {content.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
              {content.description}
            </p>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-7">
            {content.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-slate-200 bg-[#FAFAFA] px-5 py-4 transition open:border-slate-300 open:bg-white dark:border-zinc-800 dark:bg-zinc-900/60 dark:open:border-zinc-700 dark:open:bg-zinc-900"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-950 dark:text-zinc-100 sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 dark:text-zinc-500" />
                </summary>
                <p className="mt-3 border-t border-slate-200/70 pt-3 text-xs leading-relaxed text-slate-600 dark:border-zinc-800 dark:text-zinc-400 sm:text-sm">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
