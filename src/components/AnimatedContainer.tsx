
import React, { useRef } from "react";
import { useAnimationOnScroll } from "@/hooks/useAnimation";
import { cn } from "@/lib/utils";

interface AnimatedContainerProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade" | "slide-up" | "slide-in-right" | "scale" | "bounce";
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
}

const AnimatedContainer: React.FC<AnimatedContainerProps> = ({
  children,
  className,
  animation = "fade",
  delay = 0,
  duration = 0.5,
  once = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useAnimationOnScroll(ref);

  const getAnimationClasses = () => {
    if (!isVisible) {
      switch (animation) {
        case "fade":
          return "opacity-0";
        case "slide-up":
          return "opacity-0 translate-y-10";
        case "slide-in-right":
          return "opacity-0 translate-x-10";
        case "scale":
          return "opacity-0 scale-95";
        case "bounce":
          return "opacity-0 -translate-y-4";
        default:
          return "opacity-0";
      }
    }
    return "";
  };

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all",
        getAnimationClasses(),
        isVisible && "opacity-100 translate-y-0 translate-x-0 scale-100",
        className
      )}
      style={{
        transitionDelay: `${delay}s`,
        transitionDuration: `${duration}s`,
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedContainer;
