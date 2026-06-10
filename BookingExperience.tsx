"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlaneTakeoff, Hotel, Flame, Zap, ShieldCheck, Compass } from "lucide-react";
import { useSound } from "./SoundSystem";
import NeonButton from "./ui/NeonButton";
import CyberBadge from "./ui/CyberBadge";
import { AIRPORTS, Airport } from "./Globe3D";

export interface BookingDetails {
  passengerName: string;
  from: Airport;
  to: Airport;
  crewSize: number;
  cabinClass: string;
  warpSpeed: string;
  hotelName: string;
  carbonOffset: number;
  totalCredits: number;
  boardingCode: string;
  date: string;
}

interface BookingExperienceProps {
  initialFrom?: Airport | null;
  initialTo?: Airport | null;
  onBookingSuccess: (bookingDetails: BookingDetails) => void;
}

const CABIN_CLASSES = [
  { id: "cargo", name: "Cargo Core", speed: "Mach 12.5", multiplier: 1.0, icon: "📦", desc: "Basic atmospheric container seat" },
  { id: "warp", name: "Quantum Warp", speed: "Mach 24.8", multiplier: 2.2, icon: "⚡", desc: "Suspended sub-orbital plasma capsule" },
  { id: "luxury", name: "Imperial Lounge", speed: "Mach 38.0", multiplier: 4.8, icon: "👑", desc: "First-orbit anti-grav dining cabin" },
];

const HOTELS_POOL = [
  { id: "h1", name: "Andes Zero-G Eco Canopy", rate: 3200, rating: "9.9★", icon: "🏔️", desc: "Local hydroponic vineyards and localized gravity adapters" },
  { id: "h2", name: "Tokyo Cyber-Capsule Grid", rate: 1200, rating: "9.5★", icon: "🏮", desc: "Fully automated micro-pods in Shibuya sky spires" },
  { id: "h3", name: "Dubai Hyperloop Core Resort", rate: 4500, rating: "9.8★", icon: "🏜️", desc: "Luxe high-speed portals, dynamic pressure suites" },
];

