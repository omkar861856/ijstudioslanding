"use client";

import { useEffect, useState } from "react";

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
  const [maskId, setMaskId] = useState("");

  useEffect(() => {
    setMaskId(`video-mask-${Math.random().toString(36).substr(2, 9)}`);
  }, []);

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center overflow-hidden" 
      style={{ backgroundColor }}
    >
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ visibility: "hidden" }}>
        <defs>
          <mask id={maskId}>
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
      {maskId && (
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            mask: `url(#${maskId})`,
            WebkitMask: `url(#${maskId})`,
          }}
        />
      )}
    </div>
  );
}
