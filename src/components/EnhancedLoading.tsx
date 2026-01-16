
import React from "react";
import { cn } from "@/lib/utils";

interface EnhancedLoadingProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  text?: string;
}

const EnhancedLoading: React.FC<EnhancedLoadingProps> = ({
  className,
  size = "md",
  text,
}) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-3",
    lg: "w-12 h-12 border-4",
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div
        className={cn(
          "rounded-full border-t-transparent border-primary animate-spin",
          sizeClasses[size],
          className
        )}
      />
      {text && <p className="mt-2 text-sm text-muted-foreground">{text}</p>}
    </div>
  );
};

export default EnhancedLoading;
