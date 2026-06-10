"use client";

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Plane, Wifi, Zap, Star, Download, RotateCcw, ShieldCheck } from "lucide-react";
import { useSound } from "./SoundSystem";
import NeonButton from "./ui/NeonButton";
import CyberBadge from "./ui/CyberBadge";

interface TicketData {
  passengerName: string;
  from: { code: string; name: string };
  to: { code: string; name: string };
  crewSize: number;
  cabinClass: string;
  warpSpeed: string;
  hotelName: string;
  carbonOffset: number;
  totalCredits: number;
  boardingCode: string;
  date: string;
}

interface TicketSystemProps {
  ticketData: TicketData;
  onReset: () => void;
}

function QRCodeDisplay({ code }: { code: string }) {
  // Generate a deterministic pseudo-QR pattern from the code string
  const hash = code.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const cells = Array.from({ length: 11 * 11 }, (_, i) => {
    const row = Math.floor(i / 11);
    const col = i % 11;
    // Finder patterns (corners)
    const isFinderTL = row < 3 && col < 3;
    const isFinderTR = row < 3 && col > 7;
    const isFinderBL = row > 7 && col < 3;
    if (isFinderTL || isFinderTR || isFinderBL) return true;
    // Data bits — pseudo-random but seeded
    return ((hash * (i + 7) * 31) % 17) > 8;
  });

  return (
    <div className="grid gap-[1.5px]" style={{ gridTemplateColumns: "repeat(11, 1fr)", width: 88, height: 88 }}>
      {cells.map((on, i) => (
        <div
          key={i}
          className={`rounded-[1px] transition-colors ${on ? "bg-white" : "bg-transparent"}`}
        />
      ))}
    </div>
  );
}

