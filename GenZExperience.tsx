"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark, Play, ChevronUp, ChevronDown, Zap } from "lucide-react";
import { useSound } from "./SoundSystem";
import CyberBadge from "./ui/CyberBadge";
import NeonButton from "./ui/NeonButton";

interface Reel {
  id: string;
  title: string;
  location: string;
  creator: string;
  emoji: string;
  gradient: string;
  tag: "trending" | "exclusive" | "viral";
  likes: number;
  comments: number;
  description: string;
  activity: string;
}

const REELS: Reel[] = [
  {
    id: "r1",
    title: "Zero-G Wine Tasting",
    location: "Andes Orbit Canopy · 4,200m",
    creator: "@skyra.voss",
    emoji: "🍷",
    gradient: "from-purple-950 via-[#120025] to-[#020205]",
    tag: "exclusive",
    likes: 184200,
    comments: 3412,
    description: "Floating 2035-vintage synthetic wine inside the glass dome while watching the Milky Way 🌌",
    activity: "Zero-G Dining Experience",
  },
  {
    id: "r2",
    title: "Hyper-Capsule Morning",
    location: "Tokyo Cyber-Capsule Grid · Shibuya",
    creator: "@neo.nova",
    emoji: "🏮",
    gradient: "from-[#001a10] via-[#021505] to-[#020205]",
    tag: "trending",
    likes: 291000,
    comments: 8870,
    description: "Woke up to an automated sushi breakfast delivered via ceiling rail before the anti-grav pod drop 🍱",
    activity: "Capsule Hotel Morning",
  },
  {
    id: "r3",
    title: "Dubai Hyperloop Race Day",
    location: "Dubai Hyperloop Core · Orbital Ring",
    creator: "@apex.kai",
    emoji: "🏎️",
    gradient: "from-[#1a0c00] via-[#0f0600] to-[#020205]",
    tag: "viral",
    likes: 512300,
    comments: 17420,
    description: "Front-row seats at the Zero-G Grand Prix watching magnetic levitation pods blast at Mach 6 🔥",
    activity: "Hyper-Sport Event",
  },
  {
    id: "r4",
    title: "Northern Aurora Thermal Spa",
    location: "Iceland Geo-Pod Retreat",
    creator: "@frost.elia",
    emoji: "🌌",
    gradient: "from-[#001520] via-[#020d18] to-[#020205]",
    tag: "exclusive",
    likes: 98400,
    comments: 2210,
    description: "Soaking in geothermally-heated quantum baths while the aurora borealis dances overhead 💫",
    activity: "Geo-Thermal Wellness",
  },
];

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

const TAG_COLOR = {
  trending: "blue" as const,
  exclusive: "purple" as const,
  viral: "green" as const,
};

