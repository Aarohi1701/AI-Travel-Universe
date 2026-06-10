"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";

interface SoundContextProps {
  isMuted: boolean;
  toggleMute: () => void;
  playClick: () => void;
  playHover: () => void;
  playSuccess: () => void;
  startScan: () => void;
  stopScan: () => void;
  toggleAmbient: () => void;
  isAmbientPlaying: boolean;
}

const SoundContext = createContext<SoundContextProps | undefined>(undefined);

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within a SoundProvider");
  }
  return context;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(true); // Default to muted for policy compliance
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Ambient Sound Nodes
  const ambientGainRef = useRef<GainNode | null>(null);
  const ambientOscsRef = useRef<OscillatorNode[]>([]);
  
  // Scanning sound Nodes
  const scanGainRef = useRef<GainNode | null>(null);
  const scanOscRef = useRef<OscillatorNode | null>(null);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  const toggleMute = () => {
    initAudio();
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    
    if (newMuted) {
      // Mute ambient sound
      if (ambientGainRef.current) {
        ambientGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current!.currentTime, 0.1);
      }
      setIsAmbientPlaying(false);
    } else {
      // Unmuted - let's spin up ambient sound if requested
      if (isAmbientPlaying && ambientGainRef.current) {
        ambientGainRef.current.gain.setTargetAtTime(0.06, audioCtxRef.current!.currentTime, 0.3);
      }
    }
  };

  // Synthesize Click Sound
  const playClick = () => {
    if (isMuted) return;
    initAudio();
    const ctx = audioCtxRef.current!;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.08);
    
    gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  };

  // Synthesize Cyber Hover Ping
  const playHover = () => {
    if (isMuted) return;
    initAudio();
    const ctx = audioCtxRef.current!;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(2400, ctx.currentTime);
    osc.frequency.setValueAtTime(2800, ctx.currentTime + 0.02);
    
    gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  };

  // Synthesize Cinematic Success Ascent
  const playSuccess = () => {
    if (isMuted) return;
    initAudio();
    const ctx = audioCtxRef.current!;
    const now = ctx.currentTime;
    
    const chords = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Perfect C Major Ascent)
    
    chords.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const delay = idx * 0.09;
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + delay);
      
      gainNode.gain.setValueAtTime(0.0, now + delay);
      gainNode.gain.linearRampToValueAtTime(0.08, now + delay + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.4);
      
      osc.start(now + delay);
      osc.stop(now + delay + 0.45);
    });
  };

  // Start continuous dynamic scanning wave
  const startScan = () => {
    if (isMuted) return;
    initAudio();
    const ctx = audioCtxRef.current!;
    
    if (scanOscRef.current) return; // Already scanning
    
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gainNode = ctx.createGain();
    
    lfoGain.gain.setValueAtTime(60, ctx.currentTime); // sweep range +/- 60Hz
    lfo.frequency.setValueAtTime(3, ctx.currentTime); // 3Hz pulse
    
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, ctx.currentTime); // Base frequency 220Hz
    
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    gainNode.gain.setValueAtTime(0.0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.2);
    
    lfo.start();
    osc.start();
    
    scanOscRef.current = osc;
    scanGainRef.current = gainNode;
  };

  const stopScan = () => {
    if (!scanOscRef.current || !scanGainRef.current) return;
    const ctx = audioCtxRef.current!;
    const gainNode = scanGainRef.current;
    const osc = scanOscRef.current;
    
    gainNode.gain.setTargetAtTime(0.0, ctx.currentTime, 0.1);
    
    setTimeout(() => {
      try {
        osc.stop();
      } catch {}
      scanOscRef.current = null;
      scanGainRef.current = null;
    }, 200);
  };

  // Toggle synthesized low-frequency ambient pad
  const toggleAmbient = () => {
    initAudio();
    const ctx = audioCtxRef.current!;
    const now = ctx.currentTime;
    
    if (isAmbientPlaying) {
      // Fade out
      if (ambientGainRef.current) {
        ambientGainRef.current.gain.setTargetAtTime(0.0, now, 0.5);
      }
      setIsAmbientPlaying(false);
    } else {
      // Fade in / Startup if nodes don't exist
      if (ambientOscsRef.current.length === 0) {
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.0, now);
        gainNode.connect(ctx.destination);
        ambientGainRef.current = gainNode;
        
        // Deep synth drone layers: 55Hz (A1), 110Hz (A2), 165Hz (E3)
        const freqs = [55, 110, 165];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = idx === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(freq, now);
          
          // Slight detune for organic phasing warmth
          osc.detune.setValueAtTime(idx * 4 - 4, now);
          
          osc.connect(gainNode);
          osc.start();
          ambientOscsRef.current.push(osc);
        });
      }
      
      const targetVolume = isMuted ? 0.0 : 0.05;
      ambientGainRef.current!.gain.setTargetAtTime(targetVolume, now, 1.0);
      setIsAmbientPlaying(true);
    }
  };

  // Cleanup audio nodes on unmount
  useEffect(() => {
    const currentOscs = ambientOscsRef.current;
    const currentScan = scanOscRef.current;
    const currentCtx = audioCtxRef.current;
    return () => {
      currentOscs.forEach((osc) => {
        try {
          osc.stop();
        } catch {}
      });
      if (currentScan) {
        try {
          currentScan.stop();
        } catch {}
      }
      if (currentCtx) {
        currentCtx.close();
      }
    };
  }, []);

  return (
    <SoundContext.Provider
      value={{
        isMuted,
        toggleMute,
        playClick,
        playHover,
        playSuccess,
        startScan,
        stopScan,
        toggleAmbient,
        isAmbientPlaying,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}
