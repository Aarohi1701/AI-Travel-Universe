"use client";

import React, { useState, useEffect } from "react";
import { Radio, AlertTriangle, CloudSun, Clock, Info, CheckCircle } from "lucide-react";
import { useSound } from "./SoundSystem";
import GlassCard from "./ui/GlassCard";

interface Flight {
  id: string;
  number: string;
  route: string;
  status: "In Hyperspace" | "Boarding Portal" | "Orbital Hold" | "Delayed";
  eta: string;
  delayRisk: number; // Percentage
  reason?: string;
  alt: number; // km
  speed: number; // Mach
}

const MOCK_FLIGHTS: Flight[] = [
  { id: "f1", number: "FT-902", route: "NNY → NTC", status: "In Hyperspace", eta: "12 mins", delayRisk: 4, alt: 42000, speed: 28.5 },
  { id: "f2", number: "FT-105", route: "LQT → DHC", status: "Boarding Portal", eta: "45 mins", delayRisk: 12, alt: 0, speed: 0 },
  { id: "f3", number: "FT-339", route: "SHP → PAG", status: "Orbital Hold", eta: "22 mins", delayRisk: 45, reason: "Debris occlusion in high orbit", alt: 58000, speed: 12.2 },
  { id: "f4", number: "FT-718", route: "PAG → NNY", status: "Delayed", eta: "1 hr 15m", delayRisk: 88, reason: "Solar storm class-M flares active", alt: 0, speed: 0 },
];

