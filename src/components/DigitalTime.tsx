"use client";

import { useState, useEffect } from "react";

export default function DigitalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const torontoTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      }).format(new Date());
      setTime(torontoTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return <span>{time || "8:42 AM"}</span>;
}
