"use client";

import { ExternalLink } from "lucide-react";
import { SiteContent } from "@/lib/i18n";

interface FooterProps {
  content: SiteContent["footer"];
  onOpenLegal: (type: "privacy" | "terms") => void;
}

export function Footer({ content, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-white py-12 text-slate-600 dark:bg-[#09090B] dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-200/80 pb-8 dark:border-zinc-800/80 md:flex-row md:items-start">
          {/* Left: Brand & Required Business Verification Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-950 font-mono text-xs font-bold text-emerald-400 dark:bg-zinc-900 dark:border dark:border-zinc-700">
                &amp;
              </span>
              <span className="font-mono text-sm font-bold tracking-tight text-slate-950 dark:text-zinc-100">
                CODE &amp; MOOD
              </span>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
              {content.tagline}
            </p>

            {/* Required Business Metadata for Program Evaluators */}
            <div className="space-y-1 pt-1 text-xs leading-relaxed">
              <p>
                <strong className="text-slate-800 dark:text-zinc-200">
                  {content.companyLabel}:
                </strong>{" "}
                {content.companyValue} <span className="mx-1.5 text-slate-300 dark:text-zinc-700">|</span>{" "}
                <strong className="text-slate-800 dark:text-zinc-200">
                  {content.ceoLabel}:
                </strong>{" "}
                {content.ceoValue}
              </p>
              <p>
                <strong className="text-slate-800 dark:text-zinc-200">
                  {content.bizNoLabel}:
                </strong>{" "}
                {content.bizNoValue}{" "}
                <span className="mx-1.5 text-slate-300 dark:text-zinc-700">|</span>{" "}
                <strong className="text-slate-800 dark:text-zinc-200">
                  {content.addressLabel}:
                </strong>{" "}
                {content.addressValue}
              </p>
              <p>
                <strong className="text-slate-800 dark:text-zinc-200">
                  {content.emailLabel}:
                </strong>{" "}
                <a
                  href={`mailto:${content.emailValue}`}
                  className="hover:text-slate-950 hover:underline dark:hover:text-zinc-100"
                >
                  {content.emailValue}
                </a>{" "}
                <span className="mx-1.5 text-slate-300 dark:text-zinc-700">|</span>{" "}
                <strong className="text-slate-800 dark:text-zinc-200">
                  {content.telLabel}:
                </strong>{" "}
                <a
                  href="tel:0502-6827-5011"
                  className="hover:text-slate-950 hover:underline dark:hover:text-zinc-100"
                >
                  {content.telValue}
                </a>
              </p>
            </div>
          </div>

          {/* Right: Legal Modals, GitHub & Subtle Legacy Link */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onOpenLegal("privacy")}
                className="text-slate-800 underline-offset-4 hover:underline dark:text-zinc-200"
              >
                {content.privacyLink}
              </button>
              <span className="text-slate-300 dark:text-zinc-700">|</span>
              <button
                type="button"
                onClick={() => onOpenLegal("terms")}
                className="text-slate-800 underline-offset-4 hover:underline dark:text-zinc-200"
              >
                {content.termsLink}
              </button>
              <span className="text-slate-300 dark:text-zinc-700">|</span>
              <a
                href={content.enterpriseHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-500 underline-offset-4 hover:text-slate-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <span>{content.enterpriseLink}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <a
              href="https://github.com/ahn-works"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <span>{content.githubLink}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="pt-6 font-mono text-[11px] text-slate-400 dark:text-zinc-500">
          {content.copyright}
        </div>
      </div>
    </footer>
  );
}
