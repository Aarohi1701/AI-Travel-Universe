"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Globe2, Cpu, Plane, BarChart3, Film, Volume2, VolumeX,
  Sparkles, ChevronRight, Wifi, Activity, Zap, Navigation,
} from "lucide-react";
import { useSound } from "@/components/SoundSystem";
import Globe3D from "@/components/Globe3D";
import AIConcierge from "@/components/AIConcierge";
import ItineraryGenerator from "@/components/ItineraryGenerator";
import FlightTracker from "@/components/FlightTracker";
import BookingExperience from "@/components/BookingExperience";
import type { BookingDetails } from "@/components/BookingExperience";
import TicketSystem from "@/components/TicketSystem";
import TravelDashboard from "@/components/TravelDashboard";
import GenZExperience from "@/components/GenZExperience";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import CyberBadge from "@/components/ui/CyberBadge";
import PortalSplashScreen from "@/components/PortalSplashScreen";
import type { Airport } from "@/components/Globe3D";
import { AIRPORTS } from "@/components/Globe3D";

// ─────────────────────────── Mouse Glow (enhanced) ───────────────────────────
function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const animFrame = useRef<number>(0);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handler);

    const animate = () => {
      if (glowRef.current) {
        glowRef.current.style.left = `${mousePos.current.x}px`;
        glowRef.current.style.top = `${mousePos.current.y}px`;
      }
      if (trailRef.current) {
        trailRef.current.style.left = `${mousePos.current.x}px`;
        trailRef.current.style.top = `${mousePos.current.y}px`;
      }
      animFrame.current = requestAnimationFrame(animate);
    };
    animFrame.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handler);
      cancelAnimationFrame(animFrame.current);
    };
  }, []);

  return (
    <>
      {/* Large soft ambient glow */}
      <div
        ref={glowRef}
        className="fixed pointer-events-none z-[1] w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle at center, rgba(0,240,255,0.03) 0%, rgba(189,0,255,0.015) 40%, transparent 70%)",
          transition: "left 0.08s linear, top 0.08s linear",
        }}
      />
      {/* Tight sharp core */}
      <div
        ref={trailRef}
        className="fixed pointer-events-none z-[2] w-[120px] h-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle at center, rgba(0,240,255,0.06) 0%, transparent 80%)",
          transition: "left 0.04s linear, top 0.04s linear",
        }}
      />
    </>
  );
}

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// ─────────────────────────── Particle Field (upgraded) ───────────────────────────
function ParticleField() {
  const particles = Array.from({ length: 80 }, (_, i) => {
    const r1 = pseudoRandom(i * 10 + 1);
    const r2 = pseudoRandom(i * 10 + 2);
    const r3 = pseudoRandom(i * 10 + 3);
    const r4 = pseudoRandom(i * 10 + 4);
    const r5 = pseudoRandom(i * 10 + 5);
    const r6 = pseudoRandom(i * 10 + 6);
    const r7 = pseudoRandom(i * 10 + 7);
    
    return {
      id: i,
      x: r1 * 100,
      y: r2 * 100,
      size: 0.6 + r3 * 2,
      dur: 5 + r4 * 12,
      delay: r5 * 10,
      opacity: 0.08 + r6 * 0.45,
      hue: r7 > 0.7 ? "rgba(0,240,255," : r7 > 0.5 ? "rgba(189,0,255," : "rgba(255,255,255,",
    };
  });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: `${p.hue}${p.opacity})`,
            boxShadow: p.size > 1.5 ? `0 0 ${p.size * 3}px ${p.hue}0.6)` : "none",
          }}
          animate={{
            opacity: [p.opacity, p.opacity * 0.15, p.opacity],
            y: [-6, 6, -6],
            scale: [1, 1.4, 1],
          }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

// ─────────────────────────── Live Clock ───────────────────────────
function LiveClock() {
  const [mounted, setMounted] = useState(false);
  const [t, setT] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      setT(new Date());
    }, 0);
    const id = setInterval(() => setT(new Date()), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(id);
    };
  }, []);

  if (!mounted || !t) {
    return (
      <span className="font-mono text-[10px] text-slate-500 tracking-wider">
        --:--:--
      </span>
    );
  }

  const pad = (n: number) => n.toString().padStart(2, "0");
  return (
    <span className="font-mono text-[10px] text-slate-400 tracking-wider tabular-nums">
      {pad(t.getHours())}:{pad(t.getMinutes())}:{pad(t.getSeconds())} UTC+{Math.round(-t.getTimezoneOffset() / 60)}
    </span>
  );
}

