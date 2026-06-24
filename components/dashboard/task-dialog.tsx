"use client";

import React from "react";
import { Plus } from "lucide-react";
import { formatDateLabel } from "@/components/dashboard/format-data-label";
import { TaskField } from "@/components/dashboard/task-field";
import {
  columns,
  type NewTaskDefaults,
  type Project,
  type Task,
  type TaskStatus,
} from "@/components/dashboard/task-data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AddTaskDialogProps {
  defaults: NewTaskDefaults;
  onAddTask: (task: Omit<Task, "id">) => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  projects: Project[];
}

export function AddTaskDialog({ defaults, onAddTask, onOpenChange, open, projects }: AddTaskDialogProps) {
  const [title, setTitle] = React.useState("");
  const [project, setProject] = React.useState(defaults.project);
  const [status, setStatus] = React.useState<TaskStatus>(defaults.status);
  const [priority, setPriority] = React.useState<Task["priority"]>("Medium");
  const [dueDate, setDueDate] = React.useState("");
  const [owner, setOwner] = React.useState("SC");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedOwner = owner.trim().toUpperCase();

    if (!trimmedTitle || !project || !dueDate || !trimmedOwner) {
      return;
    }

    onAddTask({
      title: trimmedTitle,
      project,
      status,
      priority,
      dueDate: formatDateLabel(dueDate),
      owner: trimmedOwner.slice(0, 2),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add task</DialogTitle>
          <DialogDescription>Create a task and place it directly into the current board.</DialogDescription>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground" htmlFor="task-title">
              Task name
            </label>
            <Input
              id="task-title"
              autoFocus
              placeholder="Write a clear task title"
              value={title}
              onChange={event => setTitle(event.target.value)}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TaskField label="Project">
              <Select value={project} onValueChange={setProject} required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map(item => (
                    <SelectItem key={item.id} value={item.name}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TaskField>

            <TaskField label="Status">
              <Select value={status} onValueChange={value => setStatus(value as TaskStatus)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {columns.map(column => (
                    <SelectItem key={column.status} value={column.status}>
                      {column.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TaskField>

            <TaskField label="Priority">
              <Select value={priority} onValueChange={value => setPriority(value as Task["priority"])}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(["High", "Medium", "Low"] as Task["priority"][]).map(item => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TaskField>

            <TaskField label="Due date">
              <Input
                type="date"
                value={dueDate}
                onChange={event => setDueDate(event.target.value)}
                required
              />
            </TaskField>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground" htmlFor="task-owner">
              Owner initials
            </label>
            <Input
              id="task-owner"
              maxLength={2}
              placeholder="SC"
              value={owner}
              onChange={event => setOwner(event.target.value)}
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <Plus className="h-4 w-4" />
              Add task
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
