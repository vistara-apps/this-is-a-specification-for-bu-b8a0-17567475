"use client";

import { useState } from "react";
import { ProfileBadge } from "./ProfileBadge";

export function Profile() {
  const [activeTab, setActiveTab] = useState("overview");

  const profileData = {
    name: "John Doe",
    bio: "Full-stack developer and designer passionate about building useful products",
    reputationScore: 4.7,
    completedTasks: 23,
    totalEarned: 1250,
    skills: ["React", "Node.js", "UI Design", "TypeScript"],
    endorsements: [
      { skill: "React", count: 5, fromUsers: ["Sarah", "Mike", "Alex", "+2"] },
      { skill: "UI Design", count: 3, fromUsers: ["Emma", "David", "Lisa"] },
      { skill: "Node.js", count: 4, fromUsers: ["Tom", "Sarah", "Chris", "+1"] }
    ]
  };

  const recentTasks = [
    { title: "Website Redesign", status: "completed", earned: 150, rating: 5 },
    { title: "Logo Design", status: "completed", earned: 75, rating: 4 },
    { title: "Database Setup", status: "in-progress", earned: 0, rating: 0 }
  ];

  return (
    <div className="space-y-6">
      <div className="card space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold">
            JD
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{profileData.name}</h2>
            <div className="flex items-center gap-3 text-sm text-muted">
              <span>⭐ {profileData.reputationScore}</span>
              <span>•</span>
              <span>{profileData.completedTasks} tasks completed</span>
            </div>
          </div>
          <button className="text-primary text-sm hover:underline">Edit</button>
        </div>
        
        <p className="text-text typography-body">{profileData.bio}</p>
        
        <div className="grid grid-cols-2 gap-4 p-4 bg-bg rounded-lg">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">${profileData.totalEarned}</p>
            <p className="text-sm text-muted">Total Earned</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{profileData.completedTasks}</p>
            <p className="text-sm text-muted">Tasks Done</p>
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-lg overflow-hidden">
        <div className="flex border-b border-gray-200">
          {["overview", "skills", "tasks"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 text-sm font-medium ${
                activeTab === tab 
                  ? 'text-primary border-b-2 border-primary bg-primary/5' 
                  : 'text-muted hover:text-text'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="p-4">
          {activeTab === "overview" && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-3">Top Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill) => (
                    <ProfileBadge key={skill} type="skill" label={skill} variant="skill" />
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Recent Activity</h4>
                <div className="space-y-2">
                  {recentTasks.slice(0, 3).map((task, index) => (
                    <div key={index} className="flex justify-between items-center py-2">
                      <div>
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-muted capitalize">{task.status}</p>
                      </div>
                      <div className="text-right">
                        {task.earned > 0 && <p className="font-medium">${task.earned}</p>}
                        {task.rating > 0 && <p className="text-sm text-muted">⭐ {task.rating}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Verified Skills</h4>
                <button className="text-primary text-sm hover:underline">+ Add Skill</button>
              </div>
              <div className="space-y-3">
                {profileData.endorsements.map((endorsement) => (
                  <div key={endorsement.skill} className="border border-gray-100 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                      <ProfileBadge type="skill" label={endorsement.skill} variant="skill" />
                      <span className="text-sm text-muted">{endorsement.count} endorsements</span>
                    </div>
                    <div className="text-sm text-muted">
                      Endorsed by: {endorsement.fromUsers.join(", ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "tasks" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Task History</h4>
                <select className="text-sm border border-gray-200 rounded px-2 py-1">
                  <option>All tasks</option>
                  <option>Completed</option>
                  <option>In Progress</option>
                </select>
              </div>
              <div className="space-y-3">
                {recentTasks.map((task, index) => (
                  <div key={index} className="border border-gray-100 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-medium">{task.title}</h5>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        task.status === 'completed' ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-muted">
                      <span>Completed 2 days ago</span>
                      <div className="flex items-center gap-3">
                        {task.earned > 0 && <span>${task.earned}</span>}
                        {task.rating > 0 && <span>⭐ {task.rating}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
