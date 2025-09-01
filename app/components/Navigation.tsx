"use client";

import { useState } from "react";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: "browse", label: "Browse Tasks", icon: "🔍" },
    { id: "post", label: "Post Task", icon: "➕" },
    { id: "collaborate", label: "Collaborate", icon: "🤝" },
    { id: "profile", label: "Profile", icon: "👤" }
  ];

  return (
    <nav className="bg-surface border-t border-gray-200 px-4 py-2">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center px-3 py-2 rounded-md transition-colors ${
              activeTab === tab.id 
                ? 'text-primary bg-primary/10' 
                : 'text-muted hover:text-text'
            }`}
          >
            <span className="text-lg mb-1">{tab.icon}</span>
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
