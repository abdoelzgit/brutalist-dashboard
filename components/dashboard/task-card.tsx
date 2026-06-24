"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Trash2 } from "lucide-react";

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    project: string;
    status: string;
    priority: string;
  };
}

export function TaskCard({ task }: TaskCardProps) {
  const [isCompleted, setIsCompleted] = useState(task.status === "Completed");

  const priorityColors: Record<string, { bg: string; text: string }> = {
    "High": { bg: "bg-red-50", text: "text-red-700" },
    "Medium": { bg: "bg-amber-50", text: "text-amber-700" },
    "Low": { bg: "bg-green-50", text: "text-green-700" },
  };

  const priorityColor = priorityColors[task.priority] || priorityColors["Low"];

  const statusColors: Record<string, string> = {
    "In Progress": "text-blue-600",
    "In Review": "text-purple-600",
    "Pending": "text-foreground/60",
    "Completed": "text-green-600",
  };

  return (
    <div className="group p-4 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/2.5 transition-all duration-300">
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => setIsCompleted(!isCompleted)}
          className="mt-0.5 flex-shrink-0 text-foreground/40 hover:text-foreground transition-colors duration-200"
        >
          {isCompleted ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-medium transition-all duration-200 ${
            isCompleted
              ? "text-foreground/50 line-through"
              : "text-foreground group-hover:text-primary"
          }`}>
            {task.title}
          </h3>
          <p className={`text-xs mt-1 ${statusColors[task.status] || "text-foreground/60"}`}>
            {task.status}
          </p>
        </div>

        {/* Priority & Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${priorityColor.bg} ${priorityColor.text}`}>
            {task.priority}
          </span>
          <button className="text-foreground/40 hover:text-destructive opacity-0 group-hover:opacity-100 transition-all duration-200">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
