"use client";
import { Moon, Sun, Contrast } from "lucide-react";
export function ThemeButton() {
  return (
    <button
      id="theme-switch"
      aria-label="Toggle theme"
      title="Cycle midnight, light and OLED"
      onClick={() => {
        const root = document.documentElement;
        const theme = root.classList.contains("light")
          ? "oled"
          : root.classList.contains("oled")
            ? "midnight"
            : "light";
        root.classList.remove("light", "oled", "midnight");
        root.classList.add(theme);
        try {
          localStorage.setItem("theme", theme);
        } catch {}
      }}
    >
      <Moon />
      <Contrast />
      <Sun />
    </button>
  );
}
