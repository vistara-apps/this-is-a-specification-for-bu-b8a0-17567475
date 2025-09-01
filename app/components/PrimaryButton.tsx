"use client";

interface PrimaryButtonProps {
  children: React.ReactNode;
  variant?: "publish" | "bid" | "connect";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function PrimaryButton({ 
  children, 
  variant = "connect", 
  onClick, 
  disabled = false,
  className = ""
}: PrimaryButtonProps) {
  const baseClasses = "px-6 py-3 rounded-md font-medium transition-all duration-250 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    publish: "bg-primary hover:bg-primary/90 text-white",
    bid: "bg-accent hover:bg-accent/90 text-white",
    connect: "bg-primary hover:bg-primary/90 text-white"
  };
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
