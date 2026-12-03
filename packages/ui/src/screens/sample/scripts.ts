/**
 * Behaviors for scripted buttons in the generated sample screens.
 *
 * The sample screens are static markup produced by scripts/design_to_tsx.py, so they have no
 * React state. The generator attaches one of these handlers to a button when its label matches
 * BUTTON_SCRIPTS (see that file). Each handler works off the DOM at click time, so it needs no
 * props and survives regeneration. Keep this list in sync with BUTTON_SCRIPTS.
 */
import type { MouseEvent } from "react";
import { copyText } from "../../data/clipboard";

/** innerText of the findings list in the same card as the clicked button. */
function cardFindings(el: HTMLElement): string {
  const list = el.closest("section")?.querySelector("ul");
  return (list as HTMLElement | null)?.innerText.trim() ?? "";
}

/** Briefly swap a button's label to confirm an action, then restore it. */
function flash(btn: HTMLElement, label: string): void {
  const original = btn.textContent;
  btn.textContent = label;
  window.setTimeout(() => {
    btn.textContent = original;
  }, 1200);
}

/**
 * Demo model owner for the sample screens only. The live screen drafts to the real model owner;
 * here there is no owner directory, so the sample points at a fixed address so the Notify button
 * can draft a real test mail. NOTE: this is a plain email address baked into the shipped sample
 * (and the portfolio demo). It is not a secret, but it is visible to anyone who opens the demo.
 */
const SAMPLE_OWNER = "dharunkarthick.s@ilink-systems.com";

/** A small, self-dismissing confirmation. The sample screens are static, so this is plain DOM. */
function toast(message: string): void {
  const el = document.createElement("div");
  el.textContent = message;
  el.setAttribute("role", "status");
  el.style.cssText =
    "position:fixed;right:16px;bottom:16px;z-index:9999;max-width:320px;padding:10px 14px;" +
    "border-radius:8px;background:var(--ci-surface);color:var(--ci-text);" +
    "border:1px solid var(--ci-border);box-shadow:0 6px 20px rgba(0,0,0,0.18);font-size:13px;";
  document.body.appendChild(el);
  window.setTimeout(() => el.remove(), 3200);
}

/** Fire a local desktop notification if the browser allows it. Nothing leaves the machine. */
function notifyDesktop(title: string, body: string): void {
  try {
    if (!("Notification" in window)) return;
    if (Notification.permission === "granted") {
      new Notification(title, { body });
    } else if (Notification.permission !== "denied") {
      void Notification.requestPermission().then((p) => {
        if (p === "granted") new Notification(title, { body });
      });
    }
  } catch {
    // Notifications unavailable in this context; the in-app toast is the confirmation.
  }
}

export const dcScripts: Record<string, (e: MouseEvent<HTMLButtonElement>) => void> = {
  "copy-fixes": (e) => {
    const text = cardFindings(e.currentTarget);
    if (!text) return;
    copyText(text);
    flash(e.currentTarget, "Copied ✓");
  },
  "notify-owner": (e) => {
    const section = e.currentTarget.closest("section");
    const body = cardFindings(e.currentTarget);
    const model = (section?.querySelector("h2")?.textContent?.split("·")[0] ?? "").trim() || "model";
    const subject = `Model fixes to review: ${model}`;
    // Opens a mail draft addressed to the demo owner. Nothing is sent automatically — the user
    // reviews and sends it, which is how a test mail reaches SAMPLE_OWNER.
    window.location.href =
      `mailto:${SAMPLE_OWNER}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast(`Draft to ${SAMPLE_OWNER} opened — review and send to test.`);
    notifyDesktop("Capacity Insights", `Email draft for ${model} is ready to send to the owner.`);
  },
};
