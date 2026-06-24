import { CalendarDays, CheckCircle2, Circle } from "lucide-react";
import { StatusPill } from "@/components/dashboard/status-pill";
import type { Task } from "@/components/dashboard/task-data";

export function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="grid h-11 grid-cols-[minmax(0,1.4fr)_minmax(8rem,0.75fr)_7rem_7rem_6rem] items-center gap-4 border-b border-border bg-secondary/40 px-4 text-xs font-medium uppercase tracking-wide text-foreground/50">
        <span>Task</span>
        <span>Project</span>
        <span>Status</span>
        <span>Due</span>
        <span>Owner</span>
      </div>

      <div className="divide-y divide-border">
        {tasks.map(task => (
          <div
            key={task.id}
            className="grid min-h-16 grid-cols-[minmax(0,1.4fr)_minmax(8rem,0.75fr)_7rem_7rem_6rem] items-center gap-4 px-4 text-sm transition-colors hover:bg-secondary/40"
          >
            <div className="flex min-w-0 items-center gap-3">
              {task.status === "Completed" ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-foreground/35" />
              )}
              <span className="truncate font-medium text-foreground">{task.title}</span>
            </div>
            <span className="truncate text-foreground/60">{task.project}</span>
            <StatusPill status={task.status} />
            <span className="inline-flex items-center gap-1.5 text-foreground/60">
              <CalendarDays className="h-4 w-4" />
              {task.dueDate}
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-xs font-semibold text-foreground/70">
              {task.owner}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
