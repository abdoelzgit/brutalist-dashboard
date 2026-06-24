"use client";

import React from "react";
import { CalendarDays, GripVertical, MoreHorizontal } from "lucide-react";
import { StatusPill } from "@/components/dashboard/status-pill";
import { priorityStyles, type Task } from "@/components/dashboard/task-data";
import { Button } from "@/components/ui/button";
import { Pointer } from "@/components/ui/pointer";

interface TaskTileProps {
  dragging: boolean;
  onDragEnd: () => void;
  onDragStart: (taskId: string, position: { x: number; y: number }) => void;
  task: Task;
}

export function TaskTile({ dragging, onDragEnd, onDragStart, task }: TaskTileProps) {
  const handleDragStart = (event: React.DragEvent<HTMLElement>) => {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/task-id", task.id);

    const dragImage = document.createElement("canvas");
    dragImage.width = 1;
    dragImage.height = 1;
    event.dataTransfer.setDragImage(dragImage, 0, 0);

    onDragStart(task.id, { x: event.clientX, y: event.clientY });
  };

  return (
    <article
      draggable
      onDragEnd={onDragEnd}
      onDragStart={handleDragStart}
      className={`group cursor-grab rounded-lg border border-border bg-card p-4 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-sm active:cursor-grabbing ${
        dragging ? "opacity-50 ring-2 ring-primary/30" : ""
      }`}
    >
      {!dragging && (
        <Pointer>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground shadow-lg shadow-primary/20">
            <GripVertical className="h-3.5 w-3.5" />
            Drag
          </div>
        </Pointer>
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold leading-5 text-foreground group-hover:text-primary">{task.title}</h3>
          <p className="mt-1 truncate text-xs text-foreground/55">{task.project}</p>
        </div>
        <Button variant="ghost" size="icon-sm" className="h-7 w-7 shrink-0 text-foreground/40">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Task options</span>
        </Button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2 py-1 text-xs text-foreground/60">
          <CalendarDays className="h-3.5 w-3.5" />
          {task.dueDate}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <StatusPill status={task.status} />
        <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-[0.7rem] font-semibold text-primary">
          {task.owner}
        </span>
      </div>
    </article>
  );
}
