
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PulsingCardProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
  gradient?: boolean;
  glow?: boolean;
  hover?: boolean;
}

const PulsingCard: React.FC<PulsingCardProps> = ({
  title,
  description,
  children,
  footer,
  className,
  headerClassName,
  contentClassName,
  footerClassName,
  gradient = false,
  glow = false,
  hover = true,
}) => {
  return (
    <Card 
      className={cn(
        "border overflow-hidden transition-all duration-300",
        gradient && "bg-gradient-to-br from-card via-background to-card",
        glow && "glow",
        hover && "hover:shadow-md hover:-translate-y-1",
        className
      )}
    >
      {(title || description) && (
        <CardHeader className={headerClassName}>
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      {children && (
        <CardContent className={contentClassName}>
          {children}
        </CardContent>
      )}
      {footer && (
        <CardFooter className={footerClassName}>
          {footer}
        </CardFooter>
      )}
    </Card>
  );
};

export default PulsingCard;