export default function TicketSystem({ ticketData, onReset }: TicketSystemProps) {
  const { playClick } = useSound();
  const [isFlipped, setIsFlipped] = useState(false);
  const [saved, setSaved] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateY3d = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const rotateX3d = useTransform(springY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isFlipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleFlip = () => {
    playClick();
    setIsFlipped((prev) => !prev);
  };

  const handleSave = () => {
    playClick();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Success Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="w-full p-4 rounded-2xl bg-cyber-green/5 border border-cyber-green/25 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyber-green/15 border border-cyber-green/30 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-cyber-green" />
          </div>
          <div>
            <p className="text-[10px] font-orbitron font-semibold text-cyber-green tracking-wider uppercase">
              Warp Corridor Secured · Neural Passport Verified
            </p>
            <p className="text-[9px] font-mono text-slate-400 mt-0.5">
              Code: {ticketData.boardingCode} · {ticketData.date}
            </p>
          </div>
        </div>
        <CyberBadge variant="green" pulse>CONFIRMED</CyberBadge>
      </motion.div>

      {/* The Holographic Ticket Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 180, delay: 0.2 }}
        className="w-full max-w-lg"
        style={{ perspective: 1200 }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleFlip}
          style={{
            rotateX: rotateX3d,
            rotateY: isFlipped ? 180 : rotateY3d,
            transformStyle: "preserve-3d",
          }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="relative w-full cursor-pointer"
        >
          {/* ── FRONT FACE ── */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="w-full rounded-3xl overflow-hidden relative"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#020310] via-[#050518] to-[#080120]" />
            {/* Holographic shimmer overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyber-blue/5 via-cyber-purple/10 to-cyber-blue/5 animate-pulse" />
            {/* Grid texture */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,240,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,1) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            {/* Glowing border */}
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-cyber-blue/20 shadow-[0_0_40px_rgba(0,240,255,0.08),inset_0_1px_0_rgba(255,255,255,0.05)]" />

            <div className="relative z-10 p-6">
              {/* Top header row */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[8px] font-orbitron text-cyber-blue tracking-[0.2em] uppercase">AI Travel Universe</p>
                  <p className="text-[7px] font-mono text-slate-500 mt-0.5">HYPERSONIC BOARDING PASS · {ticketData.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Wifi className="w-3.5 h-3.5 text-cyber-purple opacity-60" />
                  <Star className="w-3.5 h-3.5 text-yellow-400 opacity-80" />
                  <Zap className="w-3.5 h-3.5 text-cyber-green opacity-80" />
                </div>
              </div>

              {/* Route */}
              <div className="flex items-center justify-between mb-5">
                <div className="text-center">
                  <p className="text-3xl font-orbitron font-black text-white tracking-widest">{ticketData.from.code}</p>
                  <p className="text-[8px] font-mono text-slate-400 mt-1 max-w-[100px] truncate">{ticketData.from.name}</p>
                </div>

                <div className="flex-1 flex flex-col items-center px-4 relative">
                  <div className="w-full flex items-center gap-1">
                    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-cyber-blue/40 to-transparent" />
                    <div className="w-7 h-7 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center">
                      <Plane className="w-4 h-4 text-cyber-blue -rotate-12" />
                    </div>
                    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-cyber-blue/40 to-transparent" />
                  </div>
                  <p className="text-[8px] font-orbitron text-cyber-blue mt-2 tracking-wider">{ticketData.warpSpeed}</p>
                </div>

                <div className="text-center">
                  <p className="text-3xl font-orbitron font-black text-white tracking-widest">{ticketData.to.code}</p>
                  <p className="text-[8px] font-mono text-slate-400 mt-1 max-w-[100px] truncate">{ticketData.to.name}</p>
                </div>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-0 my-4 relative">
                <div className="w-5 h-10 bg-[#020205] rounded-r-full border-r border-t border-b border-white/5 shrink-0 -ml-6" />
                <div className="flex-1 border-t border-dashed border-white/8" />
                <div className="w-5 h-10 bg-[#020205] rounded-l-full border-l border-t border-b border-white/5 shrink-0 -mr-6" />
              </div>

              {/* Details row */}
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div>
                  <p className="text-[7px] font-orbitron text-slate-500 uppercase tracking-widest">Voyager</p>
                  <p className="text-[11px] font-semibold text-white mt-0.5 truncate">{ticketData.passengerName}</p>
                </div>
                <div>
                  <p className="text-[7px] font-orbitron text-slate-500 uppercase tracking-widest">Cabin Class</p>
                  <p className="text-[11px] font-semibold text-white mt-0.5 truncate">{ticketData.cabinClass}</p>
                </div>
                <div>
                  <p className="text-[7px] font-orbitron text-slate-500 uppercase tracking-widest">Crew Size</p>
                  <p className="text-[11px] font-semibold text-white mt-0.5">{ticketData.crewSize} Pax</p>
                </div>
              </div>

              {/* Bottom: QR + Code */}
              <div className="flex items-end justify-between mt-5 pt-4 border-t border-white/5">
                <div className="bg-white/95 rounded-xl p-2">
                  <QRCodeDisplay code={ticketData.boardingCode} />
                </div>
                <div className="text-right">
                  <p className="text-[7px] font-orbitron text-slate-500 uppercase tracking-widest">Boarding Code</p>
                  <p className="text-xl font-orbitron font-black tracking-widest text-cyber-blue mt-1">{ticketData.boardingCode}</p>
                  <p className="text-[7px] font-mono text-slate-500 mt-1 uppercase">TAP TO VIEW TRAVEL PROTOCOL</p>
                </div>
              </div>
            </div>

            {/* Holographic accent stripe */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-blue to-transparent opacity-60" />
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyber-purple to-transparent opacity-40" />
          </div>

          {/* ── BACK FACE ── */}
          <div
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            className="absolute inset-0 w-full rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-bl from-[#080015] via-[#050010] to-[#020205]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-cyber-purple/8 to-transparent" />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-cyber-purple/25" />

            <div className="relative z-10 p-6 h-full flex flex-col justify-between">
              <div>
                <p className="text-[8px] font-orbitron text-cyber-purple tracking-[0.2em] uppercase mb-4">
                  TRAVEL PROTOCOL SPECIFICATIONS
                </p>
                <div className="space-y-3">
                  {[
                    { label: "Atmospheric Helmet Codes", value: "ORBIT-9 / REENTRY-CLASS-B", icon: "🪖" },
                    { label: "Zero-Gravity Certification", value: "ZGC-2032 Renewal Required", icon: "🚀" },
                    { label: "Quantum Passport Required", value: "Gate Alpha / Biometric Scan", icon: "🛂" },
                    { label: "Carbon Credits Offset", value: `${ticketData.carbonOffset} metric tons neutralized`, icon: "🌿" },
                    { label: "Lodging Capsule", value: ticketData.hotelName, icon: "🏨" },
                    { label: "Total Fare Charged", value: `${ticketData.totalCredits.toLocaleString()} Space Credits`, icon: "💳" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="text-sm shrink-0 mt-0.5">{item.icon}</span>
                      <div>
                        <p className="text-[7px] font-orbitron text-slate-500 uppercase tracking-widest">{item.label}</p>
                        <p className="text-[10px] text-slate-200 font-medium mt-0.5">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center border-t border-white/5 pt-4">
                <p className="text-[7px] font-mono text-slate-500 uppercase tracking-widest">
                  This digital pass is encrypted · AI Travel Universe 2035 · Tap to flip
                </p>
              </div>
            </div>

            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-purple to-transparent opacity-60" />
          </div>
        </motion.div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="w-full max-w-lg flex flex-col sm:flex-row gap-3"
      >
        <button
          onClick={handleFlip}
          className="flex-1 py-3 px-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20 text-xs font-orbitron text-slate-300 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          {isFlipped ? "VIEW TICKET FRONT" : "VIEW TRAVEL PROTOCOL"}
        </button>

        <NeonButton
          variant={saved ? "green" : "purple"}
          onClick={handleSave}
          className="flex-1 flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          {saved ? "SAVED TO QUANTUM WALLET ✓" : "SAVE TO APPLE WALLET"}
        </NeonButton>

        <button
          onClick={() => { playClick(); onReset(); }}
          className="sm:w-auto py-3 px-5 rounded-xl border border-cyber-blue/20 bg-cyber-blue/5 hover:bg-cyber-blue/10 text-xs font-orbitron text-cyber-blue flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          NEW VOYAGE
        </button>
      </motion.div>
    </div>
  );
}
