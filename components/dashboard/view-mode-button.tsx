
import React from "react";

interface ViewModeButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

export function ViewModeButton({ active, icon, label, onClick }: ViewModeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex rounded-0 min-w-24 items-center justify-center gap-2 px-3 pb-2 h-10 text-xs font-medium transition-colors ${
        active ? "border-black border-b-1 text-foreground" : "text-foreground/60 hover:text-foreground"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
