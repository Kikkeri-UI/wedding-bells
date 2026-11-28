"use client";

import { useEffect, useState } from "react";
import {
  getCountdownParts,
  type CountdownParts,
  wedding,
} from "@/lib/wedding";
import { cn } from "@/lib/utils";

const empty: CountdownParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  totalMs: 0,
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

type CountdownProps = {
  className?: string;
  noteClassName?: string;
};

export function Countdown({ className, noteClassName }: CountdownProps) {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const tick = () =>
      setParts(getCountdownParts(wedding.engagement.isoStart));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const shown = parts ?? empty;
  const cells = [
    { label: "Days", value: String(shown.days) },
    { label: "Hours", value: pad(shown.hours) },
    { label: "Minutes", value: pad(shown.minutes) },
    { label: "Seconds", value: pad(shown.seconds) },
  ];

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div
        className="flex flex-wrap justify-center gap-3 sm:gap-4"
        aria-live="polite"
        aria-atomic="true"
      >
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="min-w-[4.5rem] border border-blush bg-petal px-3 py-3 sm:min-w-[4.75rem]"
          >
            <p className="font-serif text-3xl font-medium leading-none text-rosewood tabular-nums sm:text-4xl">
              {parts ? cell.value : "—"}
            </p>
            <p className="mt-1.5 font-sans text-[10px] tracking-[0.16em] uppercase text-dust">
              {cell.label}
            </p>
          </div>
        ))}
      </div>
      <p
        className={cn(
          "font-serif text-xl italic text-rosewood sm:text-2xl",
          noteClassName,
        )}
      >
        {wedding.copy.countdownNote}
      </p>
    </div>
  );
}
