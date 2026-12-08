import Image from "next/image";
import Link from "next/link";
import { school } from "@/data/school";
import { formatTime } from "@/lib/school-day";
import PageHeader from "@/components/page-header";

export const metadata = {
  title: "Our story | All Star Kids Academy",
  description:
    "All Star Kids Academy is a licensed childcare center and approved Georgia Pre-K provider at 4518 Covington Hwy in Decatur.",
};

const photos = [
  { src: "/classrooms/pre-k-room.webp", caption: "The Pre-K Room" },
  { src: "/classrooms/toddlers-room.webp", caption: "The Toddlers Room" },
  { src: "/classrooms/bus.webp", caption: "One of our buses" },
];

export default function AboutPage() {
  const { director, address, phone } = school;
  const letter = director?.letter;
  const portrait = director?.portrait;

  const facts = [
    { label: "Open", value: `${formatTime(school.opens)} to ${formatTime(school.closes)}` },
    { label: "Find us", value: `${address.street}, ${address.city}, ${address.state} ${address.zip}` },
    { label: "Call", value: phone.display, href: phone.href },
    { label: "Ages", value: school.ages },
  ];

  return (
    <main>
      <PageHeader title="Our story" />

      <section className="rule">
        <div className={`wrap grid gap-8 py-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10 md:py-14 ${
          portrait ? "lg:grid-cols-[220px_minmax(0,1fr)_260px]" : ""
        }`}>
          <dl className="min-w-0 break-words">
            {facts.map((f) => (
              <div key={f.label} className="rule py-3">
                <dt className="label">{f.label}</dt>
                <dd className="mt-1 text-[17px] font-bold">
                  {f.href ? (
                    <a href={f.href} className="text-royal underline underline-offset-4">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="min-w-0 break-words">
            {letter && letter.length > 0 && director ? (
              <>
                <p className="display text-[32px] text-royal">Dear parent,</p>
                {letter.map((para, i) => (
                  <p key={i} className="prose-measure mt-5 text-[19px]">
                    {para}
                  </p>
                ))}
                <p className="mt-6 text-[19px] font-extrabold">{director.name}</p>
                <p className="text-[15px] text-ink-soft">{director.title}</p>
              </>
            ) : (
              <>
                <h2 className="text-[34px] font-extrabold leading-[1.1] md:text-[40px]">
                  A family-run school on Covington Highway
                </h2>
                <p className="prose-measure mt-5 text-[19px]">
                  All Star Kids Academy cares for children from 12 weeks to 12 years old, in seven
                  classrooms at 4518 Covington Hwy in Decatur. We are a licensed childcare center and
                  an approved Georgia Pre-K provider.
                </p>
                <Link href="/contact?intent=visit" className="btn btn-ink mt-7">
                  Book a visit
                </Link>
              </>
            )}
          </div>

          {portrait && director && (
            <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-[8px] md:col-span-2 lg:col-span-1">
              <Image
                src={portrait}
                alt={director.name}
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <section className="rule">
        <div className="wrap grid grid-cols-1 gap-6 py-10 sm:grid-cols-3 md:py-14">
          {photos.map((p, i) => (
            <figure key={p.src} className="min-w-0">
              <div className="relative aspect-[4/3] w-full max-w-full overflow-hidden rounded-[8px]">
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[15px] font-bold">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
