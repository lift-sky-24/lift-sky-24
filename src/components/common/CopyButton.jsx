"use client";

import { toast } from "@/lib/toast";

/** Copies `text` (or the current page URL when text === "url") and shows a toast. */
export default function CopyButton({ text, className, children, label = "Copied", ...rest }) {
  const copy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const value = text === "url" ? window.location.href : text;
    try {
      await navigator.clipboard.writeText(value);
      toast(label);
    } catch {
      toast(value);
    }
  };
  return (
    <button type="button" className={className} onClick={copy} {...rest}>
      {children}
    </button>
  );
}
