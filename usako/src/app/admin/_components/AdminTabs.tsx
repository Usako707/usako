"use client";

import { useState, type ReactNode } from "react";

type Tab = {
  id: string;
  label: string;
  count?: number;
};

export function AdminTabs({
  tabs,
  children,
}: {
  tabs: Tab[];
  children: Record<string, ReactNode>;
}) {
  const [active, setActive] = useState(tabs[0].id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 overflow-x-auto rounded-full border border-white/10 bg-black/30 p-1 backdrop-blur-sm">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              active === tab.id
                ? "border border-[#5ce1ff66] bg-[#5ce1ff14] text-white shadow-sm shadow-[#5ce1ff33]"
                : "border border-white/10 text-slate-300/90 hover:border-[#5ce1ff55] hover:text-white"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                active === tab.id
                  ? "bg-[#5ce1ff33] text-[#5ce1ff]"
                  : "bg-white/10 text-slate-400"
              }`}
            >
              {tab.count}
            </span>
            )}
          </button>
        ))}
      </div>
      {children[active]}
    </div>
  );
}
