"use client";

import { useEffect, useState, useCallback, startTransition, useMemo, useRef } from "react";

interface Heading {
  id: string;
  text: string;
  level: number;
  element: HTMLElement;
}

interface TableOfContentsProps {
  scrollOffset?: number;
}

export default function TableOfContents({ scrollOffset = 100 }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const headingElements = document.querySelectorAll("h1, h2, h3");
    const items: Heading[] = [];
    
    headingElements.forEach((element, index) => {
      const htmlElement = element as HTMLElement;
      let id = htmlElement.id;
      if (!id) {
        id = `heading-${index}-${htmlElement.textContent?.toLowerCase().replace(/\s+/g, "-")}`;
        htmlElement.id = id;
      }
      items.push({
        id,
        text: htmlElement.textContent || "",
        level: parseInt(htmlElement.tagName.replace("H", "")),
        element: htmlElement
      });
    });
    setHeadings(items);
  }, []);

  useEffect(() => {
    const observerCallback = () => {
      const targetY = scrollOffset + 50;
      let closestHeading: Heading | null = null;
      let closestDistance = Infinity;

      for (const heading of headings) {
        if (heading.element) {
          const rect = heading.element.getBoundingClientRect();
          const headingY = rect.top;
          const distance = Math.abs(headingY - targetY);

          if (headingY <= targetY && distance < closestDistance) {
            closestDistance = distance;
            closestHeading = heading;
          }
        }
      }

      if (closestHeading) {
        setActiveId(closestHeading.id);
      }
    };

    window.addEventListener("scroll", observerCallback, { passive: true });
    observerCallback();
    return () => window.removeEventListener("scroll", observerCallback);
  }, [headings, scrollOffset]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const y = element.getBoundingClientRect().top + window.pageYOffset - scrollOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
    setActiveId(id);
  };

  if (headings.length === 0) return null;

  return (
    <nav className="sticky top-32 p-8 bg-[#080808] rounded-[32px] border border-white/5 h-fit max-w-[300px] hidden lg:block">
      <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-8 flex items-center gap-4">
        <span className="w-8 h-px bg-primary"></span>
        CONTENTS
      </div>
      <ul className="flex flex-col gap-4">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li 
              key={heading.id}
              style={{ paddingLeft: `${(heading.level - 1) * 16}px` }}
            >
              <button
                onClick={() => handleClick(heading.id)}
                className={`text-left text-xs transition-all hover:text-primary ${isActive ? 'text-primary font-bold border-l-2 border-primary pl-4' : 'text-white/40 border-l border-white/10 pl-4'}`}
              >
                {heading.text}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
