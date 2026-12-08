import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/data/rooms";
import { programs } from "@/data/programs";
import PageHeader from "@/components/page-header";

export const metadata = {
  title: "Rooms and programs | All Star Kids Academy",
  description:
    "Seven classrooms for ages 12 weeks to 12 years, plus Georgia Pre-K, after school and summer camp.",
};

export default function ProgramsPage() {
  return (
    <main>
      <PageHeader
        title="The rooms"
        lede="Seven classrooms, each for one age group. Here is what each one looks like."
      />

      {rooms.map((room, i) => (
        <section key={room.id} id={room.id} className="rule scroll-mt-6">
          <div className="wrap grid items-center gap-6 py-10 md:grid-cols-2 md:gap-12 md:py-14">
            <div
              className={`relative aspect-[4/3] w-full max-w-full overflow-hidden rounded-[8px] ${
                i % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              <Image
                src={room.photo}
                alt={`The ${room.name}`}
                fill
                priority={i === 0}
                sizes="(max-width: 767px) 100vw, 540px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 break-words">
              <span
                aria-hidden="true"
                className="mb-3.5 block h-[10px] w-12 rounded-[3px]"
                style={{ backgroundColor: room.color }}
              />
              <h2 className="text-[40px] font-extrabold leading-[1.05]">{room.name}</h2>
              {room.ages && (
                <p data-ages className="display mt-3 text-[24px] text-royal">
                  {room.ages}
                </p>
              )}
              <p className="prose-measure mt-4 text-[17px] text-ink-soft">{room.description}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="rule">
        <div className="wrap py-10 md:py-14">
          <h2 className="label mb-5">Programs</h2>
          <ul className="max-w-[760px]">
            {programs.map((p) => (
              <li key={p.id} id={p.id} className="rule scroll-mt-6 py-5">
                <h3 className="text-[22px] font-extrabold leading-tight">{p.name}</h3>
                {p.ages && <p className="mt-1 text-[15px] font-bold text-royal">{p.ages}</p>}
                <p className="prose-measure mt-2 text-[17px] text-ink-soft">{p.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rule">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-4 py-10 md:py-14">
          <Link href="/contact?intent=visit" className="btn btn-ink">
            Book a visit
          </Link>
          <Link href="/enroll" className="text-[17px] font-bold text-royal underline underline-offset-4">
            Start enrollment
          </Link>
        </div>
      </section>
    </main>
  );
}
