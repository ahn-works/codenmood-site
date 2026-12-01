"use client";

import { useState, FormEvent } from "react";
import { Mail, Copy, Check, Send } from "lucide-react";
import { SiteContent } from "@/lib/i18n";

interface ContactSectionProps {
  content: SiteContent["contact"];
  onOpenPrivacy: () => void;
}

export function ContactSection({ content, onOpenPrivacy }: ContactSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [copied, setCopied] = useState(false);

  const topicLabel = content.topics[selectedTopic] ?? content.topics[0];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed) return;

    const subject = encodeURIComponent(
      `[CODE & MOOD] ${topicLabel} - ${name || org || "Inquiry"}`
    );
    const body = encodeURIComponent(
      [
        `Topic: ${topicLabel}`,
        `Name: ${name}`,
        `Organization: ${org}`,
        `Email: ${email}`,
        `Phone: ${phone || "-"}`,
        "",
        "Message:",
        message,
      ].join("\n")
    );

    window.location.href = `mailto:contact@codenmood.site?subject=${subject}&body=${body}`;
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText("contact@codenmood.site");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-b border-slate-200/80 bg-[#FAFAFA] py-20 dark:border-zinc-800/80 dark:bg-[#09090B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Channel Info */}
          <div className="min-w-0 lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              // {content.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50 sm:text-4xl">
              {content.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
              {content.description}
            </p>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-900 dark:text-zinc-100">
                <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{content.directTitle}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {content.directDesc}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href="mailto:contact@codenmood.site"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs font-bold text-slate-900 hover:border-slate-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                >
                  contact@codenmood.site
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{content.fields.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{content.fields.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: IR / Partnership Form */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-8"
            >
              <div>
                <span className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
                  {content.fields.topic}
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {content.topics.map((topic, idx) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        selectedTopic === idx
                          ? "bg-slate-950 text-white dark:bg-emerald-500 dark:text-slate-950"
                          : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ir-name"
                    className="block text-xs font-bold text-slate-700 dark:text-zinc-300"
                  >
                    {content.fields.name} *
                  </label>
                  <input
                    id="ir-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={content.fields.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ir-org"
                    className="block text-xs font-bold text-slate-700 dark:text-zinc-300"
                  >
                    {content.fields.org} *
                  </label>
                  <input
                    id="ir-org"
                    type="text"
                    required
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={content.fields.orgPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ir-email"
                    className="block text-xs font-bold text-slate-700 dark:text-zinc-300"
                  >
                    {content.fields.email} *
                  </label>
                  <input
                    id="ir-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={content.fields.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ir-phone"
                    className="block text-xs font-bold text-slate-700 dark:text-zinc-300"
                  >
                    {content.fields.phone}
                  </label>
                  <input
                    id="ir-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={content.fields.phonePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="ir-message"
                  className="block text-xs font-bold text-slate-700 dark:text-zinc-300"
                >
                  {content.fields.message} *
                </label>
                <textarea
                  id="ir-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={content.fields.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>

              <div className="mt-4 flex items-start gap-2.5">
                <input
                  id="ir-consent"
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600"
                />
                <label
                  htmlFor="ir-consent"
                  className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400"
                >
                  {content.fields.consentPrefix}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="font-bold text-slate-900 underline underline-offset-2 dark:text-zinc-100"
                  >
                    {content.fields.consentLink}
                  </button>
                  {content.fields.consentSuffix}
                </label>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-md text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">
                  {content.notice}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" />
                  <span>{content.fields.submit}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
