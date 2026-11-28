"use client";

import { useEffect, useState } from "react";
import { animate } from "framer-motion";

/**
 * Tracks whether an element is at least `ratio` visible in the viewport.
 * @param {{ current: Element | null }} ref
 * @param {number} ratio
 * @returns {boolean}
 */
export function useIsVisible(ref, ratio = 0.25) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting && entry.intersectionRatio >= ratio),
      { threshold: [0, ratio, Math.min(1, ratio + 0.25)] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, ratio]);

  return isVisible;
}

/**
 * Steps through demo phases while `active`, holding each phase for its
 * own duration, then loops. When inactive the phase stays where it is.
 * @param {boolean} active
 * @param {number[]} durations milliseconds to hold each phase
 * @returns {number}
 */
export function useLoopPhase(active, durations) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const timer = window.setTimeout(
      () => setPhase((current) => (current + 1) % durations.length),
      durations[phase],
    );
    return () => window.clearTimeout(timer);
  }, [active, durations, phase]);

  return phase;
}

/**
 * Animates a number toward `value` whenever `run` turns true.
 * @param {{ value: number, run: boolean, decimals?: number, pad?: number, instant?: boolean }} props
 */
export function CountUp({ value, run, decimals = 0, pad = 0, instant = false }) {
  const [display, setDisplay] = useState(instant ? value : 0);

  useEffect(() => {
    if (instant) {
      setDisplay(value);
      return undefined;
    }
    if (!run) {
      setDisplay(0);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setDisplay,
    });
    return () => controls.stop();
  }, [instant, run, value]);

  const text = display.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return pad ? text.padStart(pad, "0") : text;
}
