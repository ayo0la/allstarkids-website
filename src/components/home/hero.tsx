import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="on-royal bg-royal text-white">
      <div className="wrap grid items-end gap-0 pt-[14px] md:grid-cols-[1fr_380px] md:gap-10 md:pt-[26px]">
        <div className="min-w-0">
          <h1
            aria-label="Open 6:00 AM to 6:30 PM"
            className="display text-[88px] md:text-[clamp(64px,12.2vw,150px)]"
          >
            <span aria-hidden="true" className="clock-line">
              6:00<small className="ml-[0.15em] text-[0.3em] font-bold tracking-[0.02em] [font-stretch:100%]">AM</small>
            </span>
            <span aria-hidden="true" className="clock-line clock-line-2 text-star">
              6:30<small className="ml-[0.15em] text-[0.3em] font-bold tracking-[0.02em] [font-stretch:100%]">PM</small>
            </span>
          </h1>
          <p className="mt-[22px] mb-[10px] max-w-[24ch] text-[clamp(22px,2.5vw,30px)] leading-[1.2] font-bold text-balance">
            Open before your shift starts. Still here when it ends.
          </p>
          <p className="text-on-royal mb-[26px] max-w-[46ch] text-[17px]">
            Childcare and Georgia Pre-K for ages 12 weeks to 12 years, on Covington Highway in
            Decatur. Monday to Friday.
          </p>
          <div className="flex flex-wrap gap-3 pb-[26px] md:pb-10">
            <Link href="/contact?intent=visit" className="btn btn-star">
              Book a visit
            </Link>
            <Link href="/enroll" className="btn btn-ghost">
              Start enrollment
            </Link>
          </div>
        </div>
        <figure className="relative z-10 mx-10 -mb-10 min-w-0 self-end md:mx-0 md:-mb-14">
          <Image
            src="/classrooms/bus.webp"
            alt="An All Star Kids Academy bus"
            width={380}
            height={507}
            priority
            sizes="(min-width: 768px) 380px, 100vw"
            className="block aspect-[3/4] h-auto w-full max-w-full rounded-[190px_190px_8px_8px] border-[6px] border-star object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
