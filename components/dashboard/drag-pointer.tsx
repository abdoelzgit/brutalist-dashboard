import { GripVertical } from "lucide-react";
import type { Task } from "@/components/dashboard/task-data";

export function DragPointer({ position }: { position: { x: number; y: number }; task: Task }) {
  return (
    <div
      className="pointer-events-none fixed z-[60] inline-flex max-w-64 -translate-y-1/2 translate-x-3 items-center gap-2 rounded-full border border-primary/25 bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-xl shadow-primary/20"
      style={{ left: position.x, top: position.y }}
    >
      <GripVertical className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">Moving </span>
    </div>
  );
}
