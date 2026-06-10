"use client";

import React from "react";

interface CyberBadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "purple" | "green" | "yellow";
  pulse?: boolean;
  className?: string;
}

export default function CyberBadge({
  children,
  variant = "blue",
  pulse = false,
  className = "",
}: CyberBadgeProps) {
  const getStyles = () => {
    switch (variant) {
      case "purple":
        return {
          bg: "bg-[rgba(189,0,255,0.08)]",
          border: "border-[rgba(189,0,255,0.3)]",
          text: "text-[rgba(235,160,255,0.95)]",
          dot: "bg-cyber-purple shadow-[0_0_8px_var(--cyber-purple)]",
        };
      case "green":
        return {
          bg: "bg-[rgba(57,255,20,0.08)]",
          border: "border-[rgba(57,255,20,0.3)]",
          text: "text-[rgba(180,255,160,0.95)]",
          dot: "bg-cyber-green shadow-[0_0_8px_var(--cyber-green)]",
        };
      case "yellow":
        return {
          bg: "bg-[rgba(255,184,0,0.08)]",
          border: "border-[rgba(255,184,0,0.3)]",
          text: "text-[rgba(255,225,140,0.95)]",
          dot: "bg-yellow-450 shadow-[0_0_8px_#ffb800]",
        };
      case "blue":
      default:
        return {
          bg: "bg-[rgba(0,240,255,0.08)]",
          border: "border-[rgba(0,240,255,0.3)]",
          text: "text-[rgba(160,245,255,0.95)]",
          dot: "bg-cyber-blue shadow-[0_0_8px_var(--cyber-blue)]",
        };
    }
  };

  const styles = getStyles();

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 font-orbitron text-[10px] font-semibold uppercase tracking-wider rounded-md border backdrop-blur-sm ${styles.bg} ${styles.border} ${styles.text} ${className}`}
    >
      {/* Pulsing indicator dot */}
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${styles.dot}`}
          />
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${styles.dot}`} />
        </span>
      )}
      {children}
    </div>
  );
}
