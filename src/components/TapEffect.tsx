"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Wave {
  x: number;
  y: number;
  id: string;
  duration: number;
}

interface TapEffectProps {
  children: React.ReactNode;
  waveColor?: string;
  waveRadius?: number;
  duration?: number;
  className?: string;
}

export default function TapEffect({
  children,
  waveColor = "rgba(184, 255, 52, 0.3)",
  waveRadius = 100,
  duration = 0.6,
  className = "",
}: TapEffectProps) {
  const [waves, setWaves] = useState<Wave[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Math.random().toString(36).slice(2);

    setWaves((prev) => [...prev, { x, y, id, duration: duration * 1000 }]);
  }, [duration]);

  const removeWave = useCallback((id: string) => {
    setWaves((prev) => prev.filter((w) => w.id !== id));
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-pointer ${className}`}
      onClick={handleClick}
    >
      {children}
      <AnimatePresence>
        {waves.map((wave) => (
          <WaveItem
            key={wave.id}
            wave={wave}
            color={waveColor}
            radius={waveRadius}
            onComplete={() => removeWave(wave.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

function WaveItem({ 
  wave, 
  color, 
  radius, 
  onComplete 
}: { 
  wave: Wave; 
  color: string; 
  radius: number; 
  onComplete: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onComplete, wave.duration);
    return () => clearTimeout(timer);
  }, [wave.duration, onComplete]);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0.5 }}
      animate={{ scale: 2, opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: wave.duration / 1000, ease: "easeOut" }}
      style={{
        position: "absolute",
        left: wave.x - radius,
        top: wave.y - radius,
        width: radius * 2,
        height: radius * 2,
        borderRadius: "50%",
        backgroundColor: color,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
