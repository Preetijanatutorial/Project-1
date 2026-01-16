
import React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EnhancedButtonProps extends ButtonProps {
  isLoading?: boolean;
  loadingText?: string;
  gradient?: boolean;
  shine?: boolean;
  animateOnHover?: boolean;
}

const EnhancedButton: React.FC<EnhancedButtonProps> = ({
  children,
  className,
  isLoading,
  loadingText,
  gradient = false,
  shine = false,
  animateOnHover = true,
  ...props
}) => {
  return (
    <Button
      className={cn(
        animateOnHover && "transform transition-all duration-300 hover:scale-105 active:scale-95",
        gradient && "bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-600",
        shine && "btn-shine relative overflow-hidden",
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center justify-center">
          <div className="w-5 h-5 border-t-2 border-r-2 border-white rounded-full animate-spin mr-2"></div>
          {loadingText || "Loading..."}
        </div>
      ) : (
        children
      )}
    </Button>
  );
};

export default EnhancedButton;
