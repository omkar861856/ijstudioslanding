"use client";

import React, { FC } from "react";

interface TextVideoMaskProps {
  text?: string;
  videoSrc?: string;
  fontSize?: string;
  fontWeight?: number | string;
  fontFamily?: string;
  backgroundColor?: string;
}

export default function TextVideoMask({
  text = "IJ STUDIOS",
  videoSrc = "/ijlandingtextvideo/Video-512.mp4",
  fontSize = "12vw",
  fontWeight = 900,
  fontFamily = "Inter, sans-serif",
  backgroundColor = "transparent",
}: TextVideoMaskProps) {
  return (
    <div 
      className="relative w-full h-full flex items-center justify-center overflow-hidden" 
      style={{ backgroundColor }}
    >
      <svg className="absolute w-full h-full opacity-0 pointer-events-none">
        <defs>
          <mask id="hero-text-mask" maskUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="black" />
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              style={{
                fontSize: fontSize,
                fontFamily: fontFamily,
                fontWeight: fontWeight,
                letterSpacing: "-0.05em",
                lineHeight: "1",
                textTransform: "uppercase",
              }}
            >
              {text}
            </text>
          </mask>
        </defs>
      </svg>
      <video
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          maskImage: "url(#hero-text-mask)",
          WebkitMaskImage: "url(#hero-text-mask)",
        } as React.CSSProperties}
      />
    </div>
  );
}
