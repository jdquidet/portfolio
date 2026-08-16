"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setTime(now.toLocaleTimeString("en-US", options))
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-(--border-grid) grid grid-cols-1 md:grid-cols-2 font-mono text-xs uppercase tracking-wider">
      {/* Identity Tag */}
      <div className="p-4 md:p-5 border-b md:border-b-0 md:border-r border-(--border-grid) flex items-center gap-2 text-(--text-muted)">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>OPEN FOR FULL-TIME ROLES</span>
      </div>

      {/* Live Clock */}
      <div className="p-4 md:p-5 flex items-center justify-between text-(--text-muted)">
        <span>TAGUIG, PH</span>
        <span className="font-semibold text-(--text-primary)">
          {time ? `${time} PHT` : "00:00:00 PHT"}
        </span>
      </div>
    </header>
  )
}
