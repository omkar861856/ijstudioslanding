"use client";

import { useEffect, useState, useCallback, useRef, useMemo, startTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SPRING_CONFIG = { stiffness: 180, damping: 26, mass: 1 };

const ASPECT_RATIOS = {
  "9:16": 0.5625,
  "2:3": 0.6667,
  "3:4": 0.75,
  "1:1": 1,
  "4:3": 1.3333,
  "3:2": 1.5,
  "16:9": 1.7778,
};

function useContainerSize(ref: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        startTransition(() => {
          setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
        });
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return size;
}

const getResponsiveConfig = (containerWidth: number) => {
  const isMobile = containerWidth < 480;
  const isTablet = containerWidth >= 480 && containerWidth < 900;
  const cardWidth = isMobile
    ? Math.min(containerWidth * 0.7, 200)
    : isTablet
    ? Math.min(containerWidth * 0.35, 280)
    : Math.min(containerWidth * 0.2, 320);
  const cardSpacing = isMobile ? 60 : isTablet ? 120 : 180;
  const verticalOffset = isMobile ? 15 : isTablet ? 25 : 35;
  const scaleStep = isMobile ? 0.15 : isTablet ? 0.12 : 0.1;
  const rotationOffset = isMobile ? -8 : isTablet ? -12 : -15;
  const perspective = isMobile ? 1000 : isTablet ? 1500 : 2000;
  const brightnessStep = isMobile ? 0.15 : 0.1;
  const minHeight = isMobile ? 450 : isTablet ? 550 : 700;
  return {
    cardWidth,
    cardSpacing,
    verticalOffset,
    scaleStep,
    rotationOffset,
    perspective,
    brightnessStep,
    minHeight,
    isMobile,
    isTablet,
  };
};

const getPositionData = (index: number, activeIndex: number, totalCards: number, config: any) => {
  const relativePos = (index - activeIndex + totalCards) % totalCards - Math.floor(totalCards / 2);
  const adjustedPos =
    relativePos > totalCards / 2
      ? relativePos - totalCards
      : relativePos < -totalCards / 2
      ? relativePos + totalCards
      : relativePos;
  const absPos = Math.abs(adjustedPos);
  const baseZIndex = config.isMobile || config.isTablet ? 500 : 200;
  return {
    x: adjustedPos * config.cardSpacing,
    y: absPos * config.verticalOffset,
    scale: 1 - absPos * config.scaleStep,
    rotateY: adjustedPos * config.rotationOffset,
    opacity: 1,
    brightness: 1 - absPos * config.brightnessStep,
    zIndex: baseZIndex - absPos * 10,
    isCenter: adjustedPos === 0,
    relativePosition: adjustedPos,
  };
};

interface MediaItem {
  mediaType: "image" | "video";
  src: string;
  alt?: string;
}

interface ThreeDAxisCarouselProps {
  media: MediaItem[];
  aspectRatio?: keyof typeof ASPECT_RATIOS;
  autoPlay?: boolean;
  autoPlayIntervalSeconds?: number;
  primaryColor?: string;
}

export default function ThreeDAxisCarousel({
  media,
  aspectRatio = "9:16",
  autoPlay = true,
  autoPlayIntervalSeconds = 4,
  primaryColor = "#B8FF34",
}: ThreeDAxisCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const autoPlayRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const containerSize = useContainerSize(containerRef);
  const config = useMemo(() => getResponsiveConfig(containerSize.width || 1200), [containerSize.width]);
  const cardHeight = config.cardWidth / ASPECT_RATIOS[aspectRatio];

  const positions = useMemo(
    () => media.map((_, index) => getPositionData(index, activeIndex, media.length, config)),
    [activeIndex, media.length, config]
  );

  useEffect(() => {
    if (!isAutoPlaying || media.length === 0) return;
    autoPlayRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % media.length);
    }, autoPlayIntervalSeconds * 1000);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, media.length, autoPlayIntervalSeconds]);

  const goToNext = useCallback(() => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % media.length);
  }, [media.length]);

  const goToPrev = useCallback(() => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + media.length) % media.length);
  }, [media.length]);

  const handleDragEnd = (event: any, info: any) => {
    setIsDragging(false);
    const threshold = 50;
    if (Math.abs(info.offset.x) > threshold) {
      if (info.offset.x > 0) goToPrev();
      else goToNext();
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        minHeight: `${config.minHeight}px`,
        overflow: "hidden",
        backgroundColor: "transparent",
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: `${config.minHeight}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: `${config.perspective}px`,
          transformStyle: "preserve-3d",
          overflow: "visible",
        }}
      >
        {media.map((item, index) => {
          const position = positions[index];
          const isHovered = hoveredIndex === index;
          return (
            <motion.div
              key={index}
              drag={position.isCenter ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              onClick={() => {
                if (!isDragging && !position.isCenter) {
                  setActiveIndex(index);
                }
              }}
              onHoverStart={() => !config.isMobile && setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              animate={{
                x: position.x,
                y: isHovered ? position.y - 20 : position.y,
                scale: isHovered ? position.scale * 1.05 : position.scale,
                rotateY: position.rotateY,
                opacity: position.opacity,
                filter: `brightness(${position.brightness})`,
                zIndex: position.zIndex,
              }}
              transition={{ type: "spring", ...SPRING_CONFIG }}
              style={{
                position: "absolute",
                width: `${config.cardWidth}px`,
                height: `${cardHeight}px`,
                borderRadius: "24px",
                backgroundColor: "#000",
                cursor: position.isCenter ? "grab" : "pointer",
                backfaceVisibility: "hidden",
                overflow: "hidden",
                boxShadow: position.isCenter ? `0 20px 50px rgba(0,0,0,0.5)` : "none",
              }}
            >
              {item.mediaType === "video" ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.alt || ""}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
              {position.isCenter && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    border: `2px solid ${primaryColor}44`,
                    borderRadius: "24px",
                    pointerEvents: "none",
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
