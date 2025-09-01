"use client";

interface ProfileBadgeProps {
  type: "skill" | "user";
  label: string;
  variant?: "skill" | "user";
  count?: number;
}

export function ProfileBadge({ type, label, variant, count }: ProfileBadgeProps) {
  const badgeClass = variant === "user" ? "user-badge" : "skill-badge";
  
  return (
    <span className={`${badgeClass} inline-flex items-center gap-1`}>
      {label}
      {count && (
        <span className="bg-white/20 rounded-full px-2 py-0.5 text-xs">
          {count}
        </span>
      )}
    </span>
  );
}