// ─────────────────────────── Tab Config ───────────────────────────
type TabId = "globe" | "planner" | "booking" | "tracker" | "dashboard" | "reels";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }>; color: "blue" | "purple" | "green" }[] = [
  { id: "globe",     label: "3D Globe",    icon: Globe2,    color: "blue"   },
  { id: "planner",   label: "AI Planner",  icon: Cpu,       color: "purple" },
  { id: "booking",   label: "Book Now",    icon: Plane,     color: "blue"   },
  { id: "tracker",   label: "Live Radar",  icon: Activity,  color: "green"  },
  { id: "dashboard", label: "Telemetry",   icon: BarChart3, color: "purple" },
  { id: "reels",     label: "Reels",       icon: Film,      color: "green"  },
];

const COLOR_MAP = {
  blue:   { border: "border-cyber-blue",   text: "text-cyber-blue",   glow: "shadow-[0_4px_12px_-4px_rgba(0,240,255,0.4)]",   bg: "bg-cyber-blue/10"   },
  purple: { border: "border-cyber-purple", text: "text-cyber-purple", glow: "shadow-[0_4px_12px_-4px_rgba(189,0,255,0.4)]", bg: "bg-cyber-purple/10" },
  green:  { border: "border-cyber-green",  text: "text-cyber-green",  glow: "shadow-[0_4px_12px_-4px_rgba(57,255,20,0.4)]",  bg: "bg-cyber-green/10"  },
};

// ─────────────────────────── Cinematic Hero Stats ───────────────────────────
function AnimatedStat({ label, value, color }: { label: string; value: string; color: "blue" | "green" | "purple" }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <CyberBadge variant={color}>{value} · {label}</CyberBadge>
    </motion.div>
  );
}

