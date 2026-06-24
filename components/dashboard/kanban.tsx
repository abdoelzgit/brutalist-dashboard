"use client";

import React from "react";
import { Plus } from "lucide-react";
import { TaskTile } from "@/components/dashboard/task-tile";
import { columns, type Task, type TaskStatus } from "@/components/dashboard/task-data";
import { Button } from "@/components/ui/button";

interface KanbanBoardProps {
  activeDropStatus: TaskStatus | null;
  draggingTaskId: string | null;
  onDragEnd: () => void;
  onDragStart: (taskId: string, position: { x: number; y: number }) => void;
  onDropTask: (taskId: string, status: TaskStatus) => void;
  onOpenAddTask: (status: TaskStatus) => void;
  onSetActiveDropStatus: (status: TaskStatus | null) => void;
  tasks: Task[];
}

export function KanbanBoard({
  activeDropStatus,
  draggingTaskId,
  onDragEnd,
  onDragStart,
  onDropTask,
  onOpenAddTask,
  onSetActiveDropStatus,
  tasks,
}: KanbanBoardProps) {
  const handleDrop = (event: React.DragEvent<HTMLDivElement>, status: TaskStatus) => {
    event.preventDefault();
    const taskId = event.dataTransfer.getData("text/task-id");

    if (taskId) {
      onDropTask(taskId, status);
    }

    onDragEnd();
  };

  return (
    <section className="grid gap-4 overflow-auto xl:grid-cols-4">
      {columns.map(column => {
        const columnTasks = tasks.filter(task => task.status === column.status);
        const isActiveDropTarget = activeDropStatus === column.status;

        return (
          <div
            key={column.status}
            onDragEnter={() => onSetActiveDropStatus(column.status)}
            onDragOver={event => {
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
              onSetActiveDropStatus(column.status);
            }}
            onDrop={event => handleDrop(event, column.status)}
            className={`flex min-h-[30rem] flex-col rounded-lg border bg-secondary/30 transition-colors ${
              isActiveDropTarget ? "border-primary bg-primary/5" : "border-border"
            }`}
          >
            <div className="flex h-14 items-center justify-between border-b border-border px-4">
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2 py-1 text-xs font-medium ${column.tone}`}>{column.label}</span>
                <span className="text-xs font-medium text-foreground/45">{columnTasks.length}</span>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                className="h-8 w-8 text-foreground/45"
                onClick={() => onOpenAddTask(column.status)}
              >
                <Plus className="h-4 w-4" />
                <span className="sr-only">Add task to {column.label}</span>
              </Button>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-3">
              {columnTasks.map(task => (
                <TaskTile
                  key={task.id}
                  dragging={draggingTaskId === task.id}
                  onDragEnd={onDragEnd}
                  onDragStart={onDragStart}
                  task={task}
                />
              ))}

              {columnTasks.length === 0 && (
                <div className="grid min-h-32 place-items-center rounded-lg border border-dashed border-border bg-card/60 px-4 text-center text-sm text-foreground/45 transition-colors">
                  Drop task here
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
