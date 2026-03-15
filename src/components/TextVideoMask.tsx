"use client";

import React, { FC, useId, useEffect, useState } from "react";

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
  const id = useId();
  const maskId = `mask-${id.replace(/:/g, "")}`;
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center overflow-hidden" 
      style={{ backgroundColor }}
    >
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none" 
        aria-hidden="true"
        style={{ width: 0, height: 0, position: 'absolute' }}
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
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
      {isClient && (
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            maskImage: `url(#${maskId})`,
            WebkitMaskImage: `url(#${maskId})`,
          } as React.CSSProperties}
        />
      )}
    </div>
  );
}
