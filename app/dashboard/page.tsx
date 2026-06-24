"use client";

import React from "react";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Columns3,
  GripVertical,
  ListFilter,
  ListTodo,
  MoreHorizontal,
  Plus,
} from "lucide-react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import { Pointer } from "@/components/ui/pointer";

type TaskStatus = "Pending" | "In Progress" | "In Review" | "Completed";
type ViewMode = "kanban" | "list";

type Project = {
  id: string;
  name: string;
  status: string;
  progress: number;
  tasks: number;
};

type Task = {
  id: string;
  title: string;
  project: string;
  status: TaskStatus;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  owner: string;
};

const projects: Project[] = [
  { id: "1", name: "Platform Redesign", status: "In Progress", progress: 65, tasks: 12 },
  { id: "2", name: "Mobile App", status: "Planning", progress: 20, tasks: 8 },
  { id: "3", name: "API Integration", status: "In Review", progress: 85, tasks: 5 },
];

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Design system components",
    project: "Platform Redesign",
    status: "In Progress",
    priority: "High",
    dueDate: "Jun 28",
    owner: "SC",
  },
  {
    id: "2",
    title: "Database schema review",
    project: "API Integration",
    status: "In Review",
    priority: "High",
    dueDate: "Jun 26",
    owner: "AR",
  },
  {
    id: "3",
    title: "User testing sessions",
    project: "Platform Redesign",
    status: "Pending",
    priority: "Medium",
    dueDate: "Jul 02",
    owner: "JK",
  },
  {
    id: "4",
    title: "Performance optimization",
    project: "Mobile App",
    status: "Pending",
    priority: "Low",
    dueDate: "Jul 05",
    owner: "CS",
  },
  {
    id: "5",
    title: "OAuth callback hardening",
    project: "API Integration",
    status: "Completed",
    priority: "Medium",
    dueDate: "Jun 21",
    owner: "AR",
  },
  {
    id: "6",
    title: "Prototype offline task sync",
    project: "Mobile App",
    status: "In Progress",
    priority: "High",
    dueDate: "Jul 01",
    owner: "SC",
  },
];

const columns: { status: TaskStatus; label: string; tone: string }[] = [
  { status: "Pending", label: "Backlog", tone: "bg-foreground/8 text-foreground/65" },
  { status: "In Progress", label: "In progress", tone: "bg-blue-500/10 text-blue-700" },
  { status: "In Review", label: "Review", tone: "bg-violet-500/10 text-violet-700" },
  { status: "Completed", label: "Done", tone: "bg-emerald-500/10 text-emerald-700" },
];

const priorityStyles: Record<Task["priority"], string> = {
  High: "bg-red-500/10 text-red-700",
  Medium: "bg-amber-500/10 text-amber-700",
  Low: "bg-emerald-500/10 text-emerald-700",
};

export default function DashboardPage() {
  const [activeProject, setActiveProject] = React.useState<string | null>(null);
  const [viewMode, setViewMode] = React.useState<ViewMode>("kanban");
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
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

  const activeProjectName = projects.find(project => project.id === activeProject)?.name ?? "All projects";
  const completedCount = visibleTasks.filter(task => task.status === "Completed").length;
  const draggingTask = tasks.find(task => task.id === draggingTaskId) ?? null;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar projects={projects} activeProject={activeProject} setActiveProject={setActiveProject} />

      <main className="flex-1 overflow-auto">
        <Header onAddTask={() => undefined} />

        <div className="space-y-6  p-6 lg:p-8">
          <section className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 flex w-full justify-between items-bottom">
              <div className="">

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
              <div className="inline-grid h-10 grid-cols-2 rounded-lg  bg-card ">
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
              <Button className="h-8 mb-2">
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
    </div>
  );
}

interface ViewModeButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

function ViewModeButton({ active, icon, label, onClick }: ViewModeButtonProps) {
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

interface KanbanBoardProps {
  activeDropStatus: TaskStatus | null;
  draggingTaskId: string | null;
  onDragEnd: () => void;
  onDragStart: (taskId: string, position: { x: number; y: number }) => void;
  onDropTask: (taskId: string, status: TaskStatus) => void;
  onSetActiveDropStatus: (status: TaskStatus | null) => void;
  tasks: Task[];
}

function KanbanBoard({
  activeDropStatus,
  draggingTaskId,
  onDragEnd,
  onDragStart,
  onDropTask,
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
    <section className="grid gap-4 xl:grid-cols-4 overflow-auto ">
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
              <Button variant="ghost" size="icon-sm" className="h-8 w-8 text-foreground/45">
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

function TaskList({ tasks }: { tasks: Task[] }) {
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

interface TaskTileProps {
  dragging: boolean;
  onDragEnd: () => void;
  onDragStart: (taskId: string, position: { x: number; y: number }) => void;
  task: Task;
}

function TaskTile({ dragging, onDragEnd, onDragStart, task }: TaskTileProps) {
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

function DragPointer({ position }: { position: { x: number; y: number }; task: Task }) {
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

function StatusPill({ status }: { status: TaskStatus }) {
  const column = columns.find(item => item.status === status);

  return (
    <span className={`w-fit rounded-full px-2 py-1 text-xs font-medium ${column?.tone ?? "bg-secondary text-foreground/60"}`}>
      {column?.label ?? status}
    </span>
  );
}