export default function BookingExperience({
  initialFrom,
  initialTo,
  onBookingSuccess,
}: BookingExperienceProps) {
  const { playClick, playHover, playSuccess, startScan, stopScan } = useSound();
  
  // Tabs
  const [activeTab, setActiveTab] = useState<"flights" | "hotels">("flights");
  
  // Booking Parameters
  const [fromNode, setFromNode] = useState<Airport>(initialFrom || AIRPORTS[0]);
  const [toNode, setToNode] = useState<Airport>(initialTo || AIRPORTS[2]);
  const [crewSize, setCrewSize] = useState<number>(1);
  const [selectedCabin, setSelectedCabin] = useState(CABIN_CLASSES[1]);
  const [selectedHotel, setSelectedHotel] = useState(HOTELS_POOL[0]);
  const [passengerName, setPassengerName] = useState("V. COOPER");
  
  // Loading Flow states
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);

  const processTexts = [
    "ACQUIRING ORBITAL SLOT...",
    "SYNCING BIOMETRIC TELEMETRY...",
    "RE-ESTABLISHING SHIELD MATRIX...",
    "RESERVING QUANTUM WARP GRID...",
    "GENERATING DEEP-SPACE boarding TICKET...",
  ];

  // Pricing calculations
  const baseFlightPrice = 850;
  const flightTotal = Math.round(baseFlightPrice * selectedCabin.multiplier * crewSize);
  const hotelTotal = selectedHotel.rate * crewSize;
  const grandTotal = flightTotal + hotelTotal;
  const carbonCreditsOffset = Math.round(0.04 * crewSize * 100) / 100;

  const handleConfirm = () => {
    if (fromNode.id === toNode.id) {
      alert("Please ensure departure and arrival portals are different.");
      return;
    }
    
    playClick();
    setIsProcessing(true);
    setProcessStep(0);
    startScan();

    const interval = setInterval(() => {
      setProcessStep((prev) => {
        if (prev >= processTexts.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            stopScan();
            playSuccess();
            setIsProcessing(false);
            
            // Invoke completion handler to load ticket
            onBookingSuccess({
              passengerName: passengerName.toUpperCase(),
              from: fromNode,
              to: toNode,
              crewSize,
              cabinClass: selectedCabin.name,
              warpSpeed: selectedCabin.speed,
              hotelName: selectedHotel.name,
              carbonOffset: carbonCreditsOffset,
              totalCredits: grandTotal,
              boardingCode: `QW-${Math.floor(100 + Math.random() * 900)}-${toNode.code}`,
              date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            });
          }, 700);
          return prev;
        }
        return prev + 1;
      });
    }, 500);
  };

  return (
    <div className="w-full relative min-h-[380px]">
      <AnimatePresence mode="wait">
        {!isProcessing ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Header Tabs */}
            <div className="flex border-b border-white/5 pb-2">
              <button
                onClick={() => {
                  playClick();
                  setActiveTab("flights");
                }}
                onMouseEnter={playHover}
                className={`flex-1 py-2 text-xs font-orbitron font-semibold tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
                  activeTab === "flights"
                    ? "border-cyber-blue text-cyber-blue shadow-[0_4px_10px_-4px_rgba(0,240,255,0.3)]"
                    : "border-transparent text-slate-400 hover:text-white"
                }`}
              >
                <PlaneTakeoff className="w-4 h-4" />
                TELEPORTATION CONFIG
              </button>

              <button
                onClick={() => {
                  playClick();
                  setActiveTab("hotels");
                }}
                onMouseEnter={playHover}
                className={`flex-1 py-2 text-xs font-orbitron font-semibold tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
                  activeTab === "hotels"
                    ? "border-cyber-purple text-cyber-purple shadow-[0_4px_10px_-4px_rgba(189,0,255,0.3)]"
                    : "border-transparent text-slate-400 hover:text-white"
                }`}
              >
                <Hotel className="w-4 h-4" />
                ORBITAL CAPSULE LOCKS
              </button>
            </div>

            {/* Voyager biometric input */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="md:col-span-2">
                <label className="block text-[8px] font-orbitron text-slate-400 uppercase tracking-widest mb-1.5">
                  Voyager Biometric Identifier (Name)
                </label>
                <input
                  type="text"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  className="w-full bg-[rgba(6,6,15,0.85)] border border-[rgba(0,240,255,0.15)] text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-cyber-blue font-orbitron"
                />
              </div>

              <div>
                <div className="flex justify-between text-[8px] font-orbitron text-slate-400 uppercase tracking-widest mb-1.5">
                  <span>Travel Crew Size</span>
                  <span className="text-cyber-blue font-bold">{crewSize} Voyageurs</span>
                </div>
                <div className="flex items-center gap-2 bg-[rgba(6,6,15,0.85)] border border-[rgba(0,240,255,0.15)] rounded-xl px-2 py-1.5">
                  <button
                    onClick={() => { playClick(); if (crewSize > 1) setCrewSize(prev => prev - 1); }}
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-350 hover:bg-white/10 hover:text-white transition-all cursor-pointer text-sm font-semibold"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-orbitron text-xs font-bold text-white">{crewSize}</span>
                  <button
                    onClick={() => { playClick(); if (crewSize < 8) setCrewSize(prev => prev + 1); }}
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-350 hover:bg-white/10 hover:text-white transition-all cursor-pointer text-sm font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic Tabs contents */}
            {activeTab === "flights" ? (
              <div className="space-y-4">
                {/* Coordinates grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[8px] font-orbitron text-slate-400 mb-1.5 uppercase tracking-widest">
                      Departure Portal Gate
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
                        <option key={a.id} value={a.id}>{a.code} — {a.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[8px] font-orbitron text-slate-400 mb-1.5 uppercase tracking-widest">
                      Arrival Teleport Vector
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
                        <option key={a.id} value={a.id}>{a.code} — {a.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Cabin selection */}
                <div className="space-y-2">
                  <label className="block text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">
                    Teleportation Hyper-Cabin Class
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {CABIN_CLASSES.map((cabin) => (
                      <div
                        key={cabin.id}
                        onMouseEnter={playHover}
                        onClick={() => {
                          playClick();
                          setSelectedCabin(cabin);
                        }}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                          selectedCabin.id === cabin.id
                            ? "bg-cyber-blue/10 border-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.15)]"
                            : "border-white/5 bg-[rgba(6,6,12,0.35)] hover:border-white/15"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-lg">{cabin.icon}</span>
                          <span className="text-[8px] font-mono text-cyber-blue font-bold bg-cyber-blue/10 px-2 py-0.5 rounded">
                            {cabin.speed}
                          </span>
                        </div>
                        <div className="mt-3">
                          <h4 className="text-xs font-semibold font-orbitron text-white">{cabin.name}</h4>
                          <p className="text-[9px] text-slate-450 mt-0.5 leading-relaxed">{cabin.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Hotels section */
              <div className="space-y-4">
                <label className="block text-[8px] font-orbitron text-slate-400 uppercase tracking-widest mb-1.5">
                  Quantum Accommodation Portal
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {HOTELS_POOL.map((hotel) => (
                    <div
                      key={hotel.id}
                      onMouseEnter={playHover}
                      onClick={() => {
                        playClick();
                        setSelectedHotel(hotel);
                      }}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-full ${
                        selectedHotel.id === hotel.id
                          ? "bg-cyber-purple/10 border-cyber-purple shadow-[0_0_15px_rgba(189,0,255,0.15)]"
                          : "border-white/5 bg-[rgba(6,6,12,0.35)] hover:border-white/15"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-lg">{hotel.icon}</span>
                        <CyberBadge variant="purple">{hotel.rating}</CyberBadge>
                      </div>
                      <div className="mt-3 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-semibold font-orbitron text-white leading-snug">{hotel.name}</h4>
                          <p className="text-[9px] text-slate-450 mt-1 leading-relaxed">{hotel.desc}</p>
                        </div>
                        <p className="text-[10px] font-mono text-cyber-purple mt-3 font-semibold">
                          {hotel.rate.toLocaleString()} Credits / Day
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Total invoice & Carbon summary footer */}
            <div className="p-4 rounded-2xl bg-[rgba(6,6,15,0.7)] border border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyber-green/10 border border-cyber-green/30 flex items-center justify-center shrink-0">
                  <Flame className="w-5 h-5 text-cyber-green animate-pulse" />
                </div>
                <div>
                  <span className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">
                    Eco Neutralization Protocol
                  </span>
                  <p className="text-[10px] text-slate-200 mt-0.5">
                    Credits automatically offsets <span className="text-cyber-green font-bold">{carbonCreditsOffset} metric tons CO₂</span>
                  </p>
                </div>
              </div>

              <div className="text-right flex flex-col items-center sm:items-end justify-center">
                <span className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">
                  Estimated Space Telemetry Price
                </span>
                <h3 className="text-lg font-orbitron font-extrabold text-white mt-0.5 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-cyber-blue animate-pulse" />
                  {grandTotal.toLocaleString()} <span className="text-xs font-medium text-cyber-blue">SPACE CREDITS</span>
                </h3>
              </div>
            </div>

            {/* Primary Action Button */}
            <NeonButton
              variant="blue"
              size="lg"
              onClick={handleConfirm}
              className="w-full flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 animate-spin" />
              CONFIRM TELEPORTATION & POD BOARDING
            </NeonButton>

          </motion.div>
        ) : (
          /* Processing screen */
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-16 text-center space-y-6"
          >
            {/* Spinning tech circle */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-cyber-blue/30 animate-[spin_8s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-dashed border-cyber-purple/40 animate-[spin_5s_linear_infinite_reverse]" />
              
              <ShieldCheck className="w-8 h-8 text-cyber-blue animate-bounce" />
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-orbitron font-bold text-cyber-blue tracking-widest uppercase animate-pulse">
                {processTexts[processStep]}
              </h4>
              <p className="text-[9px] font-mono text-slate-400">
                DO NOT DISCONNECT NEURAL TELEPORT GATEWAY
              </p>
            </div>

            {/* Scan progress loader bar */}
            <div className="w-56 h-[3px] bg-white/5 rounded-full overflow-hidden relative border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-300"
                style={{ width: `${((processStep + 1) / processTexts.length) * 100}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
