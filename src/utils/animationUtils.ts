
export const pulseAnimation = (element: HTMLElement, duration = 1000) => {
  element.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.05)" },
      { transform: "scale(1)" },
    ],
    {
      duration,
      easing: "ease-in-out",
    }
  );
};

export const shakeAnimation = (element: HTMLElement, intensity = 5) => {
  element.animate(
    [
      { transform: "translateX(0)" },
      { transform: `translateX(${intensity}px)` },
      { transform: `translateX(-${intensity}px)` },
      { transform: "translateX(0)" },
    ],
    {
      duration: 300,
      easing: "ease-in-out",
    }
  );
};

export const fadeInAnimation = (element: HTMLElement, duration = 500) => {
  element.animate(
    [
      { opacity: 0 },
      { opacity: 1 },
    ],
    {
      duration,
      easing: "ease-in-out",
      fill: "forwards",
    }
  );
};

export const slideInAnimation = (
  element: HTMLElement, 
  direction: "up" | "down" | "left" | "right" = "up", 
  distance = 20,
  duration = 500
) => {
  const startTransforms = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
  };

  element.animate(
    [
      { opacity: 0, transform: startTransforms[direction] },
      { opacity: 1, transform: "translate(0)" },
    ],
    {
      duration,
      easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      fill: "forwards",
    }
  );
};
