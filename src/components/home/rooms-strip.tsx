import Link from "next/link";
import { rooms } from "@/data/rooms";
import RoomTag from "@/components/room-tag";

export default function RoomsStrip() {
  return (
    <section className="rule">
      <div className="wrap pb-12 pt-10 md:pb-16">
        <h2 className="label mb-5">Seven rooms, by age</h2>
        <ul>
          {rooms.map((room) => (
            <li
              key={room.id}
              className="rule grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-3.5 md:grid-cols-[200px_160px_minmax(0,1fr)_auto] md:gap-x-6"
            >
              <div className="min-w-0 md:contents">
                <span id={`room-${room.id}`} className="block min-w-0 md:self-center">
                  <RoomTag color={room.color}>{room.name}</RoomTag>
                </span>
                <span
                  className={`block min-w-0 text-[15px] text-ink-soft md:mt-0 ${room.ages ? "mt-1.5" : ""}`}
                >
                  {room.ages}
                </span>
              </div>
              <p className="hidden min-w-0 text-[15px] text-ink-soft md:block">{room.description}</p>
              <Link
                href={`/programs#${room.id}`}
                aria-describedby={`room-${room.id}`}
                className="justify-self-end whitespace-nowrap text-[15px] font-bold text-royal underline underline-offset-4"
              >
                See the room
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
