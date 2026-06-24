"use client";

import React, { useState } from "react";
import { ChevronDown, LayoutDashboard, Inbox, Settings, LogOut, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  projects: Array<{ id: string; name: string; status: string }>;
  activeProject: string | null;
  setActiveProject: (id: string | null) => void;
}

export function Sidebar({ projects, activeProject, setActiveProject }: SidebarProps) {
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(true);

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col h-screen">
      {/* Logo Section */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl text-foreground ">Mentiona</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-auto">
        <NavItem icon={<LayoutDashboard className="w-5 h-5" />} label="Dashboard" href="#" />
        <NavItem icon={<Inbox className="w-5 h-5" />} label="Inbox" href="#" badge="3" />

        {/* Projects Section */}
        <div className="pt-4">
          <button
            onClick={() => setIsProjectsExpanded(!isProjectsExpanded)}
            className="w-full flex items-center justify-between px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary rounded-lg transition-colors duration-200"
          >
            <span className="font-medium">Projects</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isProjectsExpanded ? "rotate-180" : ""}`} />
          </button>

          {isProjectsExpanded && (
            <div className="mt-2 space-y-1">
              {projects.map(project => (
                <button
                  key={project.id}
                  onClick={() => setActiveProject(project.id)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
                    activeProject === project.id
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-foreground/70 hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate">{project.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      activeProject === project.id ? "bg-primary-foreground/20" : "bg-secondary"
                    }`}>
                      {project.status.split(" ")[0]}
                    </span>
                  </div>
                </button>
              ))}
              <Button 
                variant="outline" 
                className="w-full justify-start text-sm h-9 mt-2 border-dashed"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4 space-y-2">
        <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" href="#" />
        <NavItem icon={<LogOut className="w-5 h-5" />} label="Sign out" href="#" />
      </div>
    </aside>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: string;
}

function NavItem({ icon, label, href, badge }: NavItemProps) {
  return (
    <a
      href={href}
      className="flex items-center justify-between px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary rounded-lg transition-colors duration-200 group"
    >
      <div className="flex items-center gap-3">
        {icon}
        <span>{label}</span>
      </div>
      {badge && (
        <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium rounded-full bg-destructive text-destructive-foreground">
          {badge}
        </span>
      )}
    </a>
  );
}
