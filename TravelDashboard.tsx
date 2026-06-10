"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Thermometer, Wind, Users, DollarSign, Calendar, Globe, Shield, TrendingUp, Coffee } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import CyberBadge from "./ui/CyberBadge";

interface StatGaugeProps {
  value: number;   // 0–100
  label: string;
  color: "blue" | "purple" | "green";
  unit?: string;
}

function StatGauge({ value, label, color, unit = "%" }: StatGaugeProps) {
  const colorMap = {
    blue: { stroke: "#00f0ff", glow: "rgba(0,240,255,0.35)", text: "text-cyber-blue" },
    purple: { stroke: "#bd00ff", glow: "rgba(189,0,255,0.35)", text: "text-cyber-purple" },
    green: { stroke: "#39ff14", glow: "rgba(57,255,20,0.35)", text: "text-cyber-green" },
  };
  const c = colorMap[color];
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
          <circle
            cx="40" cy="40" r={radius} fill="none"
            stroke={c.stroke} strokeWidth="6"
            strokeDasharray={`${dash} ${circumference}`}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${c.glow})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-lg font-orbitron font-black leading-none ${c.text}`}>{value}</span>
          <span className="text-[7px] font-mono text-slate-500">{unit}</span>
        </div>
      </div>
      <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-wider text-center">{label}</p>
    </div>
  );
}

const EVENTS = [
  { icon: "🎸", city: "Neo-Tokyo", event: "Cyber Punk Synth Festival", date: "Jun 14–16", tag: "blue" as const },
  { icon: "🏎️", city: "Dubai", event: "Zero-Gravity Hyperloop Race Grand Prix", date: "Jul 3", tag: "yellow" as const },
  { icon: "🌌", city: "London", event: "Aurora Quantum Light Show", date: "Aug 7–9", tag: "purple" as const },
  { icon: "🍜", city: "Neo-Tokyo", event: "AI-Curated Ramen Bowl Festival", date: "Sep 22", tag: "green" as const },
];

const CURRENCIES = [
  { from: "SPACE-CR", to: "USD", rate: 4.2, trend: +0.14 },
  { from: "SPACE-CR", to: "EUR", rate: 3.87, trend: -0.02 },
  { from: "SPACE-CR", to: "JPY", rate: 632, trend: +1.8 },
  { from: "SPACE-CR", to: "AED", rate: 15.4, trend: +0.05 },
];

export default function TravelDashboard() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTime(new Date());
    }, 0);
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(id);
    };
  }, []);

  const utcHours = time ? time.getUTCHours().toString().padStart(2, "0") : "--";
  const utcMins  = time ? time.getUTCMinutes().toString().padStart(2, "0") : "--";
  const utcSecs  = time ? time.getUTCSeconds().toString().padStart(2, "0") : "--";

  return (
    <div className="w-full space-y-6">

      {/* ── Top KPI Gauges ── */}
      <GlassCard tiltActive={false} className="border-cyber-blue/10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">Smart Travel Intelligence</p>
            <h3 className="text-sm font-orbitron font-bold text-white mt-0.5">Real-Time Orbital Safety Index</h3>
          </div>
          <div className="text-right">
            <p className="text-[8px] font-mono text-slate-500 uppercase">UTC TELEMETRY CLOCK</p>
            <p className="text-lg font-orbitron font-bold text-cyber-blue tracking-widest">
              {utcHours}:{utcMins}:{utcSecs}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 justify-items-center">
          <StatGauge value={94} label="Safety Score" color="green" />
          <StatGauge value={68} label="Crowd Density" color="blue" />
          <StatGauge value={87} label="Eco Rating" color="green" />
          <StatGauge value={72} label="Weather Index" color="purple" />
          <StatGauge value={91} label="AI Confidence" color="blue" />
          <StatGauge value={55} label="Solar Flare Risk" color="purple" />
        </div>
      </GlassCard>

      {/* ── Row 2: Weather + Currency ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Weather Panel */}
        <GlassCard tiltActive={false} className="border-cyber-purple/10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-cyber-purple/15 border border-cyber-purple/30 flex items-center justify-center">
              <Thermometer className="w-4 h-4 text-cyber-purple" />
            </div>
            <div>
              <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">Destination Atmospheric Data</p>
              <p className="text-xs font-semibold text-white font-orbitron">Weather Intelligence</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { city: "Neo-Tokyo", temp: "22°C", condition: "Neon Partly Cloudy", wind: "18 km/h", icon: "🌤️", best: true },
              { city: "Dubai Core", temp: "38°C", condition: "Hyper-Clear Skies", wind: "8 km/h", icon: "☀️", best: false },
              { city: "London Quantum", temp: "14°C", condition: "Orbital Misty Rain", wind: "31 km/h", icon: "🌧️", best: false },
            ].map((w) => (
              <div key={w.city} className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.025] border border-white/5 hover:border-white/10 transition-all">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{w.icon}</span>
                  <div>
                    <p className="text-[10px] font-semibold text-white">{w.city}</p>
                    <p className="text-[8px] font-mono text-slate-500">{w.condition}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[8px] text-slate-400">
                    <Wind className="w-3 h-3" /> {w.wind}
                  </div>
                  <p className="text-sm font-orbitron font-bold text-white">{w.temp}</p>
                  {w.best && <CyberBadge variant="green">BEST</CyberBadge>}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Currency Panel */}
        <GlassCard tiltActive={false} className="border-cyber-green/10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-cyber-green/15 border border-cyber-green/30 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-cyber-green" />
            </div>
            <div>
              <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">Live Space-Credit Exchange</p>
              <p className="text-xs font-semibold text-white font-orbitron">Currency Intelligence</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {CURRENCIES.map((curr) => (
              <div key={curr.to} className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.025] border border-white/5 hover:border-white/10 transition-all">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-orbitron font-bold text-slate-300">
                    {curr.to.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-white font-orbitron">{curr.from} → {curr.to}</p>
                    <p className="text-[8px] font-mono text-slate-500">Live Rate</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-orbitron font-bold text-white">{curr.rate}</p>
                  <span className={`text-[8px] font-mono flex items-center gap-0.5 ${curr.trend > 0 ? "text-cyber-green" : "text-red-400"}`}>
                    <TrendingUp className={`w-3 h-3 ${curr.trend < 0 ? "rotate-180" : ""}`} />
                    {curr.trend > 0 ? "+" : ""}{curr.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* ── Events Feed ── */}
      <GlassCard tiltActive={false} className="border-cyber-blue/10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-cyber-blue/15 border border-cyber-blue/30 flex items-center justify-center">
            <Calendar className="w-4 h-4 text-cyber-blue" />
          </div>
          <div>
            <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">Destination Intelligence</p>
            <p className="text-xs font-semibold text-white font-orbitron">Upcoming Cosmic Events</p>
          </div>
          <CyberBadge variant="blue" pulse className="ml-auto">LIVE FEED</CyberBadge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {EVENTS.map((ev) => (
            <motion.div
              key={ev.event}
              whileHover={{ scale: 1.01 }}
              className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/12 transition-all cursor-pointer group"
            >
              <span className="text-2xl shrink-0">{ev.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-white truncate">{ev.event}</p>
                <p className="text-[8px] font-mono text-slate-500 mt-0.5">{ev.city} · {ev.date}</p>
              </div>
              <CyberBadge variant={ev.tag} className="shrink-0">GO</CyberBadge>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* ── Crowd + Stats Bottom Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Users, label: "Active Portals", value: "12,840", sub: "Global voyageurs", color: "text-cyber-blue", bg: "bg-cyber-blue/10", border: "border-cyber-blue/20" },
          { icon: Globe, label: "Routes Live", value: "2,391", sub: "Hyper-corridors", color: "text-cyber-green", bg: "bg-cyber-green/10", border: "border-cyber-green/20" },
          { icon: Shield, label: "Safety Rating", value: "9.4/10", sub: "AI-verified", color: "text-cyber-purple", bg: "bg-cyber-purple/10", border: "border-cyber-purple/20" },
          { icon: Coffee, label: "Best Visit Time", value: "May–Oct", sub: "Low crowd + weather", color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
        ].map((stat) => (
          <GlassCard key={stat.label} tiltActive={false} className={`${stat.border} ${stat.bg}/30`}>
            <div className={`w-9 h-9 rounded-xl ${stat.bg} ${stat.border} border flex items-center justify-center mb-3`}>
              <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
            </div>
            <p className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className={`text-lg font-orbitron font-black ${stat.color} mt-1`}>{stat.value}</p>
            <p className="text-[8px] font-mono text-slate-500 mt-0.5">{stat.sub}</p>
          </GlassCard>
        ))}
      </div>

    </div>
  );
}
