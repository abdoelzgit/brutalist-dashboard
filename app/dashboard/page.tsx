"use client";

import React from "react";
import { CheckCircle2, Columns3, ListFilter, ListTodo, Plus } from "lucide-react";
import { AddTaskDialog } from "@/components/dashboard/task-dialog";
import { DragPointer } from "@/components/dashboard/drag-pointer";
import { Header } from "@/components/dashboard/header";
import { KanbanBoard } from "@/components/dashboard/kanban";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TaskList } from "@/components/dashboard/tasklist";
import {
  initialTasks,
  projects,
  type NewTaskDefaults,
  type Task,
  type TaskStatus,
  type ViewMode,
} from "@/components/dashboard/task-data";
import { ViewModeButton } from "@/components/dashboard/view-mode-button";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [activeProject, setActiveProject] = React.useState<string | null>(null);
  const [viewMode, setViewMode] = React.useState<ViewMode>("kanban");
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [addTaskOpen, setAddTaskOpen] = React.useState(false);
  const [addTaskDialogKey, setAddTaskDialogKey] = React.useState(0);
  const [newTaskDefaults, setNewTaskDefaults] = React.useState<NewTaskDefaults>({
    project: projects[0]?.name ?? "",
    status: "Pending",
  });
  const [draggingTaskId, setDraggingTaskId] = React.useState<string | null>(null);
  const [activeDropStatus, setActiveDropStatus] = React.useState<TaskStatus | null>(null);
  const [dragPointerPosition, setDragPointerPosition] = React.useState<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const originalHtmlOverflow = html.style.overflow;
    const originalBodyOverflow = body.style.overflow;
    const originalHtmlHeight = html.style.height;
    const originalBodyHeight = body.style.height;

    html.style.overflow = "hidden";
    html.style.height = "100%";
    body.style.overflow = "hidden";
    body.style.height = "100%";

    return () => {
      html.style.overflow = originalHtmlOverflow;
      html.style.height = originalHtmlHeight;
      body.style.overflow = originalBodyOverflow;
      body.style.height = originalBodyHeight;
    };
  }, []);

  React.useEffect(() => {
    if (!draggingTaskId) {
      return;
    }

    const updateDragPointerPosition = (event: DragEvent) => {
      if (event.clientX === 0 && event.clientY === 0) {
        return;
      }

      setDragPointerPosition({ x: event.clientX, y: event.clientY });
    };

    const styleElement = document.createElement("style");
    styleElement.dataset.dragPointerStyle = "true";
    styleElement.textContent = `
      html[data-task-dragging="true"],
      html[data-task-dragging="true"] * {
        cursor: none !important;
      }
    `;

    document.documentElement.dataset.taskDragging = "true";
    document.head.appendChild(styleElement);
    window.addEventListener("drag", updateDragPointerPosition);
    window.addEventListener("dragover", updateDragPointerPosition);

    return () => {
      delete document.documentElement.dataset.taskDragging;
      styleElement.remove();
      window.removeEventListener("drag", updateDragPointerPosition);
      window.removeEventListener("dragover", updateDragPointerPosition);
    };
  }, [draggingTaskId]);

  const visibleTasks = React.useMemo(() => {
    const projectName = projects.find(project => project.id === activeProject)?.name;
    return projectName ? tasks.filter(task => task.project === projectName) : tasks;
  }, [activeProject, tasks]);

  const moveTaskToStatus = (taskId: string, status: TaskStatus) => {
    setTasks(currentTasks =>
      currentTasks.map(task => (task.id === taskId ? { ...task, status } : task))
    );
  };

  const openAddTaskDialog = (status: TaskStatus = "Pending") => {
    const projectName = projects.find(project => project.id === activeProject)?.name ?? projects[0]?.name ?? "";
    setNewTaskDefaults({ project: projectName, status });
    setAddTaskDialogKey(currentKey => currentKey + 1);
    setAddTaskOpen(true);
  };

  const addTask = (task: Omit<Task, "id">) => {
    setTasks(currentTasks => [
      {
        ...task,
        id: `${Date.now()}`,
      },
      ...currentTasks,
    ]);
  };

  const activeProjectName = projects.find(project => project.id === activeProject)?.name ?? "All projects";
  const completedCount = visibleTasks.filter(task => task.status === "Completed").length;
  const draggingTask = tasks.find(task => task.id === draggingTaskId) ?? null;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar projects={projects} activeProject={activeProject} setActiveProject={setActiveProject} />

      <main className="flex-1 overflow-auto">
        <Header onAddTask={() => openAddTaskDialog()} />

        <div className="space-y-6 p-6 lg:p-8">
          <section className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 flex w-full justify-between items-bottom">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">Task management</p>
                <h1 className="mt-2 font-display text-3xl font-semibold text-foreground">{activeProjectName}</h1>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-foreground/60">
                <span className="inline-flex items-center gap-1.5">
                  <ListTodo className="h-4 w-4" />
                  {visibleTasks.length} tasks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  {completedCount} completed
                </span>
              </div>
            </div>
          </section>

          <div className="border border-border overflow-hidden rounded-lg bg-card p-2">
            <div className="border-b border-border flex justify-between flex-wrap items-end gap-3 pt-2 mb-2">
              <div className="inline-grid h-10 grid-cols-2 rounded-lg bg-card">
                <ViewModeButton
                  active={viewMode === "kanban"}
                  icon={<Columns3 className="h-4 w-4" />}
                  label="Kanban"
                  onClick={() => setViewMode("kanban")}
                />
                <ViewModeButton
                  active={viewMode === "list"}
                  icon={<ListFilter className="h-4 w-4" />}
                  label="List"
                  onClick={() => setViewMode("list")}
                />
              </div>
              <Button className="h-8 mb-2" onClick={() => openAddTaskDialog()}>
                <Plus className="h-4 w-4" />
                New task
              </Button>
            </div>
            {viewMode === "kanban" ? (
              <KanbanBoard
                activeDropStatus={activeDropStatus}
                draggingTaskId={draggingTaskId}
                onDragEnd={() => {
                  setDraggingTaskId(null);
                  setActiveDropStatus(null);
                  setDragPointerPosition(null);
                }}
                onDragStart={(taskId, position) => {
                  setDraggingTaskId(taskId);
                  setDragPointerPosition(position);
                }}
                onDropTask={moveTaskToStatus}
                onOpenAddTask={openAddTaskDialog}
                onSetActiveDropStatus={setActiveDropStatus}
                tasks={visibleTasks}
              />
            ) : (
              <TaskList tasks={visibleTasks} />
            )}
          </div>
        </div>
      </main>

      {draggingTask && dragPointerPosition && (
        <DragPointer position={dragPointerPosition} task={draggingTask} />
      )}

      <AddTaskDialog
        defaults={newTaskDefaults}
        key={addTaskDialogKey}
        onAddTask={addTask}
        onOpenChange={setAddTaskOpen}
        open={addTaskOpen}
        projects={projects}
      />
    </div>
  );
}

