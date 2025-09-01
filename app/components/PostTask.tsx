"use client";

import { useState } from "react";
import { PrimaryButton } from "./PrimaryButton";

export function PostTask() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    paymentAmount: "",
    skillsRequired: [] as string[],
    urgency: "flexible"
  });

  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !formData.skillsRequired.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skillsRequired: [...prev.skillsRequired, newSkill.trim()]
      }));
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skillsRequired: prev.skillsRequired.filter(s => s !== skill)
    }));
  };

  const handleSubmit = () => {
    // Handle task submission
    console.log("Submitting task:", formData);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="typography-display mb-2">Post a Task</h1>
        <p className="text-muted typography-body">Get help with your immediate needs</p>
      </div>

      <div className="card space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Task Title</label>
          <input
            type="text"
            className="input-field w-full"
            placeholder="What do you need help with?"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            className="input-field w-full h-24 resize-none"
            placeholder="Describe the task in detail..."
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <input
              type="text"
              className="input-field w-full"
              placeholder="San Francisco, CA"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Payment ($)</label>
            <input
              type="number"
              className="input-field w-full"
              placeholder="50"
              value={formData.paymentAmount}
              onChange={(e) => setFormData(prev => ({ ...prev, paymentAmount: e.target.value }))}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Required Skills</label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              className="input-field flex-1"
              placeholder="Add a skill..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
            />
            <button 
              onClick={addSkill}
              className="btn-accent"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.skillsRequired.map((skill) => (
              <span key={skill} className="skill-badge flex items-center gap-2">
                {skill}
                <button 
                  onClick={() => removeSkill(skill)}
                  className="text-accent hover:text-accent/80"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Urgency</label>
          <select 
            className="input-field w-full"
            value={formData.urgency}
            onChange={(e) => setFormData(prev => ({ ...prev, urgency: e.target.value }))}
          >
            <option value="asap">ASAP (within hours)</option>
            <option value="today">Today</option>
            <option value="week">This week</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        <PrimaryButton 
          variant="publish"
          onClick={handleSubmit}
          className="w-full"
        >
          Post Task ($0.01 fee)
        </PrimaryButton>
      </div>
    </div>
  );
}
