"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    status: string;
    progress: number;
    tasks: number;
  };
  isActive: boolean;
  onClick: () => void;
}

export function ProjectCard({ project, isActive, onClick }: ProjectCardProps) {
  const statusColors: Record<string, { bg: string; text: string }> = {
    "In Progress": { bg: "bg-blue-50", text: "text-blue-700" },
    "Planning": { bg: "bg-purple-50", text: "text-purple-700" },
    "In Review": { bg: "bg-amber-50", text: "text-amber-700" },
    "Completed": { bg: "bg-green-50", text: "text-green-700" },
  };

  const colors = statusColors[project.status] || statusColors["Planning"];

  return (
    <button
      onClick={onClick}
      className={`group p-6 rounded-lg border transition-all duration-300 text-left ${
        isActive
          ? "border-primary bg-primary/5 shadow-lg"
          : "border-border bg-card hover:border-primary/50 hover:bg-primary/2.5 hover:shadow-md"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {project.name}
          </h3>
          <p className={`text-xs font-medium mt-2 px-2 py-1 rounded-full w-fit ${colors.bg} ${colors.text}`}>
            {project.status}
          </p>
        </div>
        <ArrowRight className={`w-5 h-5 text-foreground/40 group-hover:text-primary transition-all duration-300 transform ${isActive ? "translate-x-1" : "group-hover:translate-x-1"}`} />
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-foreground/60 font-medium">Progress</span>
          <span className="text-sm font-semibold text-foreground">{project.progress}%</span>
        </div>
        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-foreground transition-all duration-500"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {/* Tasks */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-xs text-foreground/60">{project.tasks} tasks</span>
        <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">
          View project →
        </span>
      </div>
    </button>
  );
}