export default function FlightTracker() {
  const { playClick, playHover } = useSound();
  const [flights] = useState<Flight[]>(MOCK_FLIGHTS);
  const [selectedFlight, setSelectedFlight] = useState<Flight>(MOCK_FLIGHTS[0]);

  // Simulated radar sweep angle rotation
  const [radarAngle, setRadarAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle((prev) => (prev + 3) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Radar Panel Screen */}
      <GlassCard tiltActive={false} className="lg:col-span-1 flex flex-col items-center justify-center py-8 relative bg-[rgba(2,2,10,0.5)] border-cyber-green/10">
        
        {/* Top telemetry specs */}
        <div className="absolute top-4 left-4 text-[9px] font-mono text-cyber-green flex items-center gap-1.5 pointer-events-none">
          <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-ping" />
          ACTIVE DEEP-RADAR SCANNING
        </div>
        
        <div className="absolute top-4 right-4 text-[9px] font-mono text-slate-500">
          SWEEP_FREQ: 24Hz
        </div>

        {/* Circular Radar Sweep */}
        <div className="relative w-48 h-48 md:w-56 md:h-56 mt-4 flex items-center justify-center rounded-full border border-cyber-green/20 bg-[#020305] shadow-[0_0_30px_rgba(57,255,20,0.03)] overflow-hidden">
          
          {/* Radar inner grids */}
          <div className="absolute inset-4 rounded-full border border-cyber-green/10" />
          <div className="absolute inset-10 rounded-full border border-cyber-green/5" />
          <div className="absolute inset-16 rounded-full border border-cyber-green/5" />
          
          {/* Radar vertical/horizontal crosshairs */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-cyber-green/10" />
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-cyber-green/10" />

          {/* Rotating radar sweep overlay green slice */}
          <div
            className="absolute inset-0 origin-center pointer-events-none"
            style={{
              transform: `rotate(${radarAngle}deg)`,
              background: "conic-gradient(from 0deg at 50% 50%, rgba(57,255,20,0.18) 0deg, transparent 75deg, transparent 360deg)",
            }}
          />

          {/* Glowing flying target indicators */}
          <div className="absolute top-[25%] left-[30%] w-2 h-2 bg-cyber-green rounded-full shadow-[0_0_10px_rgba(57,255,20,1)] animate-pulse" />
          <div className="absolute bottom-[35%] right-[25%] w-2 h-2 bg-cyber-purple rounded-full shadow-[0_0_10px_rgba(189,0,255,1)] animate-pulse" />
          <div className="absolute top-[60%] left-[65%] w-1.5 h-1.5 bg-cyber-blue rounded-full shadow-[0_0_8px_rgba(0,240,255,1)]" />

          {/* Scanning sweep visual text */}
          <div className="text-[10px] font-orbitron font-semibold text-cyber-green/50 pointer-events-none z-10 uppercase select-none tracking-widest animate-pulse">
            TRACKING PORTALS
          </div>
        </div>

        {/* Telemetry specs footer details */}
        <div className="grid grid-cols-2 gap-6 w-full px-6 mt-6 border-t border-[rgba(255,255,255,0.05)] pt-4 text-center">
          <div>
            <div className="text-[8px] font-orbitron text-slate-400 uppercase">
              Hyper-Space Density
            </div>
            <div className="text-sm font-orbitron font-bold text-white mt-0.5">
              1.08 G/m³
            </div>
          </div>
          <div>
            <div className="text-[8px] font-orbitron text-slate-400 uppercase">
              Solar Flare Risk
            </div>
            <div className="text-sm font-orbitron font-bold text-cyber-green mt-0.5">
              CLASS-LOW
            </div>
          </div>
        </div>

      </GlassCard>

      {/* Flight Schedules and Details */}
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Left Flight List */}
        <div className="space-y-3">
          <div className="text-[10px] font-orbitron font-bold text-slate-400 tracking-wider mb-2 flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-cyber-blue animate-pulse" />
            REAL-TIME PORTAL TELEPORTATIONS
          </div>

          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
            {flights.map((f) => (
              <div
                key={f.id}
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setSelectedFlight(f);
                }}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedFlight.id === f.id
                    ? "bg-cyber-blue/10 border-cyber-blue"
                    : "border-white/5 bg-[rgba(6,6,12,0.3)] hover:border-white/15"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-orbitron font-bold text-white">
                      {f.number}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400">
                      {f.route}
                    </span>
                  </div>
                  <div className="text-[8px] font-mono text-slate-500 mt-1">
                    ETA: {f.eta}
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[8px] font-orbitron font-bold ${
                      f.status === "In Hyperspace"
                        ? "bg-cyber-blue/15 text-cyber-blue"
                        : f.status === "Boarding Portal"
                          ? "bg-cyber-green/15 text-cyber-green"
                          : f.status === "Orbital Hold"
                            ? "bg-yellow-400/15 text-yellow-400"
                            : "bg-red-500/15 text-red-500"
                    }`}
                  >
                    {f.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Detail Card for Selected Flight */}
        <div className="bg-[rgba(6,6,15,0.45)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div>
                <span className="text-[8px] font-orbitron text-slate-400 uppercase">
                  TELEPORTATION DOSSIER
                </span>
                <h4 className="text-sm font-orbitron font-bold text-white mt-0.5">
                  FLIGHT {selectedFlight.number}
                </h4>
              </div>
              <span className="text-[10px] font-mono text-cyber-blue font-semibold">
                {selectedFlight.route}
              </span>
            </div>

            {/* Flight Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 py-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-cyber-blue" />
                <div>
                  <div className="text-[7px] font-mono text-slate-400 uppercase">ETA Countdown</div>
                  <div className="text-[10px] font-semibold text-slate-200">{selectedFlight.eta}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CloudSun className="w-3.5 h-3.5 text-cyber-purple" />
                <div>
                  <div className="text-[7px] font-mono text-slate-400 uppercase">Hyper-Speed</div>
                  <div className="text-[10px] font-semibold text-slate-200">
                    {selectedFlight.speed > 0 ? `Mach ${selectedFlight.speed}` : "LOCK_PORTAL"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 col-span-2 mt-1">
                <Info className="w-3.5 h-3.5 text-cyber-green" />
                <div>
                  <div className="text-[7px] font-mono text-slate-400 uppercase">Warp Altitude</div>
                  <div className="text-[10px] font-semibold text-slate-200">
                    {selectedFlight.alt > 0 ? `${selectedFlight.alt.toLocaleString()} km (Thermal-Core)` : "Portal Core Grid"}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Delay prediction stats */}
            <div className="py-4 space-y-2">
              <div className="flex justify-between items-center text-[9px] font-orbitron">
                <span className="text-slate-400 uppercase">AI Delay Risk Projection</span>
                <span
                  className={`font-bold ${
                    selectedFlight.delayRisk < 20
                      ? "text-cyber-green"
                      : selectedFlight.delayRisk < 50
                        ? "text-yellow-400"
                        : "text-red-400"
                  }`}
                >
                  {selectedFlight.delayRisk}% RISK INDEX
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                <div
                  className={`h-full transition-all duration-500 ${
                    selectedFlight.delayRisk < 20
                      ? "bg-cyber-green"
                      : selectedFlight.delayRisk < 50
                        ? "bg-yellow-450"
                        : "bg-red-500"
                  }`}
                  style={{ width: `${selectedFlight.delayRisk}%` }}
                />
              </div>

              {/* Warning box if risk high */}
              {selectedFlight.delayRisk >= 40 && (
                <div className="p-2.5 rounded-lg bg-yellow-450/8 border border-yellow-450/20 text-yellow-300 text-[10px] leading-relaxed flex gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0" />
                  <div>
                    <span className="font-bold">TELEMETRY DEVIATION WARNING: </span>
                    {selectedFlight.reason}
                  </div>
                </div>
              )}

              {selectedFlight.delayRisk < 40 && (
                <div className="p-2.5 rounded-lg bg-cyber-green/5 border border-cyber-green/15 text-[10px] text-cyber-green leading-relaxed flex gap-2">
                  <CheckCircle className="w-4 h-4 text-cyber-green shrink-0" />
                  <div>
                    <span className="font-semibold">AI PREDICTOR INDEX: </span> Flight vectors verified. Highly optimal weather corridors locked.
                  </div>
                </div>
              )}

            </div>
          </div>

          <div className="text-[8px] font-mono text-slate-500 text-center uppercase tracking-widest pt-2 border-t border-white/5">
            CALCULATED BY TRAVEL TELEMETRY V3.05
          </div>
        </div>

      </div>

    </div>
  );
}
