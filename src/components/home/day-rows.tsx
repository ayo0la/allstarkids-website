"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { DaySlot } from "@/data/school";
import { formatTime, getDayStatus } from "@/lib/school-day";

function currentTime(): string | null {
  const status = getDayStatus(new Date());
  return status.state === "open" ? status.slot?.time ?? null : null;
}

/** The day's rows. After mount, the row for the current part of the day is marked. */
export default function DayRows({ schedule }: { schedule: DaySlot[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    setCurrent(currentTime());
    const id = setInterval(() => setCurrent(currentTime()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <ol className="max-w-[760px]">
      {schedule.map((slot) => {
        const isNow = slot.time === current;
        return (
          <li
            key={slot.time}
            aria-current={isNow ? "time" : undefined}
            className={`rule grid grid-cols-[92px_minmax(0,1fr)] items-center gap-x-3.5 py-3.5 sm:grid-cols-[130px_minmax(0,1fr)_150px] sm:gap-x-6 ${
              isNow ? "bg-star/25" : ""
            }`}
          >
            <time
              dateTime={slot.time}
              className={`display text-[24px] whitespace-nowrap sm:text-[30px] ${isNow ? "pl-2 text-ink" : "text-royal"}`}
            >
              {formatTime(slot.time)}
            </time>
            <div className="min-w-0 pr-2">
              <strong className="block text-[19px] font-bold">
                {slot.title}
                {isNow && (
                  <span className="label ml-2 inline-block rounded bg-star px-1.5 py-0.5 align-middle text-ink">
                    Now
                  </span>
                )}
              </strong>
              <span className="text-[15px] text-ink-soft">{slot.detail}</span>
            </div>
            {slot.photo && (
              <Image
                src={slot.photo}
                alt={slot.photoAlt ?? ""}
                width={150}
                height={84}
                className="hidden h-[84px] w-[150px] max-w-full rounded-[6px] object-cover sm:block"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
