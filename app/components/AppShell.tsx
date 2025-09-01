"use client";

import { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  variant?: "default";
}

export function AppShell({ children, variant = "default" }: AppShellProps) {
  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <div className="container-app py-4">
        <div className="animate-fade-in">
          {children}
        </div>
      </div>
    </div>
  );
}
