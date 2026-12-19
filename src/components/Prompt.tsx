import { useRef, useState } from "react";

import { CheckIcon } from "@/icons/Check";

import { notifyCopied } from "./CopyToast";

const PLACEHOLDER_RE = /(【[^】]+】)/g;

const renderWithPlaceholders = (content: string) =>
  content.split(PLACEHOLDER_RE).map((part, index) =>
    part.startsWith("【") && part.endsWith("】") ? (
      <span
        key={index}
        className="mx-0.5 inline rounded-md bg-ink/[0.08] px-1.5 py-0.5 font-medium text-ink dark:bg-ink-light/15 dark:text-ink-light"
      >
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    )
  );

const copyTextToClipboard = async (value: string) => {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
};

export const Prompt = ({
  title,
  text = "",
}: {
  title?: string;
  text?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const cleanText = text.trim();

  const handleCopy = async () => {
    try {
      await copyTextToClipboard(cleanText);
      setCopied(true);
      notifyCopied();
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  };

  return (
    <div className="my-5 rounded-2xl border border-outline-subtle bg-[#FAFAFC] px-5 py-4 transition-colors hover:border-outline dark:border-outline-subtle dark:bg-container/80 dark:hover:border-outline">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex min-w-0 items-center gap-1.5 text-[12.5px] font-medium leading-5 text-secondary">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5 shrink-0 text-ink/70 dark:text-ink-light/80"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span className="truncate">{title || "可直接复制发给 Kayak"}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "已复制提示词" : "复制提示词"}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-outline-subtle bg-background px-2.5 py-1 text-xs font-medium leading-4 text-primary/80 transition-colors hover:border-outline hover:text-primary dark:bg-container"
        >
          {copied ? (
            <>
              <CheckIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-700 dark:text-emerald-300">
                已复制
              </span>
            </>
          ) : (
            <>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5 text-secondary"
                aria-hidden="true"
              >
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <div className="mt-2.5 select-text whitespace-pre-wrap break-words text-[14.5px] font-normal leading-[1.9] text-primary/90">
        {renderWithPlaceholders(cleanText)}
      </div>
    </div>
  );
};
