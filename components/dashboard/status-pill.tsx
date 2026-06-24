import { columns, type TaskStatus } from "@/components/dashboard/task-data";

export function StatusPill({ status }: { status: TaskStatus }) {
  const column = columns.find(item => item.status === status);

  return (
    <span className={`w-fit rounded-full px-2 py-1 text-xs font-medium ${column?.tone ?? "bg-secondary text-foreground/60"}`}>
      {column?.label ?? status}
    </span>
  );
}
