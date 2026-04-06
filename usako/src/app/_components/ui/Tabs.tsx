"use client";

import * as React from "react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs components must be used within <Tabs>.");
  }
  return context;
}

type TabsProps = {
  defaultValue: string;
  values: string[];
  children: React.ReactNode;
  className?: string;
  syncToHash?: boolean;
};

export function Tabs({
  defaultValue,
  values,
  children,
  className,
  syncToHash = true,
}: TabsProps) {
  const baseId = React.useId();
  const [value, setValueState] = React.useState(defaultValue);
  const shouldWriteHashRef = React.useRef(false);

  const setValue = React.useCallback((nextValue: string) => {
    setValueState(nextValue);
    shouldWriteHashRef.current = true;
  }, []);

  const parseHash = React.useCallback(() => {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return null;
    if (raw.startsWith("tab=")) return raw.slice("tab=".length);
    return raw;
  }, []);

  React.useEffect(() => {
    if (!syncToHash) return;

    const initial = parseHash();
    if (initial && values.includes(initial)) {
      setValueState(initial);
      shouldWriteHashRef.current = true;
    }
  }, [parseHash, syncToHash, values]);

  React.useEffect(() => {
    if (!syncToHash) return;

    const onHashChange = () => {
      const next = parseHash();
      if (!next || !values.includes(next)) return;
      setValueState(next);
      shouldWriteHashRef.current = true;
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [parseHash, syncToHash, values]);

  React.useEffect(() => {
    if (!syncToHash || !shouldWriteHashRef.current) return;

    const nextHash = `tab=${value}`;
    const currentHash = window.location.hash.replace(/^#/, "");
    if (currentHash === nextHash) return;

    window.history.replaceState(null, "", `#${nextHash}`);
  }, [syncToHash, value]);

  return (
    <TabsContext value={{ value, setValue, baseId }}>
      <div className={cn("space-y-12", className)}>{children}</div>
    </TabsContext>
  );
}

type TabsListProps = {
  children: React.ReactNode;
  className?: string;
};

export function TabsList({ children, className }: TabsListProps) {
  return (
    <div
      role="tablist"
      aria-orientation="horizontal"
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-black/30 p-1 shadow-sm shadow-black/25 backdrop-blur-sm",
        className,
      )}
      onKeyDown={(event) => {
        const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
        if (!keys.includes(event.key)) return;

        const root = event.currentTarget;
        const tabs = Array.from(
          root.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
        ).filter((tab) => !tab.disabled);

        const activeIndex = tabs.indexOf(
          document.activeElement as HTMLButtonElement,
        );

        if (tabs.length === 0 || activeIndex === -1) return;

        let nextIndex = activeIndex;
        if (event.key === "ArrowLeft") nextIndex = activeIndex - 1;
        if (event.key === "ArrowRight") nextIndex = activeIndex + 1;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex < 0) nextIndex = tabs.length - 1;
        if (nextIndex >= tabs.length) nextIndex = 0;

        event.preventDefault();
        tabs[nextIndex]?.focus();
        tabs[nextIndex]?.click();
      }}
    >
      {children}
    </div>
  );
}

type TabsTriggerProps = {
  value: string;
  children: React.ReactNode;
  className?: string;
};

export function TabsTrigger({ value, children, className }: TabsTriggerProps) {
  const context = useTabsContext();
  const selected = context.value === value;
  const triggerId = `${context.baseId}-tab-${value}`;
  const panelId = `${context.baseId}-panel-${value}`;

  return (
    <button
      id={triggerId}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={panelId}
      tabIndex={selected ? 0 : -1}
      className={cn(
        "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ce1ff66]",
        selected
          ? "border border-[#5ce1ff66] bg-[#5ce1ff14] text-white shadow-sm shadow-[#5ce1ff33]"
          : "border border-white/10 bg-white/0 text-slate-300/90 hover:border-[#5ce1ff55] hover:bg-[#5ce1ff0f] hover:text-white",
        className,
      )}
      onClick={() => {
        context.setValue(value);
        // Scroll to tabs on mobile
        const tabsList = document.getElementById(triggerId)?.closest('[role="tablist"]');
        if (tabsList) {
          const rect = tabsList.getBoundingClientRect();
          if (rect.top < 0 || rect.top > window.innerHeight * 0.5) {
            tabsList.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }}
    >
      {children}
    </button>
  );
}

type TabsPanelProps = {
  value: string;
  children: React.ReactNode;
  className?: string;
};

export function TabsPanel({ value, children, className }: TabsPanelProps) {
  const context = useTabsContext();
  const selected = context.value === value;
  const triggerId = `${context.baseId}-tab-${value}`;
  const panelId = `${context.baseId}-panel-${value}`;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={triggerId}
      hidden={!selected}
      className={cn(!selected && "hidden", className)}
    >
      {children}
    </div>
  );
}
