import type { DaySlot } from "@/data/school";
import DayRows from "./day-rows";
import NowMarker from "./now-marker";

export default function DayTimeline({ schedule }: { schedule: DaySlot[] }) {
  if (schedule.length === 0) return null;

  return (
    <section className="wrap pt-16 pb-9 md:pb-14 lg:pt-11" aria-labelledby="day-heading">
      <h2 id="day-heading" className="label mb-3">
        A day at All Star
      </h2>
      <NowMarker />
      <DayRows schedule={schedule} />
      <p className="rule max-w-[760px] pt-3.5 text-[15px] text-ink-soft">
        Times vary a little by classroom. Closed weekends and public holidays.
      </p>
    </section>
  );
}
