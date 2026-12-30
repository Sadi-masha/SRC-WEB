"use client";

import { useEffect, useState } from "react";

export function OlympiadCountdown({ targetISO }: { targetISO: string }) {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const diff = new Date(targetISO).getTime() - Date.now();
      const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
      setDaysLeft(days);
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [targetISO]);

  return (
    <span className="font-mono-tabular text-[26px] font-semibold text-ink sm:text-[28px]">
      {daysLeft === null ? "--" : daysLeft}
    </span>
  );
}
