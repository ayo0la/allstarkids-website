import Image from "next/image";
import type { DaySlot } from "@/data/school";
import { formatTime } from "@/lib/school-day";
import NowMarker from "./now-marker";

export default function DayTimeline({ schedule }: { schedule: DaySlot[] }) {
  if (schedule.length === 0) return null;

  return (
    <section className="wrap pt-16 pb-9 md:pb-14 lg:pt-11" aria-labelledby="day-heading">
      <h2 id="day-heading" className="label mb-3">
        A day at All Star
      </h2>
      <NowMarker />
      <ol className="max-w-[760px]">
        {schedule.map((slot) => (
          <li
            key={slot.time}
            className="rule grid grid-cols-[92px_minmax(0,1fr)] items-center gap-x-3.5 py-3.5 sm:grid-cols-[130px_minmax(0,1fr)_150px] sm:gap-x-6"
          >
            <time
              dateTime={slot.time}
              className="display text-[24px] whitespace-nowrap text-royal sm:text-[30px]"
            >
              {formatTime(slot.time)}
            </time>
            <div className="min-w-0">
              <strong className="block text-[19px] font-bold">{slot.title}</strong>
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
        ))}
      </ol>
      <p className="rule max-w-[760px] pt-3.5 text-[15px] text-ink-soft">
        Closed weekends and public holidays.
      </p>
    </section>
  );
}
