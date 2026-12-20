"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Hero3DScene = dynamic(() => import("./hero-3d-scene").then((module) => module.Hero3DScene), {
  ssr: false,
  loading: () => <div className="hero-3d-fallback" aria-hidden="true" />,
});

export function Hero3DLoader() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [ready, setReady] = useState(false);
  const enabled = process.env.NEXT_PUBLIC_ENABLE_3D_HERO !== "false";

  useEffect(() => {
    const mount = mountRef.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    if (!mount) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting && !document.hidden), { rootMargin: "100px" });
    const updateVisibility = () => {
      const bounds = mount.getBoundingClientRect();
      setActive(!document.hidden && bounds.bottom > -100 && bounds.top < window.innerHeight + 100);
    };
    observer.observe(mount);
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  // Start the scene only once the page has loaded and the browser is idle, so it never competes with first input.
  // Skipped on data-saver connections and low-end devices, which keep the static fallback.
  useEffect(() => {
    const device = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (device.connection?.saveData || (device.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2) return;
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;
    const start = () => setReady(true);
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") idleHandle = window.requestIdleCallback(start, { timeout: 3000 });
      else timeoutHandle = window.setTimeout(start, 1500);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleHandle);
      if (timeoutHandle !== undefined) window.clearTimeout(timeoutHandle);
    };
  }, []);

  return <div className="hero-3d-mount" ref={mountRef}>{enabled && ready && !reducedMotion ? <Hero3DScene active={active} /> : <div className="hero-3d-fallback" aria-hidden="true" />}</div>;
}
