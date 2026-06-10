"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useSound } from "./SoundSystem";

// ── Silence THREE.Clock deprecation from @react-three/fiber v9 ───────────────
// R3F v9 uses THREE.Clock internally. three@0.184+ deprecated it with a warning.
// The Clock still works correctly — we only suppress the deprecation message
// until R3F v10 (stable) ships with THREE.Timer support.
if (typeof window !== "undefined") {
  const _origWarn = console.warn.bind(console);
  console.warn = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("THREE.Clock")) return;
    _origWarn(...args);
  };
}
// ─────────────────────────────────────────────────────────────────────────────

// Interface for Airports
export interface Airport {
  id: string;
  name: string;
  code: string;
  lat: number;
  lng: number;
  color: string;
}

// Predefined iconic futuristic airports / transport portals
export const AIRPORTS: Airport[] = [
  { id: "1", name: "Neo-New York Portal", code: "NNY", lat: 40.7128, lng: -74.006, color: "#00f0ff" },
  { id: "2", name: "London Quantum Terminal", code: "LQT", lat: 51.5074, lng: -0.1278, color: "#bd00ff" },
  { id: "3", name: "Neo-Tokyo Cloud Capsule", code: "NTC", lat: 35.6762, lng: 139.6503, color: "#39ff14" },
  { id: "4", name: "Sydney Hyper-Port", code: "SHP", lat: -33.8688, lng: 151.2093, color: "#00f0ff" },
  { id: "5", name: "Dubai Hyperloop Core", code: "DHC", lat: 25.2048, lng: 55.2708, color: "#ffb800" },
  { id: "6", name: "Paris Anti-Grav Port", code: "PAG", lat: 48.8566, lng: 2.3522, color: "#bd00ff" },
];

const GLOBE_RADIUS = 2.5;

// Convert Lat/Lng to 3D Cartesian coordinates
function getCartesian(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.sin(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.cos(theta);

  return new THREE.Vector3(x, y, z);
}

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Procedural Holographic Dot Globe Mesh
function HologramSphere() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate spherical dot coordinates representing high-tech cyber coordinates
  const [positions, colors] = useMemo(() => {
    const dotsCount = 2800;
    const pos = new Float32Array(dotsCount * 3);
    const cols = new Float32Array(dotsCount * 3);

    for (let i = 0; i < dotsCount; i++) {
      const u = pseudoRandom(i * 2 + 1);
      const v = pseudoRandom(i * 2 + 2);
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      const x = GLOBE_RADIUS * Math.sin(phi) * Math.cos(theta);
      const y = GLOBE_RADIUS * Math.sin(phi) * Math.sin(theta);
      const z = GLOBE_RADIUS * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Color variation based on height to resemble earth's layers/auroras
      const mixRatio = (y + GLOBE_RADIUS) / (2 * GLOBE_RADIUS);
      const r = mixRatio * 0.4;
      const g = (1 - mixRatio) * 0.7 + 0.3;
      const b = 1.0;

      cols[i * 3] = r;
      cols[i * 3 + 1] = g;
      cols[i * 3 + 2] = b;
    }

    return [pos, cols];
  }, []);

  // Spin globe slowly
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.02) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Glowing Pulse Airport hotspots
interface AirportPinProps {
  airport: Airport;
  onSelect: (airport: Airport) => void;
  isSelected: boolean;
}

function AirportPin({ airport, onSelect, isSelected }: AirportPinProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { playHover, playClick } = useSound();
  
  const position = useMemo(() => {
    return getCartesian(airport.lat, airport.lng, GLOBE_RADIUS);
  }, [airport]);

  // Pulse animation using sine waves
  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 8) * 0.25;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
          playHover();
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "default";
        }}
        onClick={(e) => {
          e.stopPropagation();
          playClick();
          onSelect(airport);
        }}
      >
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial
          color={isSelected ? "#39ff14" : airport.color}
          transparent
          opacity={0.8}
        />
      </mesh>
      {/* Dynamic atmospheric outer pulse ring */}
      <mesh>
        <ringGeometry args={[0.12, 0.16, 16]} />
        <meshBasicMaterial
          color={airport.color}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// Bezier Curve Arched flight paths with moving particle light trails
interface FlightArcProps {
  from: Airport;
  to: Airport;
}

function FlightArc({ from, to }: FlightArcProps) {
  const lineRef = useRef<THREE.Line>(null);
  const particleRef = useRef<THREE.Mesh>(null);

  const [curve, points] = useMemo(() => {
    const p1 = getCartesian(from.lat, from.lng, GLOBE_RADIUS);
    const p2 = getCartesian(to.lat, to.lng, GLOBE_RADIUS);

    // Calculate midpoint arched outward from the globe
    const midPoint = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
    const distance = p1.distanceTo(p2);
    
    // Arch multiplier - higher arch for longer distances
    const archRadius = GLOBE_RADIUS + distance * 0.35;
    midPoint.normalize().multiplyScalar(archRadius);

    const bezier = new THREE.QuadraticBezierCurve3(p1, midPoint, p2);
    const pts = bezier.getPoints(50);
    return [bezier, pts];
  }, [from, to]);

  // Animate the light trail particle along the bezier flight path curve
  useFrame((state) => {
    if (particleRef.current) {
      const t = (state.clock.getElapsedTime() * 0.35) % 1;
      const pos = curve.getPointAt(t);
      particleRef.current.position.copy(pos);
    }
  });

  return (
    <group>
      {/* Animated curve line */}
      <line ref={lineRef as unknown as React.Ref<SVGLineElement>}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(points.flatMap(p => [p.x, p.y, p.z])), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.35}
          linewidth={1}
        />
      </line>

      {/* Pulsing light particle trail along flight route */}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial
          color="#39ff14"
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}

