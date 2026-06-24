"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Files,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  ListTodo,
  LogOut,
  MessageSquare,
  Plus,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Project = {
  id: string;
  name: string;
  status: string;
  progress?: number;
  tasks?: number;
};

interface SidebarProps {
  projects: Project[];
  activeProject: string | null;
  setActiveProject: (id: string | null) => void;
}

export function Sidebar({ projects, activeProject, setActiveProject }: SidebarProps) {
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(projects.map(project => [project.id, true]))
  );

  const toggleProject = (projectId: string) => {
    setExpandedProjects(current => ({
      ...current,
      [projectId]: !current[projectId],
    }));
  };

  return (
    <aside className="flex h-screen w-80 shrink-0 border-r border-border bg-card">
      <div className="flex w-16 flex-col items-center border-r border-border bg-card">
        <div className="grid h-auto py-4 w-full place-items-center border-b border-border">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary font-display text-lg font-semibold text-primary-foreground">
            M
            <span className="sr-only">Mention</span>
          </div>
        </div>

        <nav className="flex flex-1 flex-col items-center gap-2 p-3">
          <IconNavItem icon={<LayoutDashboard className="h-5 w-5" />} label="Dashboard" href="#" />
          <IconNavItem icon={<Inbox className="h-5 w-5" />} label="Inbox" href="#" badge="3" />
          <IconNavItem icon={<FolderKanban className="h-5 w-5" />} label="Projects" href="#" active />
        </nav>

        <div className="flex w-full flex-col items-center gap-2 border-t border-border p-3">
          <IconNavItem icon={<Settings className="h-5 w-5" />} label="Settings" href="#" />
          <IconNavItem icon={<LogOut className="h-5 w-5" />} label="Sign out" href="#" />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col bg-secondary/30">
        <div className="border-b border-border px-4 py-3">
          <div className="flex items-center justify-between gap-1">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">Workspace</p>
              <h2 className=" font-display text-lg font-semibold text-foreground">Project Tree</h2>
            </div>
            <Button variant="outline" size="icon" className="h-8 w-8 border-dashed bg-card">
              <Plus className="h-4 w-4" />
              <span className="sr-only">New Project</span>
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 px-2 py-2 text-xs font-medium uppercase tracking-wide text-foreground/50">
              <FolderKanban className="h-4 w-4" />
              Projects
            </div>

            {projects.map(project => {
              const isExpanded = expandedProjects[project.id] ?? true;
              const isActive = activeProject === project.id;
              const statusShort = project.status.split(" ")[0];

              return (
                <div key={project.id} className="rounded-lg">
                  <div
                    className={`group flex h-10 items-center gap-1 rounded-lg pr-2 transition-colors duration-200 ${
                      isActive ? "bg-primary text-primary-foreground" : "hover:bg-card"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      className={`grid h-10 w-8 shrink-0 place-items-center rounded-lg transition-colors ${
                        isActive ? "text-primary-foreground/80" : "text-foreground/50 hover:text-foreground"
                      }`}
                      aria-label={isExpanded ? `Collapse ${project.name}` : `Expand ${project.name}`}
                    >
                      {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project.id)}
                      className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_4.75rem] items-center gap-2 text-left"
                    >
                      <span className="truncate text-sm font-medium">{project.name}</span>
                      <span
                        className={`justify-self-end truncate rounded-full px-2 py-0.5 text-[0.68rem] font-medium ${
                          isActive ? "bg-primary-foreground/20" : "bg-card text-foreground/60"
                        }`}
                      >
                        {statusShort}
                      </span>
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="ml-4 space-y-0.5 border-l border-border/80 py-1 pl-3">
                      <TreeLeaf
                        icon={<ListTodo className="h-3.5 w-3.5" />}
                        label={`${project.tasks ?? 0} Tasks`}
                        active={isActive}
                      />
                      <TreeLeaf
                        icon={<MessageSquare className="h-3.5 w-3.5" />}
                        label="Mentions"
                        active={isActive}
                      />
                      <TreeLeaf
                        icon={<Files className="h-3.5 w-3.5" />}
                        label={`${project.progress ?? 0}% Progress`}
                        active={isActive}
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {projects.length === 0 && (
              <div className="rounded-lg border border-dashed border-border bg-card p-4 text-sm text-foreground/60">
                No projects yet.
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border p-3">
          <Button
            variant="outline"
            className="h-9 w-full justify-start border-dashed bg-card text-sm"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>
    </aside>
  );
}

interface TreeLeafProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
}

function TreeLeaf({ icon, label, active }: TreeLeafProps) {
  return (
    <button
      type="button"
      className={`relative grid h-8 w-full grid-cols-[0.75rem_1rem_minmax(0,1fr)] items-center gap-2 rounded-md pr-2 text-left text-xs transition-colors duration-200 before:h-px before:bg-border/80 before:content-[''] ${
        active
          ? "text-foreground hover:bg-card"
          : "text-foreground/55 hover:bg-card hover:text-foreground"
      }`}
    >
      <span className={active ? "text-foreground/70" : "text-foreground/40"}>{icon}</span>
      <span className="truncate">{label}</span>
    </button>
  );
}

interface IconNavItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: string;
  active?: boolean;
}

function IconNavItem({ icon, label, href, badge, active = false }: IconNavItemProps) {
  return (
    <a
      href={href}
      title={label}
      aria-label={label}
      className={`relative grid h-10 w-10 place-items-center rounded-lg transition-colors duration-200 ${
        active
          ? "bg-primary text-primary-foreground"
          : "text-foreground/60 hover:bg-secondary hover:text-foreground"
      }`}
    >
      {icon}
      {badge && (
        <span className="absolute right-1 top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[0.62rem] font-medium text-destructive-foreground">
          {badge}
        </span>
      )}
      <span className="sr-only">{label}</span>
    </a>
  );
}
