"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Star, Zap, Coffee, MapPin } from "lucide-react";
import { useSound } from "./SoundSystem";
import GlassCard from "./ui/GlassCard";
import NeonButton from "./ui/NeonButton";
import CyberBadge from "./ui/CyberBadge";
import { AIRPORTS, Airport } from "./Globe3D";

export interface ItineraryDay {
  day: number;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
}

export interface ItineraryResult {
  destination: string;
  code: string;
  hotelName: string;
  pricing: string;
  gem: string;
  days: ItineraryDay[];
}

interface ItineraryGeneratorProps {
  onRouteLocked: (from: Airport, to: Airport) => void;
  onOpenBooking: () => void;
}

export default function ItineraryGenerator({
  onRouteLocked,
  onOpenBooking,
}: ItineraryGeneratorProps) {
  const { playClick, playSuccess, startScan, stopScan } = useSound();
  
  // Selection States
  const [fromNode, setFromNode] = useState<Airport>(AIRPORTS[0]);
  const [toNode, setToNode] = useState<Airport>(AIRPORTS[2]); // Tokyo
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState("imperial"); // standard, premium, imperial
  const [mood, setMood] = useState("adventure"); // zen, adventure, party, wilderness
  const [style, setStyle] = useState("solo");

  // Flow control States
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState<ItineraryResult | null>(null);

  const scanTexts = [
    "ESTABLISHING SYSTEM LINK...",
    "DECRYPTING ATMOSPHERIC TELEMETRIES...",
    "MATCHING LOCAL HOTEL METRICS...",
    "DEVIATING STAR-CREW FLIGHT PATHS...",
    "MINING BIO-INTELLIGENCE HIDDEN GEMS...",
    "WARP CODES LOCKED & LOADED!",
  ];

  const handleGenerate = () => {
    if (fromNode.id === toNode.id) {
      alert("Departure and destination portals must differ.");
      return;
    }

    playClick();
    setIsScanning(true);
    setScanStep(0);
    setResult(null);
    startScan();

    // Pulse scanning steps in UI
    const interval = setInterval(() => {
      setScanStep((prev) => {
        if (prev >= scanTexts.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            stopScan();
            playSuccess();
            setIsScanning(false);
            generateMockItinerary();
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
  };

  const generateMockItinerary = () => {
    onRouteLocked(fromNode, toNode);

    // Mock itinerary datasets
    const daysData = [];
    for (let i = 1; i <= days; i++) {
      daysData.push({
        day: i,
        theme: i === 1 ? "Hyperspace Arrival & Acclimatization" : i === 2 ? "Cybernetic Exploration" : "Sub-orbital Wellness & Flight Out",
        morning: i === 1 
          ? "Arrival at portal node, gravity orientation, capsule check-in." 
          : i === 2 
            ? "Anti-grav vehicle tour through the floating high-tech architectural spires." 
            : "Traditional cybernetic tea blend ritual, neural soothing simulation.",
        afternoon: i === 1
          ? "Gourmet raw synthetic food laboratory and botanical garden inspection."
          : i === 2
            ? "Warp-gate gaming arcade simulator session or digital museum tour."
            : "Quantum shopping arcade and souvenir download terminal.",
        evening: i === 1
          ? "Holographic sky-lantern viewing and night skyline sky-shuttle."
          : i === 2
            ? "Bioluminescent forest night trek or neon culinary tasting tour."
            : "Departure flight check-in and teleportation vector locking.",
      });
    }

    setResult({
      destination: toNode.name,
      code: toNode.code,
      hotelName: budget === "imperial" 
        ? "The Aurora Nebula Lodge (9.9★)" 
        : budget === "premium" 
          ? "Neo-Tokyo Cloud capsule (9.2★)" 
          : "Zero-Gravity Capsule Core (8.5★)",
      pricing: budget === "imperial" ? "6,200 Space-Credits / Day" : budget === "premium" ? "3,400 Space-Credits / Day" : "1,200 Space-Credits / Day",
      gem: mood === "adventure" 
        ? "Underground cyber-sushi bar accessible only by retinal scan." 
        : mood === "zen" 
          ? "Bioluminescent floating stream bath inside the city greenhouse." 
          : "Neon sub-bass dancing grid with holographic laser arrays.",
      days: daysData,
    });
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!result && !isScanning ? (
          /* Parameter Selections Form */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Direct coordinate select */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-orbitron text-slate-400 mb-1.5 uppercase tracking-widest">
                  Departure Portal Node
                </label>
                <select
                  value={fromNode.id}
                  onChange={(e) => {
                    playClick();
                    setFromNode(AIRPORTS.find((a) => a.id === e.target.value)!);
                  }}
                  className="w-full bg-[rgba(6,6,15,0.85)] border border-[rgba(0,240,255,0.15)] text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-cyber-blue font-orbitron cursor-pointer"
                >
                  {AIRPORTS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} — {a.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-orbitron text-slate-400 mb-1.5 uppercase tracking-widest">
                  Destination Portal Node
                </label>
                <select
                  value={toNode.id}
                  onChange={(e) => {
                    playClick();
                    setToNode(AIRPORTS.find((a) => a.id === e.target.value)!);
                  }}
                  className="w-full bg-[rgba(6,6,15,0.85)] border border-[rgba(0,240,255,0.15)] text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-cyber-blue font-orbitron cursor-pointer"
                >
                  {AIRPORTS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} — {a.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Slider and Buttons Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Days duration */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-orbitron text-slate-400 uppercase tracking-widest">
                    Expedition Span (Days)
                  </label>
                  <span className="text-xs font-orbitron text-cyber-blue font-bold">
                    {days} Sol-Days
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="7"
                  value={days}
                  onChange={(e) => {
                    playClick();
                    setDays(parseInt(e.target.value));
                  }}
                  className="w-full accent-cyber-blue cursor-pointer bg-[rgba(0,240,255,0.1)] h-1 rounded-lg"
                />
                <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-1.5">
                  <span>1 Sol</span>
                  <span>4 Sols</span>
                  <span>7 Sols</span>
                </div>
              </div>

              {/* Space credits budget */}
              <div>
                <label className="block text-[10px] font-orbitron text-slate-400 mb-2 uppercase tracking-widest">
                  Hyperspace Budget Limit
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "standard", label: "Standard", desc: "Economy Core" },
                    { id: "premium", label: "Premium", desc: "First Orbit" },
                    { id: "imperial", label: "Imperial", desc: "Hyperspace Lux" },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        playClick();
                        setBudget(b.id);
                      }}
                      className={`px-2 py-2 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        budget === b.id
                          ? "bg-cyber-blue/15 border-cyber-blue text-white shadow-[0_0_10px_rgba(0,240,255,0.25)]"
                          : "border-white/5 bg-white/5 text-slate-400 hover:border-white/15"
                      }`}
                    >
                      <span className="text-[10px] font-orbitron font-semibold">{b.label}</span>
                      <span className="text-[7px] font-mono text-slate-450 mt-0.5">{b.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mood selector */}
              <div>
                <label className="block text-[10px] font-orbitron text-slate-400 mb-2 uppercase tracking-widest">
                  Warp Mood & Energy
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "adventure", label: "EXPLORER", icon: "🧭" },
                    { id: "zen", label: "CYBER-ZEN", icon: "🧘" },
                    { id: "party", label: "TECH-PARTY", icon: "⚡" },
                    { id: "wilderness", label: "DEEP-WILD", icon: "🌌" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        playClick();
                        setMood(m.id);
                      }}
                      className={`py-2 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        mood === m.id
                          ? "bg-cyber-purple/15 border-cyber-purple text-white shadow-[0_0_10px_rgba(189,0,255,0.25)]"
                          : "border-white/5 bg-white/5 text-slate-400 hover:border-white/15"
                      }`}
                    >
                      <span className="text-xs">{m.icon}</span>
                      <span className="text-[9px] font-orbitron font-semibold">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Travel style selection */}
            <div>
              <label className="block text-[10px] font-orbitron text-slate-400 mb-2.5 uppercase tracking-widest">
                Expedition Teleportation Crew Style
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: "solo", label: "Solo Voyager", detail: "Single Capsule", icon: "🛸" },
                  { id: "duo", label: "Duo Portal", detail: "Double Capsule", icon: "💑" },
                  { id: "crew", label: "Star Crew", detail: "Cabin Portal", icon: "🧑‍🚀" },
                  { id: "vip", label: "Galaxy Elite", detail: "Presidential Fleet", icon: "👑" },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setStyle(s.id);
                    }}
                    className={`p-3 rounded-xl border flex flex-col items-center text-center transition-all cursor-pointer ${
                      style === s.id
                        ? "bg-cyber-blue/15 border-cyber-blue text-white shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                        : "border-white/5 bg-white/5 text-slate-400 hover:border-white/15"
                    }`}
                  >
                    <span className="text-xl mb-1">{s.icon}</span>
                    <span className="text-[10px] font-orbitron font-semibold">{s.label}</span>
                    <span className="text-[7px] font-mono text-slate-500 mt-0.5">{s.detail}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2">
              <NeonButton
                variant="blue"
                size="lg"
                onClick={handleGenerate}
                className="w-full flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 animate-spin" />
                COMPUTE ORBITAL EXPEDITION TELEMETRY
              </NeonButton>
            </div>

          </motion.div>
        ) : isScanning ? (
          /* Holographic matrix scanning screen */
          <motion.div
            key="scanning"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-16 text-center space-y-6 relative"
          >
            {/* Simulated spinning hologram scan ring */}
            <div className="relative w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-cyber-blue/40 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-dashed border-cyber-purple/55 animate-[spin_6s_linear_infinite_reverse]" />
              <div className="absolute inset-5 rounded-full border border-cyber-green/40 animate-ping opacity-60" />
              
              <Compass className="w-10 h-10 text-cyber-blue animate-pulse" />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-orbitron font-bold text-cyber-blue tracking-widest animate-pulse">
                {scanTexts[scanStep]}
              </div>
              <div className="text-[9px] font-mono text-slate-400">
                WARPING THROUGH QUANTUM COORDINATE GRID
              </div>
            </div>

            {/* Simulated binary/matrix scan loading bar */}
            <div className="w-64 h-[4px] bg-white/5 rounded-full overflow-hidden relative border border-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple"
                style={{ width: `${((scanStep + 1) / scanTexts.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        ) : result ? (
          /* Finished Itinerary Document Display */
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Header Telemetry */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-[rgba(0,240,255,0.03)] border border-cyber-blue/20">
              <div>
                <div className="text-[9px] font-orbitron text-cyber-blue tracking-widest font-bold">
                  EXPEDITION BLUEPRINT LOCKED
                </div>
                <h3 className="text-lg font-orbitron font-bold text-white mt-1">
                  {fromNode.code} → {result.destination} ({result.code})
                </h3>
              </div>
              
              <div className="flex gap-2">
                <CyberBadge variant="blue">{days} Sols</CyberBadge>
                <CyberBadge variant="purple">{budget}</CyberBadge>
                <CyberBadge variant="green">{mood}</CyberBadge>
              </div>
            </div>

            {/* Hotel and Hidden Gem Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassCard tiltActive={false} className="border-cyber-purple/10 bg-cyber-purple/3">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyber-purple/15 border border-cyber-purple/30 flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 text-cyber-purple animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">
                      Eco Luxury Stay Capsule
                    </span>
                    <h4 className="text-xs font-semibold text-white mt-0.5">{result.hotelName}</h4>
                    <p className="text-[9px] font-mono text-cyber-purple mt-1 font-semibold">{result.pricing}</p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard tiltActive={false} className="border-cyber-green/10 bg-cyber-green/3">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyber-green/15 border border-cyber-green/30 flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5 text-cyber-green animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">
                      Local 2035 Cyber Hidden Gem
                    </span>
                    <h4 className="text-xs font-semibold text-white mt-0.5">{result.gem}</h4>
                    <p className="text-[9px] font-mono text-cyber-green mt-1">RECONNAISSANCE VERIFIED</p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Day-by-Day Carousel Scrollable sheets */}
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {result.days.map((dayItem: ItineraryDay) => (
                <div
                  key={dayItem.day}
                  className="p-4 rounded-xl border border-white/5 bg-[rgba(6,6,12,0.45)] space-y-3"
                >
                  <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                    <span className="w-6 h-6 rounded-md bg-cyber-blue/15 border border-cyber-blue/30 text-cyber-blue flex items-center justify-center font-orbitron text-xs font-bold">
                      {dayItem.day}
                    </span>
                    <h5 className="text-xs font-semibold text-white font-orbitron">
                      Day {dayItem.day}: {dayItem.theme}
                    </h5>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] leading-relaxed">
                    <div className="space-y-1">
                      <span className="text-[8px] font-orbitron text-slate-500 uppercase flex items-center gap-1.5">
                        <Coffee className="w-3.5 h-3.5 text-cyber-blue/70" /> 09:00 - Morning Core
                      </span>
                      <p className="text-slate-300 font-sans">{dayItem.morning}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[8px] font-orbitron text-slate-500 uppercase flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-cyber-purple/70" /> 14:00 - Midday Telemetry
                      </span>
                      <p className="text-slate-300 font-sans">{dayItem.afternoon}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[8px] font-orbitron text-slate-500 uppercase flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-cyber-green/70" /> 20:00 - Neon Twilight
                      </span>
                      <p className="text-slate-300 font-sans">{dayItem.evening}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Success and Navigation Hooks */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setResult(null);
                }}
                className="flex-1 px-5 py-3 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/8 text-xs font-orbitron font-semibold text-white rounded-xl transition-all cursor-pointer"
              >
                RE-COMPUTE EXPEDITION PATH
              </button>

              <NeonButton
                variant="green"
                onClick={() => {
                  playClick();
                  onOpenBooking();
                }}
                className="flex-1"
              >
                BOOK FLIGHTS & HOTELS NOW
              </NeonButton>
            </div>

          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
