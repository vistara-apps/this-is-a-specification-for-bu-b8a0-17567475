"use client";

interface Task {
  taskId: string;
  title: string;
  description: string;
  location: string;
  paymentAmount: number;
  status: "open" | "assigned" | "completed";
  skillsRequired: string[];
  createdAt: string;
}

interface TaskCardProps {
  task: Task;
  variant?: "active" | "completed";
  onBid?: () => void;
}

export function TaskCard({ task, variant = "active", onBid }: TaskCardProps) {
  const isCompleted = variant === "completed" || task.status === "completed";
  
  return (
    <div className={`task-card ${isCompleted ? 'opacity-75' : ''} animate-slide-up`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg text-text mb-1">{task.title}</h3>
          <p className="text-muted text-sm">{task.location}</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-primary text-lg">${task.paymentAmount}</p>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            task.status === 'open' ? 'bg-green-100 text-green-700' :
            task.status === 'assigned' ? 'bg-yellow-100 text-yellow-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {task.status}
          </span>
        </div>
      </div>
      
      <p className="text-text typography-body mb-4">{task.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {task.skillsRequired.map((skill, index) => (
          <span key={index} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
      
      <div className="flex justify-between items-center">
        <span className="text-muted text-sm">Posted {task.createdAt}</span>
        {!isCompleted && (
          <button 
            onClick={onBid}
            className="btn-accent"
          >
            Place Bid
          </button>
        )}
      </div>
    </div>
  );
}
