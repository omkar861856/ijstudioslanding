"use client";

import React, { FC, useEffect, useState } from "react";

interface TextVideoMaskProps {
  text?: string;
  videoSrc?: string;
  fontSize?: string;
  fontWeight?: number | string;
  fontFamily?: string;
}

export default function TextVideoMask({
  text = "IJ STORIES",
  videoSrc = "/ijlandingtextvideo/Video-512.mp4",
  fontSize = "12vw",
  fontWeight = 900,
  fontFamily = "Inter, sans-serif",
}: TextVideoMaskProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black">
      {/* 1. The Video Layer (Bottom) */}
      {isClient && (
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* 2. The Text Mask Layer (Top) */}
      {/* 
          Using mix-blend-mode: multiply 
          Black + Video = Black
          White + Video = Video
      */}
      <div 
        className="absolute inset-0 flex items-center justify-center bg-black mix-blend-multiply pointer-events-none select-none z-10"
      >
        <h1 
          className="text-white uppercase font-black tracking-tighter leading-none text-center" 
          style={{ 
            fontSize, 
            fontFamily, 
            fontWeight,
            width: "100%",
            textAlign: "center"
          }}
        >
          {text}
        </h1>
      </div>

      {/* 3. Static Fallback for SSR / Initial Load */}
      {!isClient && (
        <h1 
          className="relative text-white uppercase font-black tracking-tighter leading-none text-center z-20" 
          style={{ fontSize, fontFamily, fontWeight }}
        >
          {text}
        </h1>
      )}
    </div>
  );
}
