"use client";

import React from "react";
import { motion } from "framer-motion";

interface NeonButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "blue" | "purple" | "green" | "glass";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function NeonButton({
  children,
  onClick,
  className = "",
  variant = "blue",
  size = "md",
  disabled = false,
  type = "button",
}: NeonButtonProps) {
  const getColors = () => {
    switch (variant) {
      case "purple":
        return {
          bg: "bg-[rgba(189,0,255,0.15)]",
          border: "border-cyber-purple",
          shadow: "shadow-[0_0_15px_rgba(189,0,255,0.4)]",
          hoverShadow: "hover:shadow-[0_0_25px_rgba(189,0,255,0.8)]",
          text: "text-white",
          glow: "bg-cyber-purple",
        };
      case "green":
        return {
          bg: "bg-[rgba(57,255,20,0.15)]",
          border: "border-cyber-green",
          shadow: "shadow-[0_0_15px_rgba(57,255,20,0.4)]",
          hoverShadow: "hover:shadow-[0_0_25px_rgba(57,255,20,0.8)]",
          text: "text-white",
          glow: "bg-cyber-green",
        };
      case "glass":
        return {
          bg: "bg-glass-bg",
          border: "border-glass-border",
          shadow: "shadow-none",
          hoverShadow: "hover:border-cyber-blue hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]",
          text: "text-slate-350 hover:text-white",
          glow: "bg-cyber-blue",
        };
      case "blue":
      default:
        return {
          bg: "bg-[rgba(0,240,255,0.15)]",
          border: "border-cyber-blue",
          shadow: "shadow-[0_0_15px_rgba(0,240,255,0.4)]",
          hoverShadow: "hover:shadow-[0_0_25px_rgba(0,240,255,0.8)]",
          text: "text-white",
          glow: "bg-cyber-blue",
        };
    }
  };

  const colors = getColors();

  const sizeClasses = {
    sm: "px-4 py-1.5 text-xs font-medium uppercase tracking-wider rounded-lg",
    md: "px-6 py-2.5 text-sm font-semibold uppercase tracking-widest rounded-xl",
    lg: "px-8 py-3.5 text-base font-bold uppercase tracking-widest rounded-2xl",
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.03, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center font-orbitron border backdrop-blur-sm transition-all duration-300 holo-sweep ${
        colors.bg
      } ${colors.border} ${colors.shadow} ${colors.hoverShadow} ${colors.text} ${
        sizeClasses[size]
      } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${className}`}
    >
      {/* High-tech corner accents */}
      <span className="absolute top-0 left-0 w-2 h-[1px] bg-white opacity-40" />
      <span className="absolute top-0 left-0 w-[1px] h-2 bg-white opacity-40" />
      <span className="absolute bottom-0 right-0 w-2 h-[1px] bg-white opacity-40" />
      <span className="absolute bottom-0 right-0 w-[1px] h-2 bg-white opacity-40" />

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>

      {/* Futuristic hover line grid animation */}
      {!disabled && (
        <span
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] ${colors.glow} transition-all duration-300 group-hover:w-4/5`}
        />
      )}
    </motion.button>
  );
}
