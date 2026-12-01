"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { CONTENT, Lang } from "@/lib/i18n";

interface LegalModalProps {
  docType: "privacy" | "terms" | null;
  siteLang: Lang;
  onClose: () => void;
}

export function LegalModal({ docType, siteLang, onClose }: LegalModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [modalLang, setModalLang] = useState<Lang>(siteLang);

  useEffect(() => {
    setModalLang(siteLang);
  }, [siteLang, docType]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (docType) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [docType]);

  if (!docType) {
    return <dialog ref={dialogRef} className="hidden" aria-hidden="true" />;
  }

  const legalSet = CONTENT[modalLang].legal;
  const doc = docType === "privacy" ? legalSet.privacy : legalSet.terms;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="legal-modal-title"
      className="m-auto max-h-[86vh] w-[92vw] max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Modal Header */}
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-zinc-800">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {doc.subtitle}
          </span>
          <h2 id="legal-modal-title" className="mt-0.5 text-lg font-extrabold">
            {doc.title}
          </h2>
          <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
            {doc.effectiveDate}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick KR/EN Switch inside Legal Modal */}
          <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5 dark:border-zinc-700 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setModalLang("ko")}
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition ${
                modalLang === "ko"
                  ? "bg-slate-950 text-white dark:bg-emerald-500 dark:text-slate-950"
                  : "text-slate-600 dark:text-zinc-400"
              }`}
            >
              KR
            </button>
            <button
              type="button"
              onClick={() => setModalLang("en")}
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition ${
                modalLang === "en"
                  ? "bg-slate-950 text-white dark:bg-emerald-500 dark:text-slate-950"
                  : "text-slate-600 dark:text-zinc-400"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={legalSet.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Legal Body */}
      <div className="max-h-[64vh] space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
        {doc.articles.map((article) => (
          <div key={article.heading} className="space-y-1.5">
            <h3 className="font-bold text-slate-950 dark:text-zinc-50">
              {article.heading}
            </h3>
            {article.body.map((paragraph) => (
              <p key={paragraph} className="text-xs leading-relaxed sm:text-sm">
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </div>

      {/* Modal Footer */}
      <div className="flex justify-end border-t border-slate-200 px-6 py-3 dark:border-zinc-800">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-slate-950 px-5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-zinc-100 dark:text-slate-950"
        >
          {legalSet.close}
        </button>
      </div>
    </dialog>
  );
}
