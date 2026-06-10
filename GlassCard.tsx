"use client";

import React, { useState, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tiltActive?: boolean;
  glowColor?: string;
  onClick?: () => void;
}

export default function GlassCard({
  children,
  className = "",
  tiltActive = true,
  glowColor = "rgba(0, 240, 255, 0.15)",
  onClick,
}: GlassCardProps) {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [hovering, setHovering] = useState(false);

  // Framer Motion mouse tilt setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring settings for ultra-smooth movement
  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates [0, 1]
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;
    
    setMouseX(relativeX);
    setMouseY(relativeY);

    if (tiltActive) {
      x.set((relativeX / width) - 0.5);
      y.set((relativeY / height) - 0.5);
    }
  };

  const handleMouseLeave = () => {
    setHovering(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX: tiltActive ? rotateX : 0,
        rotateY: tiltActive ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`glass-panel holo-sweep rounded-2xl p-6 relative transition-all duration-300 overflow-hidden ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Mouse Follow Glow Overlay */}
      {hovering && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 120px at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 80%)`,
            zIndex: 1,
          }}
        />
      )}

      {/* Cyber Scanline Inner Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,240,255,0.01)] to-transparent pointer-events-none z-0" />

      {/* Actual Content wrapper */}
      <div className="relative z-10" style={{ transform: "translateZ(10px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
