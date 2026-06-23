"use client";

import { useEffect, useState } from "react";
import { Palette, Check } from "lucide-react";
import { THEMES } from "@/lib/themes";

const STORAGE_KEY = "studio-theme";

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      document.documentElement.setAttribute("data-theme", stored);
      setActive(stored);
    } else {
      setActive(document.documentElement.getAttribute("data-theme"));
    }
  }, []);

  function pick(id: string) {
    document.documentElement.setAttribute("data-theme", id);
    localStorage.setItem(STORAGE_KEY, id);
    setActive(id);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="surface mb-3 w-60 p-2 shadow-2xl animate-fade-up">
          <p className="label px-2 pt-1">Theme</p>
          <div className="flex flex-col gap-1">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => pick(t.id)}
                className="flex items-center gap-3 rounded-[var(--radius)] px-2 py-2 text-left text-sm hover:bg-surface2"
              >
                <span className="flex shrink-0 overflow-hidden rounded-full border border-line">
                  <span className="h-5 w-5" style={{ background: t.swatch.bg }} />
                  <span className="h-5 w-5" style={{ background: t.swatch.accent }} />
                </span>
                <span className="flex-1">{t.name}</span>
                {active === t.id && <Check size={15} className="text-accent" />}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        className="surface flex h-12 w-12 items-center justify-center shadow-xl hover:text-accent"
      >
        <Palette size={20} />
      </button>
    </div>
  );
}
