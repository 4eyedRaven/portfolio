"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";

/**
 * SmartThemeInit — runs once on mount.
 * Priority:
 *   1. If the user has manually set a theme preference (stored in next-themes), respect it.
 *   2. If the OS has an explicit prefers-color-scheme, use it (handled by next-themes enableSystem).
 *   3. If media query returns no clear preference (rare), fall back to time-of-day:
 *      06:00–20:00 local time → light, otherwise → dark.
 */
export function SmartThemeInit() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    // If the user has already made a manual choice, don't override it.
    const stored = localStorage.getItem("theme");
    if (stored && stored !== "system") return;

    // Check if the OS has a definitive preference.
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

    if (prefersDark.matches || prefersLight.matches) {
      // OS has a preference — let next-themes handle it via enableSystem.
      setTheme("system");
      return;
    }

    // No OS preference detected — fall back to time of day.
    const hour = new Date().getHours();
    const timeBasedTheme = hour >= 6 && hour < 20 ? "light" : "dark";
    setTheme(timeBasedTheme);
  }, []);

  return null;
}
