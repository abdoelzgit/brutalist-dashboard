"use client";

import React from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { ProjectCard } from "@/components/dashboard/project-card";
import { TaskCard } from "@/components/dashboard/task-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

export default function DashboardPage() {
  const [activeProject, setActiveProject] = React.useState<string | null>(null);

  const projects = [
    { id: "1", name: "Platform Redesign", status: "In Progress", progress: 65, tasks: 12 },
    { id: "2", name: "Mobile App", status: "Planning", progress: 20, tasks: 8 },
    { id: "3", name: "API Integration", status: "In Review", progress: 85, tasks: 5 },
  ];

  const tasks = [
    { id: "1", title: "Design system components", project: "Platform Redesign", status: "In Progress", priority: "High" },
    { id: "2", title: "Database schema review", project: "API Integration", status: "In Review", priority: "High" },
    { id: "3", title: "User testing sessions", project: "Platform Redesign", status: "Pending", priority: "Medium" },
    { id: "4", title: "Performance optimization", project: "Mobile App", status: "Pending", priority: "Low" },
  ];

  const recentActivity = [
    { type: "comment", user: "Sarah Chen", action: "commented on", target: "Design review feedback", timestamp: "2 hours ago" },
    { type: "completed", user: "Alex Rivera", action: "completed", target: "API endpoint implementation", timestamp: "4 hours ago" },
    { type: "update", user: "Jordan Kim", action: "updated", target: "Sprint timeline", timestamp: "1 day ago" },
    { type: "assigned", user: "Casey Smith", action: "assigned to", target: "Sarah Chen", timestamp: "2 days ago" },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar projects={projects} activeProject={activeProject} setActiveProject={setActiveProject} />
      
      <main className="flex-1 overflow-auto">
        <Header />
        
        <div className="p-8 space-y-8">
          {/* Active Project Section */}
          {activeProject && (
            <section>
              <h2 className="text-2xl font-display text-foreground mb-6">
                {projects.find(p => p.id === activeProject)?.name}
              </h2>
              <div className="grid gap-4">
                {tasks.filter(t => t.project === projects.find(p => p.id === activeProject)?.name).map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </section>
          )}

          {/* Projects Overview */}
          <section>
            <h2 className="text-2xl font-display text-foreground mb-6">Active Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <ProjectCard 
                  key={project.id} 
                  project={project}
                  isActive={activeProject === project.id}
                  onClick={() => setActiveProject(project.id)}
                />
              ))}
            </div>
          </section>

          {/* Activity Feed */}
          <section>
            <h2 className="text-2xl font-display text-foreground mb-6">Recent Activity</h2>
            <ActivityFeed activities={recentActivity} />
          </section>
        </div>
      </main>
    </div>
  );
}
