"use client";

import React from "react";

type SpacerProps = {
  size?: "sm" | "md" | "lg" | "xl" | number;
  className?: string;
};

/**
 * Spacer: vertical space between sections
 * - size can be a preset ("sm" | "md" | "lg" | "xl") or a custom number (in pixels)
 */
export default function Spacer({ size = "md", className }: SpacerProps) {
  let height = "2rem"; // default = md

  if (typeof size === "number") {
    height = `${size}px`;
  } else {
    switch (size) {
      case "sm":
        height = "4px"; // 16px
        break;
      case "md":
        height = "2rem"; // 32px
        break;
      case "lg":
        height = "4rem"; // 64px
        break;
      case "xl":
        height = "6rem"; // 96px
        break;
    }
  }

  return <div style={{ height }} className={className} />;
}
