"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="p-2 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-yellow-400 transition"
      title={isDark ? "Mode clair" : "Mode sombre"}
      aria-label="Basculer le thème"
    >
      {mounted ? (isDark ? "☀️" : "🌙") : "🌙"}
    </button>
  );
}
