"use client";

import React from "react";
import { MessageCircle, CheckCircle2, Edit3, UserPlus } from "lucide-react";

interface Activity {
  type: "comment" | "completed" | "update" | "assigned";
  user: string;
  action: string;
  target: string;
  timestamp: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  const iconMap: Record<string, React.ReactNode> = {
    comment: <MessageCircle className="w-5 h-5" />,
    completed: <CheckCircle2 className="w-5 h-5" />,
    update: <Edit3 className="w-5 h-5" />,
    assigned: <UserPlus className="w-5 h-5" />,
  };

  const colorMap: Record<string, string> = {
    comment: "bg-blue-50 text-blue-600",
    completed: "bg-green-50 text-green-600",
    update: "bg-amber-50 text-amber-600",
    assigned: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <div key={index} className="flex gap-4 p-4 rounded-lg border border-border bg-card hover:bg-secondary/50 transition-colors duration-200">
          {/* Icon */}
          <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[activity.type]}`}>
            {iconMap[activity.type]}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground">
              <span className="font-semibold">{activity.user}</span>
              {" "}
              <span className="text-foreground/70">{activity.action}</span>
              {" "}
              <span className="font-medium text-foreground">{activity.target}</span>
            </p>
            <p className="text-xs text-foreground/60 mt-1">{activity.timestamp}</p>
          </div>

          {/* Action */}
          <button className="flex-shrink-0 text-foreground/40 hover:text-foreground transition-colors duration-200">
            →
          </button>
        </div>
      ))}
    </div>
  );
}
