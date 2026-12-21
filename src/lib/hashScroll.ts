export function getHashTargetId(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, "")).trim();
  return id || null;
}

export function scrollToHash(hash: string, behavior?: ScrollBehavior) {
  const id = getHashTargetId(hash);
  if (!id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  target.scrollIntoView({
    behavior: behavior ?? (reduceMotion ? "auto" : "smooth"),
    block: "start",
  });
  return true;
}

export function scrollToHashWhenReady(hash: string) {
  if (scrollToHash(hash, "auto")) return;

  const started = Date.now();
  const observer = new MutationObserver(() => {
    if (scrollToHash(hash, "auto") || Date.now() - started > 3000) {
      observer.disconnect();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
  window.setTimeout(() => observer.disconnect(), 3000);
}
