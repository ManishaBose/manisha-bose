"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the address is still visible and selectable
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy email address"
      className="group inline-flex h-11 max-w-full items-center gap-3 rounded-full border border-border px-4 text-sm transition-colors hover:border-accent/50 cursor-pointer sm:px-5"
    >
      <span className="min-w-0 truncate font-mono text-xs sm:text-sm">{email}</span>
      <span className="h-4 w-px shrink-0 bg-border" aria-hidden />
      <span className="inline-flex shrink-0 items-center gap-1.5 text-muted transition-colors group-hover:text-accent">
        {copied ? (
          <Check className="size-3.5" aria-hidden />
        ) : (
          <Copy className="size-3.5" aria-hidden />
        )}
        {copied ? "Copied" : "Copy"}
      </span>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
