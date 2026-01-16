
import React from "react";
import { cn } from "@/lib/utils";

interface EnhancedCardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}

export const EnhancedCard: React.FC<EnhancedCardProps> = ({
  className,
  children,
  hover = true,
}) => {
  return (
    <div
      className={cn(
        "enhanced-card",
        hover && "card-hover",
        className
      )}
    >
      {children}
    </div>
  );
};

interface EnhancedCardHeaderProps {
  className?: string;
  children: React.ReactNode;
}

export const EnhancedCardHeader: React.FC<EnhancedCardHeaderProps> = ({
  className,
  children,
}) => {
  return (
    <div className={cn("enhanced-card-header", className)}>{children}</div>
  );
};

interface EnhancedCardBodyProps {
  className?: string;
  children: React.ReactNode;
}

export const EnhancedCardBody: React.FC<EnhancedCardBodyProps> = ({
  className,
  children,
}) => {
  return (
    <div className={cn("enhanced-card-body", className)}>{children}</div>
  );
};

interface EnhancedCardFooterProps {
  className?: string;
  children: React.ReactNode;
}

export const EnhancedCardFooter: React.FC<EnhancedCardFooterProps> = ({
  className,
  children,
}) => {
  return (
    <div className={cn("enhanced-card-footer", className)}>{children}</div>
  );
};