// Glowing outer shell atmosphere
function AtmosphericGlow() {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS * 1.04, 32, 32]} />
      <meshBasicMaterial
        color="#00f0ff"
        transparent
        opacity={0.065}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

// Inner glowing purple wireframe meridian lines
function WireframeGlobe() {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS * 0.99, 18, 18]} />
      <meshBasicMaterial
        color="#bd00ff"
        wireframe
        transparent
        opacity={0.08}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// Expanding concentric radar sweep wave
function RadarWave({ position, color = "#00f0ff" }: { position: THREE.Vector3; color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.lookAt(new THREE.Vector3(0, 0, 0));
    }
  }, [position]);

  useFrame((state) => {
    if (meshRef.current) {
      const t = (state.clock.getElapsedTime() * 1.2) % 1;
      const scale = 0.1 + t * 2.2;
      meshRef.current.scale.set(scale, scale, 1);
      
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      if (mat) {
        mat.opacity = (1 - t) * 0.45;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position.clone().multiplyScalar(1.02)}>
      <ringGeometry args={[0.08, 0.15, 32]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.4}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// Smooth camera panning and zooming controller
function CameraController({
  selectedAirport,
  destinationAirport,
}: {
  selectedAirport: Airport | null;
  destinationAirport: Airport | null;
}) {
  const { camera } = useThree();
  const lastTargetId = useRef<string | null>(null);
  const panFramesLeft = useRef<number>(0);

  useFrame(() => {
    const targetNode = destinationAirport || selectedAirport;
    if (targetNode) {
      if (lastTargetId.current !== targetNode.id) {
        lastTargetId.current = targetNode.id;
        panFramesLeft.current = 65; // Smooth camera drift over ~1 second
      }

      if (panFramesLeft.current > 0) {
        const targetPos = getCartesian(targetNode.lat, targetNode.lng, GLOBE_RADIUS + 2.4);
        camera.position.lerp(targetPos, 0.065);
        panFramesLeft.current -= 1;
      }
    }
  });

  return null;
}

interface Globe3DProps {
  selectedAirport: Airport | null;
  onSelectAirport: (airport: Airport) => void;
  destinationAirport: Airport | null;
}

export default function Globe3D({
  selectedAirport,
  onSelectAirport,
  destinationAirport,
}: Globe3DProps) {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px] relative rounded-3xl overflow-hidden glass-panel border border-[rgba(0,240,255,0.1)] shadow-[0_0_50px_rgba(0,240,255,0.05)] bg-[rgba(2,2,8,0.3)]">
      
      {/* High-tech tactical UI overlays on corners of the 3D sphere */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <div className="text-[10px] font-orbitron font-semibold text-cyber-blue flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyber-blue animate-ping" />
          3D TELEMETRY ENGINE V3.05
        </div>
        <div className="text-[9px] font-mono text-slate-400 mt-1 uppercase">
          Orbiting: {selectedAirport ? selectedAirport.name : "None (Static Scan)"}
        </div>
      </div>

      <div className="absolute top-6 right-6 z-10 pointer-events-none text-right">
        <div className="text-[10px] font-orbitron font-semibold text-cyber-purple">
          ORBITAL ANGLE: LOCK_105
        </div>
        <div className="text-[9px] font-mono text-slate-400 mt-1">
          GRID RESOLUTION: 2800D_PTS
        </div>
      </div>

      <div className="absolute bottom-6 left-6 z-10 pointer-events-none font-mono text-[9px] text-slate-400 max-w-[200px]">
        {destinationAirport ? (
          <div className="bg-[rgba(57,255,20,0.1)] px-3 py-1.5 rounded-lg border border-[rgba(57,255,20,0.2)] text-cyber-green animate-pulse">
            ROUTE LOCKED: {selectedAirport?.code} → {destinationAirport?.code}
          </div>
        ) : (
          "DRAG TO ROTATE GLOBE / CLICK PORTALS TO ROUTE"
        )}
      </div>

      <Canvas camera={{ position: [0, 0, 5.5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        
        {/* Cinematic camera panning */}
        <CameraController selectedAirport={selectedAirport} destinationAirport={destinationAirport} />

        {/* 3D layers representing earth layers */}
        <HologramSphere />
        <WireframeGlobe />
        <AtmosphericGlow />

        {/* Outer orbital wireframe aura ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[GLOBE_RADIUS * 1.05, 0.005, 8, 64]} />
          <meshBasicMaterial color="#bd00ff" transparent opacity={0.15} />
        </mesh>

        {/* Radar wave pulses on selected nodes */}
        {selectedAirport && (
          <RadarWave
            position={getCartesian(selectedAirport.lat, selectedAirport.lng, GLOBE_RADIUS)}
            color="#00f0ff"
          />
        )}
        {destinationAirport && (
          <RadarWave
            position={getCartesian(destinationAirport.lat, destinationAirport.lng, GLOBE_RADIUS)}
            color="#39ff14"
          />
        )}

        {/* Rendering all airport pins */}
        {AIRPORTS.map((airport) => (
          <AirportPin
            key={airport.id}
            airport={airport}
            onSelect={onSelectAirport}
            isSelected={selectedAirport?.id === airport.id || destinationAirport?.id === airport.id}
          />
        ))}

        {/* Flight path curve connection */}
        {selectedAirport && destinationAirport && (
          <FlightArc from={selectedAirport} to={destinationAirport} />
        )}

        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxDistance={8}
          minDistance={3.5}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
}
