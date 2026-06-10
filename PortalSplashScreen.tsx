"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass } from "lucide-react";
import { useSound } from "./SoundSystem";

interface PortalSplashScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "INITIALIZING NEURAL LINK PROTOCOL v3.05...",
  "ACQUIRING ORBITAL TELEMETRY VECTOR...",
  "TUNING COGNITIVE HYPER-GRID RESONANCE...",
  "RE-ESTABLISHING SHIELD MAGNETOSPHERE...",
  "SYNCING LIVE PORTAL INDEX (2,800 NODES)...",
  "WARP CORRIDORS NOMINAL. AUTHORIZED ACCESS.",
];

export default function PortalSplashScreen({ onComplete }: PortalSplashScreenProps) {
  const { playClick, playSuccess, startScan, stopScan } = useSound();
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Audio boot scan effect
  useEffect(() => {
    // Wait a brief moment to avoid browsers blocking autostart audio, then start procedural scanning humming
    const timeout = setTimeout(() => {
      startScan();
    }, 800);

    return () => {
      stopScan();
      clearTimeout(timeout);
    };
  }, [startScan, stopScan]);

  // Update progress bar & diagnostic logs
  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setIsDone(true);
        stopScan();
        playSuccess();
      }, 0);
      return () => clearTimeout(timer);
    }

    const delay = Math.random() * 120 + 40;
    const timer = setTimeout(() => {
      setProgress((prev) => {
        const next = Math.min(prev + Math.floor(Math.random() * 4) + 1, 100);
        
        // Match log progression to progress percentage
        const nextLogIndex = Math.min(
          Math.floor((next / 100) * BOOT_LOGS.length),
          BOOT_LOGS.length - 1
        );
        if (nextLogIndex !== logIndex) {
          setLogIndex(nextLogIndex);
        }
        
        return next;
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [progress, logIndex, playSuccess, stopScan]);

  const handleEnter = () => {
    playClick();
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-[#020205] flex flex-col items-center justify-center overflow-hidden">
      
      {/* ── Space Grid & Atmosphere Background ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.015)_0%,transparent_70%)] pointer-events-none" />
      <div className="cyber-grid opacity-20" />
      
      <div className="relative flex flex-col items-center justify-center p-6 max-w-lg w-full text-center">
        
        {/* Futuristic circular spinning HUD */}
        <div className="relative w-36 h-36 mb-12 flex items-center justify-center">
          {/* Outer ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-cyber-blue/30"
          />
          {/* Middle ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 rounded-full border border-dotted border-cyber-purple/45"
          />
          {/* Inner solid pulse ring */}
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-6 rounded-full border border-cyber-blue/15 flex items-center justify-center bg-[rgba(0,240,255,0.02)]"
          >
            <Compass className="w-10 h-10 text-cyber-blue animate-pulse" />
          </motion.div>

          {/* Compass indicators */}
          <span className="absolute top-0 text-[8px] font-orbitron text-cyber-blue opacity-50">N</span>
          <span className="absolute bottom-0 text-[8px] font-orbitron text-cyber-blue opacity-50">S</span>
          <span className="absolute left-0 text-[8px] font-orbitron text-cyber-blue opacity-50">W</span>
          <span className="absolute right-0 text-[8px] font-orbitron text-cyber-blue opacity-50">E</span>
        </div>

        {/* Title */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3 mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-orbitron font-black tracking-widest text-white">
            AI TRAVEL <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">UNIVERSE</span>
          </h1>
          <p className="text-[9px] font-mono text-slate-500 tracking-widest uppercase">
            Quantize Space · Warp Vector Gateway v3.05
          </p>
        </motion.div>

        {/* Telemetry Loader Log */}
        <div className="h-6 mb-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={logIndex}
              initial={{ y: 6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -6, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-[9px] md:text-[10px] font-mono text-cyber-blue tracking-wide uppercase font-semibold"
            >
              {BOOT_LOGS[logIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Cinematic Progress Bar */}
        <div className="w-64 h-[3px] bg-white/5 rounded-full overflow-hidden relative border border-white/10 mb-2">
          <div
            className="h-full bg-gradient-to-r from-cyber-blue via-white to-cyber-purple transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Percent read */}
        <span className="text-[9px] font-mono text-slate-500 tracking-widest block">
          PORTAL CORRIDORS CALIBRATING: {progress}%
        </span>

        {/* Action Button Reveal */}
        <div className="h-16 mt-8 flex items-center justify-center">
          <AnimatePresence>
            {isDone && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 15, stiffness: 200 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleEnter}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyber-blue to-cyber-purple border border-white/15 text-xs font-orbitron font-extrabold tracking-widest text-white shadow-[0_0_35px_rgba(0,240,255,0.4)] cursor-pointer hover:shadow-[0_0_50px_rgba(189,0,255,0.7)] transition-all"
                >
                  ENTER THE VOYAGE
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Top right diagnostics grid overlay */}
      <div className="absolute top-8 left-8 hidden md:flex flex-col gap-1.5 text-left font-mono text-[8px] text-slate-500 pointer-events-none">
        <div className="flex items-center gap-1.5 text-cyber-green font-bold">
          <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" />
          GATEWAY SECURE
        </div>
        <div>SYS_RESOLUTION: 2800D_PTS</div>
        <div>STATION: EARTH_GRID_LOCK</div>
        <div>SIGNAL: 5.8gHz_NOMINAL</div>
      </div>

      {/* Skip diagnostics button on bottom */}
      <button
        onClick={onComplete}
        className="absolute bottom-8 text-[9px] font-orbitron text-slate-500 hover:text-white transition-colors cursor-pointer uppercase tracking-widest"
      >
        Skip System Calibrations ➔
      </button>

    </div>
  );
}
