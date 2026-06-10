"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, Sparkles, X, Bot, User } from "lucide-react";
import { useSound } from "./SoundSystem";

const generateRandomId = () => Math.random().toString();

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
}

const AI_PERSONALITIES = [
  { id: "astro", name: "ASTRO-CONCIERGE", desc: "Quirky space navigator from 2035", icon: "🚀" },
  { id: "zen", name: "ZEN-GUIDE", desc: "Calm, slow, deeply immersive advisor", icon: "🧘" },
  { id: "nexus", name: "NEXUS-V9", desc: "Ultra-fast quantum hyper-intelligence", icon: "⚡" },
];

const PRESETS = [
  "Recommend a quiet zero-gravity eco-lodge in the Andes.",
  "Which cyber-capsules in Tokyo have direct portal transport?",
  "Calculate my carbon credits for a London to Dubai flight.",
];

export default function AIConcierge() {
  const { playClick, playSuccess, startScan, stopScan } = useSound();
  const [isOpen, setIsOpen] = useState(false);
  const [personality, setPersonality] = useState(AI_PERSONALITIES[0]);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: "Greetings, voyager! I am Astro-Concierge, your digital space pilot. Where in this wide universe shall we set our routing telemetry today?",
      timestamp: "11:44:00",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    playClick();

    // User Message
    const userMsg: Message = {
      id: generateRandomId(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);
    startScan(); // Scanning sound trigger!

    // Simulated AI response based on questions
    setTimeout(() => {
      stopScan();
      playSuccess(); // Success ping when AI answers!
      setIsTyping(false);

      let reply = "";
      const lowerText = text.toLowerCase();

      if (lowerText.includes("zero-gravity") || lowerText.includes("andes") || lowerText.includes("eco")) {
        reply = "Compute completed: I highly recommend the 'Andes Orbit Canopy'. It is a boutique glass dome floating 4,200m above the sea with localized zero-G simulators, hydroponic vineyards, and carbon offset ratings reaching a whopping 99.8% Eco-efficiency score.";
      } else if (lowerText.includes("tokyo") || lowerText.includes("portal") || lowerText.includes("capsule")) {
        reply = "Locking coordinate: Tokyo Cloud Capsule is integrated with the Yamanote Anti-Grav tube. Portal transports departure every 4.2 nanoseconds. Perfect for swift city-wide transit without atmospheric friction.";
      } else if (lowerText.includes("carbon") || lowerText.includes("flight") || lowerText.includes("dubai")) {
        reply = "Telemetry telemetry: A standard sub-orbital London to Dubai hyper-flight emits 0.04 metric tons per hyper-seat. Booking with 'AI Travel Universe' automatically neutralizes this via the Sahara Solar Reforestation Protocol.";
      } else {
        reply = `Quantum scan for '${text}' completed: That sounds like an phenomenal expedition! Our quantum system matches that request to 4 premium portals. Would you like me to draw up the orbital itineraries and pricing indicators?`;
      }

      const aiMsg: Message = {
        id: generateRandomId(),
        sender: "ai",
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 1800);
  };

  const handleVoiceToggle = () => {
    playClick();
    if (isVoiceActive) {
      setIsVoiceActive(false);
    } else {
      setIsVoiceActive(true);
      // Simulated speech to text after 3 seconds
      setTimeout(() => {
        setIsVoiceActive(false);
        handleSend("Recommend a quiet zero-gravity eco-lodge in the Andes.");
      }, 3000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {/* Chat window panel container */}
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="w-[360px] md:w-[420px] h-[550px] flex flex-col glass-panel rounded-3xl overflow-hidden border border-[rgba(0,240,255,0.15)] shadow-[0_20px_50px_rgba(0,240,255,0.1)] relative"
          >
            {/* Holographic scanning horizontal sweep bar */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-cyber-blue opacity-50 shadow-[0_0_8px_rgba(0,240,255,1)] animate-pulse pointer-events-none" />

            {/* Header section with active orb status */}
            <div className="p-4 border-b border-[rgba(0,240,255,0.08)] flex items-center justify-between bg-[rgba(6,6,12,0.6)]">
              <div className="flex items-center gap-3">
                {/* Simulated vocal sphere wave pulsing */}
                <div className="relative w-9 h-9 rounded-full bg-cyber-blue/10 flex items-center justify-center border border-cyber-blue/30">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyber-blue to-cyber-purple flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-cyber-green border-2 border-[#020205] rounded-full animate-ping" />
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-cyber-green border-2 border-[#020205] rounded-full" />
                </div>
                <div>
                  <div className="text-xs font-orbitron font-semibold text-cyber-blue tracking-wider">
                    {personality.name}
                  </div>
                  <div className="text-[9px] text-slate-400 font-mono">
                    {personality.desc}
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  playClick();
                  setIsOpen(false);
                }}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:border-white/20 text-slate-350 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Personality quick-switches */}
            <div className="px-4 py-2 border-b border-[rgba(0,240,255,0.05)] bg-[rgba(2,2,6,0.3)] flex gap-2 overflow-x-auto justify-start">
              {AI_PERSONALITIES.map((pers) => (
                <button
                  key={pers.id}
                  onClick={() => {
                    playClick();
                    setPersonality(pers);
                  }}
                  className={`text-[9px] font-orbitron px-2.5 py-1 rounded-md border flex items-center gap-1 transition-all cursor-pointer ${
                    personality.id === pers.id
                      ? "bg-cyber-blue/15 border-cyber-blue text-cyber-blue shadow-[0_0_8px_rgba(0,240,255,0.2)]"
                      : "border-white/5 bg-white/5 text-slate-400 hover:border-white/15"
                  }`}
                >
                  <span>{pers.icon}</span>
                  {pers.name.split("-")[0]}
                </button>
              ))}
            </div>

            {/* Scrollable messages core */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-4 bg-[rgba(3,3,8,0.25)] scroll-smooth"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                      msg.sender === "user"
                        ? "bg-cyber-purple/20 border border-cyber-purple/40 text-cyber-purple"
                        : "bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue"
                    }`}
                  >
                    {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <span>🤖</span>}
                  </div>
                  <div>
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[rgba(189,0,255,0.08)] border border-[rgba(189,0,255,0.15)] text-slate-100 rounded-tr-none"
                          : "bg-[rgba(0,240,255,0.05)] border border-[rgba(0,240,255,0.15)] text-slate-200 rounded-tl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div
                      className={`text-[9px] font-mono text-slate-500 mt-1 ${
                        msg.sender === "user" ? "text-right" : ""
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%]">
                  <div className="w-7 h-7 rounded-full bg-cyber-blue/15 border border-cyber-blue/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-cyber-blue animate-spin" />
                  </div>
                  <div className="bg-[rgba(0,240,255,0.03)] border border-[rgba(0,240,255,0.1)] p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Conversation presets triggers */}
            <div className="px-4 py-2 border-t border-[rgba(255,255,255,0.05)] bg-[rgba(6,6,15,0.4)] flex flex-col gap-1.5">
              <span className="text-[8px] font-orbitron text-slate-400 uppercase tracking-widest">
                Suggested Direct Inquiries
              </span>
              <div className="flex flex-col gap-1">
                {PRESETS.map((pst, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(pst)}
                    className="text-left text-[10px] text-cyber-blue/80 hover:text-cyber-blue bg-white/2 hover:bg-white/5 border border-white/5 rounded-lg px-2.5 py-1.5 transition-all text-ellipsis overflow-hidden whitespace-nowrap cursor-pointer"
                  >
                    {pst}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Input fields */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputVal);
              }}
              className="p-3 border-t border-[rgba(0,240,255,0.08)] bg-[rgba(6,6,12,0.85)] flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                  isVoiceActive
                    ? "bg-cyber-green border-cyber-green text-black animate-pulse"
                    : "bg-white/5 border-white/10 hover:border-cyber-blue/40 text-slate-350 hover:text-cyber-blue"
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder={isVoiceActive ? "Transcribing vocal wave..." : "Compose destination inquiry..."}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                disabled={isVoiceActive}
                className="flex-1 bg-white/5 border border-white/10 hover:border-white/20 focus:border-cyber-blue/50 focus:outline-none rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 font-sans transition-all"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-cyber-blue hover:bg-cyber-blue/90 text-black flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.4)] cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        ) : (
          /* Pulsing futuristic AI floating orb trigger */
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.08 }}
            onClick={() => {
              playClick();
              setIsOpen(true);
            }}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyber-blue to-cyber-purple p-[1px] shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(189,0,255,0.7)] cursor-pointer flex items-center justify-center relative animate-float group"
          >
            {/* Pulsing visual halo */}
            <div className="absolute inset-0 rounded-full border border-cyber-blue/40 animate-ping opacity-60 pointer-events-none" />
            
            <div className="w-full h-full rounded-full bg-[#020205] flex items-center justify-center relative overflow-hidden">
              {/* Spinning particle grid */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.15)_1px,transparent_1px)] bg-[size:8px_8px] animate-[pulse_4s_infinite]" />
              
              <Bot className="w-6 h-6 text-cyber-blue group-hover:text-white transition-colors duration-300" />
            </div>
            
            {/* Mic voice visual wave simulation bar overlay when hover */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[rgba(6,6,12,0.9)] border border-cyber-blue/30 text-[9px] font-orbitron px-2 py-0.5 rounded-md text-cyber-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
              CONCIERGE ON CALL
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
