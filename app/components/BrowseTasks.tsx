"use client";

import { useState } from "react";
import { TaskCard } from "./TaskCard";

const mockTasks = [
  {
    taskId: "1",
    title: "Help Moving Apartment",
    description: "Need 2 people to help move furniture from 2nd floor apartment. Should take about 3 hours.",
    location: "Downtown SF",
    paymentAmount: 50,
    status: "open" as const,
    skillsRequired: ["Physical Labor", "Reliable"],
    createdAt: "2 hours ago"
  },
  {
    taskId: "2", 
    title: "Event Photography",
    description: "Looking for photographer for small birthday party. 2-3 hours, editing included.",
    location: "Mission District",
    paymentAmount: 150,
    status: "open" as const,
    skillsRequired: ["Photography", "Editing"],
    createdAt: "4 hours ago"
  },
  {
    taskId: "3",
    title: "Website Copy Review",
    description: "Need copywriter to review and improve landing page copy. Remote work OK.",
    location: "Remote",
    paymentAmount: 75,
    status: "assigned" as const,
    skillsRequired: ["Copywriting", "Marketing"],
    createdAt: "1 day ago"
  }
];

export function BrowseTasks() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showBidModal, setShowBidModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  const categories = ["all", "physical", "creative", "tech", "events"];

  const handleBid = (taskId: string) => {
    setSelectedTask(taskId);
    setShowBidModal(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="typography-display mb-2">Available Tasks</h1>
        <p className="text-muted typography-body">Find local tasks and start earning</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-surface text-muted border border-gray-200'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {mockTasks.map((task) => (
          <TaskCard
            key={task.taskId}
            task={task}
            onBid={() => handleBid(task.taskId)}
          />
        ))}
      </div>

      {showBidModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Place Your Bid</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bid Amount ($)</label>
                <input 
                  type="number" 
                  className="input-field w-full"
                  placeholder="Enter your bid"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  className="input-field w-full h-20 resize-none"
                  placeholder="Why should you be chosen for this task?"
                />
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowBidModal(false)}
                  className="flex-1 py-2 border border-gray-200 rounded-md text-muted"
                >
                  Cancel
                </button>
                <button className="flex-1 btn-accent">
                  Submit Bid
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
