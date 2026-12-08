import Link from "next/link";
import { school } from "@/data/school";
import { formatTime } from "@/lib/school-day";

export default function Visit() {
  const { address } = school;
  return (
    <section className="on-royal bg-royal-deep text-white">
      <div className="wrap py-14 md:py-16">
        <h2 className="display text-[clamp(40px,8vw,72px)] [font-stretch:80%]">Come and see us</h2>
        <p className="mt-6 text-[19px]">
          <a href={school.mapUrl} className="font-bold underline underline-offset-4">
            {address.street}, {address.city}, {address.state} {address.zip}
          </a>
        </p>
        <p className="text-on-royal mt-2 text-[17px]">
          Monday to Friday, {formatTime(school.opens)} to {formatTime(school.closes)}
        </p>
        <p className="mt-5">
          <a href={school.phone.href} className="display inline-block text-[40px]">
            {school.phone.display}
          </a>
        </p>
        <Link href="/contact?intent=visit" className="btn btn-star mt-6">
          Book a visit
        </Link>
      </div>
    </section>
  );
}
