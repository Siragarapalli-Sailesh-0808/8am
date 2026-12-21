"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  getHashTargetId,
  scrollToHash,
  scrollToHashWhenReady,
} from "@/lib/hashScroll";

export default function HashScrollHandler() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) return;

    scrollToHashWhenReady(window.location.hash);
    const later = window.setTimeout(() => {
      scrollToHash(window.location.hash, "auto");
    }, 350);

    return () => window.clearTimeout(later);
  }, [pathname]);

  useEffect(() => {
    const restoreHashScroll = () => {
      if (window.location.hash) {
        scrollToHashWhenReady(window.location.hash);
      }
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const clicked = event.target;
      if (!(clicked instanceof Element)) return;

      const anchor = clicked.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref === "#") return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash || url.hash === "#") return;
      if (!scrollToHash(url.hash)) return;

      event.preventDefault();
      if (window.location.hash !== url.hash) {
        window.history.pushState(null, "", url.hash);
      }

      const targetId = getHashTargetId(url.hash);
      const target = targetId ? document.getElementById(targetId) : null;
      if (target instanceof HTMLElement && target.id === "main-content") {
        target.focus({ preventScroll: true });
      }
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", restoreHashScroll);
    window.addEventListener("popstate", restoreHashScroll);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", restoreHashScroll);
      window.removeEventListener("popstate", restoreHashScroll);
    };
  }, []);

  return null;
}
