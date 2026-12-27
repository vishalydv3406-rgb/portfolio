"use client";
import { Sun, Moon } from "lucide-react";
export function ThemeButton() {
  return (
    <button
      id="theme-switch"
      aria-label="Toggle theme"
      onClick={() => {
        const light = document.documentElement.classList.toggle("light");
        try {
          localStorage.setItem("theme", light ? "light" : "dark");
        } catch {}
      }}
    >
      <Moon />
      <Sun />
    </button>
  );
}
