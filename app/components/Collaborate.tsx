"use client";

import { useState } from "react";
import { ProfileBadge } from "./ProfileBadge";

const mockCollaborators = [
  {
    id: "1",
    name: "Sarah Chen",
    skills: ["UI Design", "Figma", "Prototyping"],
    lookingFor: ["Frontend Dev", "React"],
    bio: "Product designer looking for developers to build side projects",
    reputationScore: 4.8,
    projects: 12
  },
  {
    id: "2", 
    name: "Mike Rodriguez",
    skills: ["Copywriting", "Marketing", "SEO"],
    lookingFor: ["Web Design", "Branding"],
    bio: "Marketing specialist seeking creative collaborators",
    reputationScore: 4.6,
    projects: 8
  },
  {
    id: "3",
    name: "Alex Kim",
    skills: ["React", "Node.js", "Database"],
    lookingFor: ["UI Design", "Product Strategy"],
    bio: "Full-stack developer interested in product collaboration",
    reputationScore: 4.9,
    projects: 15
  }
];

export function Collaborate() {
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [selectedCollaborator, setSelectedCollaborator] = useState<string | null>(null);

  const handleConnect = (collaboratorId: string) => {
    setSelectedCollaborator(collaboratorId);
    setShowMatchModal(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="typography-display mb-2">Find Collaborators</h1>
        <p className="text-muted typography-body">Connect with others for projects</p>
      </div>

      <div className="card space-y-4">
        <h3 className="font-semibold text-lg">Your Skills & Interests</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium mb-2">Skills you offer:</p>
            <div className="flex flex-wrap gap-2">
              <ProfileBadge type="skill" label="React" variant="skill" />
              <ProfileBadge type="skill" label="TypeScript" variant="skill" />
              <ProfileBadge type="skill" label="UI/UX" variant="skill" />
              <button className="text-primary text-sm hover:underline">+ Add skill</button>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Looking for:</p>
            <div className="flex flex-wrap gap-2">
              <ProfileBadge type="skill" label="Marketing" variant="user" />
              <ProfileBadge type="skill" label="Content Writing" variant="user" />
              <button className="text-primary text-sm hover:underline">+ Add need</button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Potential Matches</h3>
        {mockCollaborators.map((collaborator) => (
          <div key={collaborator.id} className="card space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-lg">{collaborator.name}</h4>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <span>⭐ {collaborator.reputationScore}</span>
                  <span>•</span>
                  <span>{collaborator.projects} projects</span>
                </div>
              </div>
              <button 
                onClick={() => handleConnect(collaborator.id)}
                className="btn-primary"
              >
                Connect
              </button>
            </div>
            
            <p className="text-text typography-body">{collaborator.bio}</p>
            
            <div className="space-y-2">
              <div>
                <p className="text-sm font-medium mb-1">Offers:</p>
                <div className="flex flex-wrap gap-2">
                  {collaborator.skills.map((skill) => (
                    <ProfileBadge key={skill} type="skill" label={skill} variant="skill" />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Looking for:</p>
                <div className="flex flex-wrap gap-2">
                  {collaborator.lookingFor.map((skill) => (
                    <ProfileBadge key={skill} type="skill" label={skill} variant="user" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showMatchModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Send Collaboration Request</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Project Idea</label>
                <textarea 
                  className="input-field w-full h-20 resize-none"
                  placeholder="Describe your project idea and how you'd like to collaborate..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Timeline</label>
                <select className="input-field w-full">
                  <option>This week</option>
                  <option>Next 2 weeks</option>
                  <option>This month</option>
                  <option>Flexible</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowMatchModal(false)}
                  className="flex-1 py-2 border border-gray-200 rounded-md text-muted"
                >
                  Cancel
                </button>
                <button className="flex-1 btn-primary">
                  Send Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
