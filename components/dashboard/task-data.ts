export type TaskStatus = "Pending" | "In Progress" | "In Review" | "Completed";
export type ViewMode = "kanban" | "list";

export type Project = {
  id: string;
  name: string;
  status: string;
  progress: number;
  tasks: number;
};

export type Task = {
  id: string;
  title: string;
  project: string;
  status: TaskStatus;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  owner: string;
};

export type NewTaskDefaults = {
  project: string;
  status: TaskStatus;
};

export const projects: Project[] = [
  { id: "1", name: "Platform Redesign", status: "In Progress", progress: 65, tasks: 12 },
  { id: "2", name: "Mobile App", status: "Planning", progress: 20, tasks: 8 },
  { id: "3", name: "API Integration", status: "In Review", progress: 85, tasks: 5 },
];

export const initialTasks: Task[] = [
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

export const columns: { status: TaskStatus; label: string; tone: string }[] = [
  { status: "Pending", label: "Backlog", tone: "bg-foreground/8 text-foreground/65" },
  { status: "In Progress", label: "In progress", tone: "bg-blue-500/10 text-blue-700" },
  { status: "In Review", label: "Review", tone: "bg-violet-500/10 text-violet-700" },
  { status: "Completed", label: "Done", tone: "bg-emerald-500/10 text-emerald-700" },
];

export const priorityStyles: Record<Task["priority"], string> = {
  High: "bg-red-500/10 text-red-700",
  Medium: "bg-amber-500/10 text-amber-700",
  Low: "bg-emerald-500/10 text-emerald-700",
};
