
import React from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.3,
  className,
}) => {
  return (
    <div
      className={cn("animate-fade-in opacity-0", className)}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        animationFillMode: "forwards",
      }}
    >
      {children}
    </div>
  );
};

interface SlideInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: "left" | "right" | "up" | "down";
  className?: string;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  delay = 0,
  duration = 0.3,
  direction = "up",
  className,
}) => {
  const directionClasses = {
    left: "translate-x-[-20px]",
    right: "translate-x-[20px]",
    up: "translate-y-[20px]",
    down: "translate-y-[-20px]",
  };

  return (
    <div
      className={cn(
        "opacity-0 animate-fade-in transition-transform",
        directionClasses[direction],
        className
      )}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        animationFillMode: "forwards",
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

interface StaggeredChildrenProps {
  children: React.ReactNode[];
  baseDelay?: number;
  delayIncrement?: number;
  className?: string;
  childClassName?: string;
  animation?: "fade" | "slide";
  slideDirection?: "left" | "right" | "up" | "down";
}

export const StaggeredChildren: React.FC<StaggeredChildrenProps> = ({
  children,
  baseDelay = 0,
  delayIncrement = 0.1,
  className,
  childClassName,
  animation = "fade",
  slideDirection = "up",
}) => {
  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => {
        const delay = baseDelay + index * delayIncrement;

        if (animation === "fade") {
          return (
            <FadeIn delay={delay} className={childClassName}>
              {child}
            </FadeIn>
          );
        } else {
          return (
            <SlideIn delay={delay} direction={slideDirection} className={childClassName}>
              {child}
            </SlideIn>
          );
        }
      })}
    </div>
  );
};