// ─────────────────────────── Main Page ───────────────────────────
export default function Home() {
  const { isMuted, toggleMute, toggleAmbient, isAmbientPlaying, playClick } = useSound();

  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>("globe");
  const [selectedAirport, setSelectedAirport]  = useState<Airport | null>(null);
  const [destinationAirport, setDestinationAirport] = useState<Airport | null>(null);
  const [ticketData, setTicketData]  = useState<BookingDetails | null>(null);
  const [showHero, setShowHero]      = useState(true);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 260], [1, 0]);
  const heroY       = useTransform(scrollY, [0, 260], [0, -80]);
  const heroScale   = useTransform(scrollY, [0, 260], [1, 0.96]);

  const handleRouteLocked = (from: Airport, to: Airport) => {
    setSelectedAirport(from);
    setDestinationAirport(to);
  };

  const handleBookingSuccess = (data: BookingDetails) => {
    setTicketData(data);
    setActiveTab("booking");
  };

  const handleTabSelect = (id: TabId) => {
    playClick();
    setActiveTab(id);
    setShowHero(false);
  };

  const handleOpenBooking = () => {
    playClick();
    setActiveTab("booking");
    setShowHero(false);
    setTicketData(null);
  };

  const activeTabCfg = TABS.find((t) => t.id === activeTab)!;
  const c = COLOR_MAP[activeTabCfg.color as keyof typeof COLOR_MAP];

  // Show splash screen first
  if (showSplash) {
    return (
      <AnimatePresence>
        <motion.div
          key="splash"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <PortalSplashScreen onComplete={() => setShowSplash(false)} />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative min-h-screen flex flex-col overflow-x-hidden"
    >

      {/* ── Background Layers (multi-depth deep space) ── */}
      <div className="cyber-grid" aria-hidden="true" />
      <div className="aurora-blur-1" aria-hidden="true" />
      <div className="aurora-blur-2" aria-hidden="true" />
      <div className="stars-overlay" aria-hidden="true" />
      <div className="space-fog" aria-hidden="true" />
      <div className="cosmic-ray" aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />
      <MouseGlow />
      <ParticleField />

      {/* ── Navigation Header ── */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
        className="relative z-50 w-full px-4 md:px-8 py-4"
      >
        {/* Glassmorphism header bar */}
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center justify-between gap-4 px-5 py-3 rounded-2xl glass-panel border border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.4)]">

            {/* Logo */}
            <motion.div
              className="flex items-center gap-3 shrink-0"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-cyber-blue to-cyber-purple opacity-60 blur-md animate-pulse" />
                <div className="relative w-full h-full rounded-xl bg-gradient-to-tr from-cyber-blue/80 to-cyber-purple/80 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                  <Globe2 className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-orbitron font-black tracking-wider text-white leading-none">
                  AI TRAVEL <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">UNIVERSE</span>
                </h1>
                <p className="text-[8px] font-mono text-slate-500 tracking-widest mt-0.5">HYPERSPACE GATEWAY v3.05</p>
              </div>
            </motion.div>

            {/* Centre Status */}
            <div className="hidden lg:flex items-center gap-5">
              <CyberBadge variant="blue" pulse>SYSTEM ONLINE</CyberBadge>
              <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
                <Wifi className="w-3 h-3 text-cyber-green" />
                <span>NEURAL-LINK: ACTIVE</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-ping" />
                <LiveClock />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { playClick(); toggleAmbient(); }}
                title="Toggle ambient sound"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[9px] font-orbitron transition-all cursor-pointer ${
                  isAmbientPlaying
                    ? "border-cyber-purple/50 bg-cyber-purple/10 text-cyber-purple shadow-[0_0_12px_rgba(189,0,255,0.2)]"
                    : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span className="hidden sm:inline">{isAmbientPlaying ? "AMBIENT ON" : "AMBIENT"}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={toggleMute}
                title={isMuted ? "Unmute sounds" : "Mute sounds"}
                className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </motion.button>

              <NeonButton
                variant="blue"
                size="sm"
                onClick={() => handleTabSelect("booking")}
                className="hidden sm:flex gap-1.5"
              >
                <Plane className="w-3 h-3" />
                BOOK WARP
              </NeonButton>
            </div>
          </div>
        </div>
      </motion.header>

      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto px-4 md:px-8 pb-16 flex flex-col gap-8">

        {/* ── Cinematic Hero ── */}
        <AnimatePresence>
          {showHero && (
            <motion.section
              ref={heroRef}
              style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30, scale: 0.97 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative text-center py-10 md:py-16"
            >
              {/* Layered glow orbs behind title */}
              <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none">
                <div className="w-[700px] h-[300px] bg-gradient-to-b from-cyber-blue/6 via-cyber-purple/4 to-transparent rounded-full blur-3xl" />
              </div>
              <div className="absolute inset-x-0 top-4 flex justify-center pointer-events-none">
                <motion.div
                  animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[300px] h-[150px] bg-gradient-radial from-cyber-blue/10 to-transparent rounded-full blur-2xl"
                />
              </div>

              {/* Orbital ring decorators */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="w-[600px] h-[600px] rounded-full border border-cyber-blue/[0.04] absolute"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                  className="w-[500px] h-[500px] rounded-full border border-cyber-purple/[0.04] absolute"
                />
              </div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="inline-block mb-6"
                >
                  <CyberBadge variant="blue" pulse>
                    ✦ AI-POWERED · DEEP SPACE TRAVEL · EST. 2035
                  </CyberBadge>
                </motion.div>

                <h2
                  className="text-4xl md:text-6xl lg:text-8xl font-orbitron font-black text-white tracking-tight leading-none mb-5 cyber-glitch-text"
                  data-text="TRAVEL THE UNIVERSE"
                >
                  TRAVEL THE{" "}
                  <span className="bg-gradient-to-r from-cyber-blue via-white to-cyber-purple bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]">
                    UNIVERSE
                  </span>
                </h2>

                <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto leading-relaxed mb-10 font-light">
                  The next generation AI travel ecosystem — intelligent itineraries, real-time flight radar,
                  holographic booking, and cinematic cosmic exploration.
                </p>

                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <NeonButton
                    variant="blue"
                    size="lg"
                    onClick={() => handleTabSelect("globe")}
                    className="flex items-center gap-2.5 group"
                  >
                    <Globe2 className="w-5 h-5 group-hover:rotate-[20deg] transition-transform duration-300" />
                    EXPLORE 3D GLOBE
                  </NeonButton>
                  <NeonButton
                    variant="purple"
                    size="lg"
                    onClick={() => handleTabSelect("planner")}
                    className="flex items-center gap-2.5"
                  >
                    <Cpu className="w-5 h-5" />
                    AI ITINERARY
                  </NeonButton>
                  <motion.button
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    onClick={() => setShowHero(false)}
                    className="flex items-center gap-1.5 text-xs font-orbitron text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    ENTER DASHBOARD <ChevronRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Floating stat pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-12 flex items-center justify-center gap-3 flex-wrap"
              >
                <AnimatedStat label="Active Voyageurs" value="12,840" color="blue" />
                <AnimatedStat label="Warp Corridors Live" value="2,391" color="green" />
                <AnimatedStat label="AI Accuracy Score" value="98%" color="purple" />
              </motion.div>

              {/* Cinematic bottom glow line */}
              <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent" />
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── Dashboard Console ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[400px_1fr] gap-6 items-start">

          {/* ─── Left Column: Globe + Quick Stats ─── */}
          <div className="flex flex-col gap-5">
            {/* Globe */}
            <motion.div
              initial={{ opacity: 0, x: -40, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="h-[360px] md:h-[400px] w-full rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,240,255,0.07)]">
                <Globe3D
                  selectedAirport={selectedAirport}
                  onSelectAirport={(a) => {
                    playClick();
                    setSelectedAirport(a);
                  }}
                  destinationAirport={destinationAirport}
                />
              </div>
            </motion.div>

            {/* Quick Info Tiles */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-3 gap-3"
            >
              {[
                { label: "Portals Online", value: "6", icon: Navigation, color: "blue" as const },
                { label: "AI Accuracy",    value: "98%", icon: Cpu, color: "purple" as const },
                { label: "Routes Live",   value: "2,391", icon: Activity, color: "green" as const },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                >
                  <GlassCard tiltActive className={`!p-3 text-center neon-border-${stat.color}`}>
                    <stat.icon className={`w-4 h-4 mx-auto mb-1.5 text-cyber-${stat.color}`} />
                    <p className={`text-sm font-orbitron font-black text-cyber-${stat.color}`}>{stat.value}</p>
                    <p className="text-[7px] font-mono text-slate-500 mt-0.5 uppercase">{stat.label}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>

            {/* Airport Selection Breadcrumb */}
            <AnimatePresence>
              {selectedAirport && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                >
                  <GlassCard tiltActive={false} className="border-cyber-blue/20 !p-4 shadow-[0_0_20px_rgba(0,240,255,0.05)]">
                    <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest mb-2">
                      Selected Warp Portal
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-orbitron font-bold text-white">{selectedAirport.name}</p>
                        <p className="text-[9px] font-mono text-slate-500 mt-0.5">Code: {selectedAirport.code}</p>
                      </div>
                      <CyberBadge variant="blue">{selectedAirport.code}</CyberBadge>
                    </div>
                    {destinationAirport && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5"
                      >
                        <div className="flex-1 text-right">
                          <p className="text-[8px] font-mono text-slate-500">FROM</p>
                          <p className="text-[10px] font-orbitron text-cyber-blue font-bold">{selectedAirport.code}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-8 h-[1px] bg-gradient-to-r from-cyber-blue/50 to-transparent" />
                          <Plane className="w-3.5 h-3.5 text-cyber-blue animate-bounce" />
                          <div className="w-8 h-[1px] bg-gradient-to-l from-cyber-green/50 to-transparent" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[8px] font-mono text-slate-500">TO</p>
                          <p className="text-[10px] font-orbitron text-cyber-green font-bold">{destinationAirport.code}</p>
                        </div>
                        <NeonButton
                          variant="green"
                          size="sm"
                          onClick={handleOpenBooking}
                          className="!py-1 !px-3 text-[9px]"
                        >
                          BOOK
                        </NeonButton>
                      </motion.div>
                    )}
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ─── Right Column: Feature Hub ─── */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="glass-panel rounded-3xl border border-white/[0.06] overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5),0_0_30px_rgba(0,240,255,0.03)]"
          >
            {/* Tab Bar */}
            <div className="flex items-center gap-1 p-2.5 border-b border-white/[0.05] bg-[rgba(2,2,8,0.7)] overflow-x-auto backdrop-blur-sm">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const cl = COLOR_MAP[tab.color as keyof typeof COLOR_MAP];
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => handleTabSelect(tab.id)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10px] font-orbitron font-semibold tracking-wider whitespace-nowrap transition-all cursor-pointer border ${
                      isActive
                        ? `${cl.bg} ${cl.border} ${cl.text} ${cl.glow}`
                        : "border-transparent text-slate-500 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <tab.icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </motion.button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 p-5 md:p-7 overflow-y-auto" style={{ maxHeight: "calc(100vh - 180px)", minHeight: 520 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 22, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.99 }}
                  transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                >

                  {/* Tab header */}
                  <div className="flex items-center gap-3 mb-6">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      className={`w-9 h-9 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center shrink-0 ${c.glow}`}
                    >
                      <activeTabCfg.icon className={`w-4.5 h-4.5 ${c.text}`} />
                    </motion.div>
                    <div>
                      <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">AI Travel Universe · Module</p>
                      <h2 className={`text-base font-orbitron font-bold ${c.text}`}>{activeTabCfg.label}</h2>
                    </div>
                    <CyberBadge variant={activeTabCfg.color} pulse className="ml-auto">
                      LIVE
                    </CyberBadge>
                  </div>

                  {/* Tab Panels */}
                  {activeTab === "globe" && (
                    <div className="space-y-5">
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        Drag the holographic globe on the left to explore. Click any glowing portal to select a
                        departure node. Select two portals to lock a warp corridor and visualize the hyper-flight arc.
                      </p>

                      {/* Route Status */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-[rgba(0,240,255,0.05)] border border-cyber-blue/20">
                          <p className="text-[8px] font-orbitron text-slate-500 uppercase tracking-wider mb-1.5">Departure Portal</p>
                          {selectedAirport ? (
                            <>
                              <p className="text-sm font-orbitron font-bold text-cyber-blue">{selectedAirport.code}</p>
                              <p className="text-[9px] font-mono text-slate-400 mt-0.5 truncate">{selectedAirport.name}</p>
                            </>
                          ) : (
                            <p className="text-[9px] font-mono text-slate-600 italic">Click a portal on the globe →</p>
                          )}
                        </div>
                        <div className="p-3 rounded-xl bg-[rgba(57,255,20,0.05)] border border-cyber-green/20">
                          <p className="text-[8px] font-orbitron text-slate-500 uppercase tracking-wider mb-1.5">Destination Portal</p>
                          {destinationAirport ? (
                            <>
                              <p className="text-sm font-orbitron font-bold text-cyber-green">{destinationAirport.code}</p>
                              <p className="text-[9px] font-mono text-slate-400 mt-0.5 truncate">{destinationAirport.name}</p>
                            </>
                          ) : (
                            <p className="text-[9px] font-mono text-slate-600 italic">Select second portal →</p>
                          )}
                        </div>
                      </div>

                      {/* Available Warp Portals */}
                      <div>
                        <p className="text-[8px] font-orbitron text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Navigation className="w-3 h-3" />
                          Available Warp Portals
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {AIRPORTS.map((airport) => (
                            <motion.button
                              key={airport.id}
                              whileHover={{ scale: 1.03, y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => {
                                playClick();
                                if (!selectedAirport || (selectedAirport && destinationAirport)) {
                                  setSelectedAirport(airport);
                                  setDestinationAirport(null);
                                } else if (selectedAirport.id !== airport.id) {
                                  setDestinationAirport(airport);
                                }
                              }}
                              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                selectedAirport?.id === airport.id
                                  ? "bg-cyber-blue/10 border-cyber-blue/60 shadow-[0_0_12px_rgba(0,240,255,0.15)]"
                                  : destinationAirport?.id === airport.id
                                    ? "bg-cyber-green/10 border-cyber-green/60 shadow-[0_0_12px_rgba(57,255,20,0.15)]"
                                    : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                              }`}
                            >
                              <div
                                className="w-2 h-2 rounded-full mb-1.5"
                                style={{ backgroundColor: airport.color, boxShadow: `0 0 6px ${airport.color}` }}
                              />
                              <p className="text-[9px] font-orbitron font-bold text-white">{airport.code}</p>
                              <p className="text-[8px] font-mono text-slate-500 truncate mt-0.5">{airport.name.split(" ").slice(0, 2).join(" ")}</p>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 flex-wrap pt-1">
                        {destinationAirport && (
                          <NeonButton variant="blue" size="sm" onClick={() => handleTabSelect("planner")} className="flex items-center gap-1.5">
                            <Zap className="w-3 h-3" /> PLAN ROUTE
                          </NeonButton>
                        )}
                        <NeonButton variant="green" size="sm" onClick={handleOpenBooking} className="flex items-center gap-1.5">
                          <Plane className="w-3 h-3" /> BOOK DIRECT
                        </NeonButton>
                        {(selectedAirport || destinationAirport) && (
                          <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => { setSelectedAirport(null); setDestinationAirport(null); playClick(); }}
                            className="px-3 py-1.5 rounded-lg border border-white/10 text-[9px] font-orbitron text-slate-400 hover:text-white hover:border-white/20 transition-all cursor-pointer"
                          >
                            CLEAR ROUTE
                          </motion.button>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === "planner" && (
                    <ItineraryGenerator
                      onRouteLocked={handleRouteLocked}
                      onOpenBooking={handleOpenBooking}
                    />
                  )}

                  {activeTab === "booking" && (
                    <>
                      {ticketData ? (
                        <TicketSystem
                          ticketData={ticketData}
                          onReset={() => { setTicketData(null); playClick(); }}
                        />
                      ) : (
                        <BookingExperience
                          initialFrom={selectedAirport}
                          initialTo={destinationAirport}
                          onBookingSuccess={handleBookingSuccess}
                        />
                      )}
                    </>
                  )}

                  {activeTab === "tracker" && <FlightTracker />}

                  {activeTab === "dashboard" && <TravelDashboard />}

                  {activeTab === "reels" && (
                    <GenZExperience onBook={handleOpenBooking} />
                  )}

                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* ── Footer Status Bar ── */}
        <motion.footer
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t border-white/[0.05]"
        >
          <div className="flex items-center gap-4">
            <span className="text-[8px] font-orbitron text-slate-600 tracking-widest uppercase">
              © 2035 AI Travel Universe · All Warp Rights Reserved
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CyberBadge variant="green">System: Nominal</CyberBadge>
            <CyberBadge variant="blue">Neural-AI: v9.4</CyberBadge>
            <CyberBadge variant="purple">Quantum-DB: Online</CyberBadge>
          </div>
        </motion.footer>
      </main>

      {/* ── Floating AI Concierge ── */}
      <AIConcierge />
    </motion.div>
  );
}