export default function GenZExperience({ onBook }: { onBook?: () => void }) {
  const { playClick, playHover } = useSound();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [direction, setDirection] = useState<1 | -1>(1);

  const reel = REELS[currentIdx];

  const navigate = (dir: 1 | -1) => {
    playClick();
    setDirection(dir);
    setCurrentIdx((prev) => (prev + dir + REELS.length) % REELS.length);
  };

  const toggleLike = (id: string) => {
    playClick();
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: string) => {
    playClick();
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, y: d > 0 ? 60 : -60, scale: 0.95 }),
    center: { opacity: 1, y: 0, scale: 1 },
    exit: (d: number) => ({ opacity: 0, y: d > 0 ? -60 : 60, scale: 0.95 }),
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-6 items-start">

      {/* ── Left: Vertical Reel Card ── */}
      <div className="flex-1 flex flex-col items-center gap-4">
        <div className="relative w-full max-w-sm mx-auto" style={{ aspectRatio: "9/16", maxHeight: 480 }}>
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={reel.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
              className={`absolute inset-0 rounded-3xl overflow-hidden bg-gradient-to-b ${reel.gradient} border border-white/5`}
            >
              {/* Faux video area */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.06, 1], rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="text-[80px] select-none pointer-events-none"
                >
                  {reel.emoji}
                </motion.div>
              </div>

              {/* Scanline overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.06]"
                style={{
                  background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.4) 0px, rgba(0,0,0,0.4) 1px, transparent 1px, transparent 4px)",
                }}
              />

              {/* Play button center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-black/30 border border-white/15 backdrop-blur-sm flex items-center justify-center opacity-40 hover:opacity-70 transition-opacity cursor-pointer">
                  <Play className="w-6 h-6 text-white ml-0.5" />
                </div>
              </div>

              {/* Top tag */}
              <div className="absolute top-4 left-4">
                <CyberBadge variant={TAG_COLOR[reel.tag]}>#{reel.tag}</CyberBadge>
              </div>

              {/* Creator */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1 border border-white/10">
                <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-cyber-blue to-cyber-purple" />
                <span className="text-[9px] font-orbitron text-white">{reel.creator}</span>
              </div>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                <h3 className="text-sm font-orbitron font-bold text-white leading-tight">{reel.title}</h3>
                <p className="text-[9px] font-mono text-slate-400 mt-0.5">📍 {reel.location}</p>
                <p className="text-[10px] text-slate-200 mt-2 leading-relaxed line-clamp-2">{reel.description}</p>

                {/* Book CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { playClick(); onBook?.(); }}
                  className="mt-3 w-full py-2 rounded-xl bg-gradient-to-r from-cyber-blue/80 to-cyber-purple/80 border border-white/10 text-[10px] font-orbitron font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer hover:from-cyber-blue hover:to-cyber-purple transition-all"
                >
                  <Zap className="w-3.5 h-3.5" />
                  BOOK THIS EXPERIENCE
                </motion.button>
              </div>

              {/* Progress bar */}
              <div className="absolute top-0 inset-x-0 flex gap-1 p-2">
                {REELS.map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-0.5 rounded-full transition-all duration-300 ${
                      i === currentIdx ? "bg-white" : i < currentIdx ? "bg-white/40" : "bg-white/15"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={() => navigate(-1)}
            onMouseEnter={playHover}
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 border border-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 hover:border-white/20 transition-all cursor-pointer z-10"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate(1)}
            onMouseEnter={playHover}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 border border-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 hover:border-white/20 transition-all cursor-pointer z-10"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* Dot navigation */}
        <div className="flex gap-2">
          {REELS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > currentIdx ? 1 : -1); setCurrentIdx(i); playClick(); }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === currentIdx ? "bg-cyber-blue w-4" : "bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Right: Interaction Panel ── */}
      <div className="flex flex-col gap-4 md:w-64">

        {/* Social actions */}
        <div className="space-y-3">
          {[
            {
              icon: Heart,
              label: formatCount(reel.likes + (liked[reel.id] ? 1 : 0)),
              active: liked[reel.id],
              activeColor: "text-red-400",
              onClick: () => toggleLike(reel.id),
            },
            {
              icon: MessageCircle,
              label: formatCount(reel.comments),
              active: false,
              activeColor: "text-cyber-blue",
              onClick: () => playClick(),
            },
            {
              icon: Share2,
              label: "Share",
              active: false,
              activeColor: "text-cyber-green",
              onClick: () => playClick(),
            },
            {
              icon: Bookmark,
              label: saved[reel.id] ? "Saved" : "Save",
              active: saved[reel.id],
              activeColor: "text-cyber-purple",
              onClick: () => toggleSave(reel.id),
            },
          ].map((action) => (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={playHover}
              onClick={action.onClick}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                action.active
                  ? `bg-white/5 border-white/15 ${action.activeColor}`
                  : "border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/10 hover:text-white"
              }`}
            >
              <action.icon className={`w-4.5 h-4.5 ${action.active ? action.activeColor : ""}`} />
              <span className="text-[11px] font-orbitron font-semibold">{action.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Activity detail card */}
        <div className="p-4 rounded-2xl bg-white/[0.025] border border-white/5 space-y-3">
          <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">Featured Activity</p>
          <p className="text-xs font-semibold text-white font-orbitron">{reel.activity}</p>
          <p className="text-[9px] text-slate-400 leading-relaxed">{reel.description}</p>
          <NeonButton
            variant="purple"
            size="sm"
            onClick={() => { playClick(); onBook?.(); }}
            className="w-full flex items-center justify-center gap-2 !py-2"
          >
            <Zap className="w-3 h-3" /> BOOK INSTANTLY
          </NeonButton>
        </div>

        {/* Creator info */}
        <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyber-blue to-cyber-purple flex-shrink-0" />
          <div>
            <p className="text-[10px] font-orbitron font-semibold text-white">{reel.creator}</p>
            <p className="text-[8px] font-mono text-slate-500 mt-0.5">Verified Cosmic Voyager ✓</p>
          </div>
        </div>

      </div>
    </div>
  );
}
