"use client";

import React, { useState } from "react";
import { Search, Bell, ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onAddTask: () => void;
}

export function Header({ onAddTask }: HeaderProps) {
  const [notifications] = useState([
    { id: 1, message: "Sarah commented on your design review", read: false },
    { id: 2, message: "Your PR has been approved", read: false },
    { id: 3, message: "New project invitation from Alex", read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="border-b border-border bg-card sticky top-0 z-40">
      <div className="px-8 py-4 flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <input
              type="text"
              placeholder="Search projects, tasks..."
              className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200"
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4 ml-8">
          <Button onClick={onAddTask} size="sm">
            <Plus className="h-4 w-4" />
            Add task
          </Button>

          {/* Notifications */}
          <div className="relative group">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
              )}
            </Button>
            
            {/* Notification Dropdown */}
            <div className="absolute right-0 mt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-card border border-border rounded-lg shadow-lg z-50">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-medium text-foreground">Notifications</h3>
                <span className="text-xs text-foreground/60">{unreadCount} new</span>
              </div>
              
              <div className="divide-y divide-border max-h-96 overflow-auto">
                {notifications.map(notif => (
                  <div key={notif.id} className={`px-4 py-3 hover:bg-secondary transition-colors ${!notif.read ? "bg-primary/5" : ""}`}>
                    <p className={`text-sm ${!notif.read ? "text-foreground font-medium" : "text-foreground/70"}`}>
                      {notif.message}
                    </p>
                    <p className="text-xs text-foreground/40 mt-1">Just now</p>
                  </div>
                ))}
              </div>
              
              <button className="w-full px-4 py-2 text-center text-sm text-foreground/70 hover:text-foreground hover:bg-secondary border-t border-border transition-colors">
                View all notifications
              </button>
            </div>
          </div>

          {/* User Profile */}
          <div className="relative group">
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground font-medium text-sm">
                SC
              </div>
              <span className="text-sm text-foreground">Sarah Chen</span>
              <ChevronDown className="w-4 h-4 text-foreground/40" />
            </Button>

            {/* User Menu Dropdown */}
            <div className="absolute right-0 mt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-card border border-border rounded-lg shadow-lg z-50">
              <div className="p-4 border-b border-border">
                <p className="text-sm font-medium text-foreground">Sarah Chen</p>
                <p className="text-xs text-foreground/60">sarah@optimus.dev</p>
              </div>
              
              <div className="p-2 space-y-1">
                <a href="#" className="block px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary rounded transition-colors">
                  Profile
                </a>
                <a href="#" className="block px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary rounded transition-colors">
                  Settings
                </a>
                <a href="#" className="block px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary rounded transition-colors">
                  Help
                </a>
                <div className="border-t border-border my-1" />
                <a href="#" className="block px-3 py-2 text-sm text-destructive hover:bg-secondary rounded transition-colors">
                  Sign out
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
