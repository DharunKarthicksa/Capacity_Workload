/**
 * Copy text to the clipboard without ever throwing.
 *
 * The async Clipboard API is blocked in some contexts (sandboxed iframes, insecure origins, a
 * preview with no clipboard permission), where writeText() rejects. We catch that and fall back to
 * a hidden textarea + execCommand so copy still works, and if both fail we swallow the error — the
 * caller has already shown its "Copied" confirmation and there is nothing useful to report.
 */
export function copyText(text: string): void {
  const clip = navigator.clipboard;
  if (clip?.writeText) {
    clip.writeText(text).catch(() => fallbackCopy(text));
    return;
  }
  fallbackCopy(text);
}

function fallbackCopy(text: string): void {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  } catch {
    // Clipboard is unavailable; the UI confirmation is the best we can do here.
  }
}
