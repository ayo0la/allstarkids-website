import Link from "next/link";
import PageHeader from "@/components/page-header";

export const metadata = {
  title: "Careers | All Star Kids Academy",
  description: "Join the All Star Kids Academy team. We're hiring teachers and staff in Decatur, GA.",
};

const PLATFORM_URL = process.env.NEXT_PUBLIC_PLATFORM_URL ?? "https://allstarkids-platform.vercel.app";

type JobOpening = {
  id: string;
  title: string;
  description: string;
};

async function getOpenings(): Promise<JobOpening[]> {
  try {
    const res = await fetch(`${PLATFORM_URL}/api/careers/openings`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function CareersPage() {
  const openings = await getOpenings();

  return (
    <main>
      <PageHeader title="Careers" lede="Open positions at All Star Kids Academy in Decatur." />

      <section className="rule">
        <div className="wrap py-10 md:py-14">
          {openings.length === 0 ? (
            <div className="max-w-[760px]">
              <p className="text-[22px] font-extrabold">No open positions right now.</p>
              <p className="mt-1 text-[17px] text-ink-soft">Check back soon!</p>
            </div>
          ) : (
            <ul>
              {openings.map(({ id, title, description }) => (
                <li key={id} className="rule py-6 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-10">
                  <div className="min-w-0">
                    <h2 className="break-words text-[28px] font-extrabold leading-tight">{title}</h2>
                    <p className="mt-2 max-w-[62ch] break-words text-[17px] text-ink-soft">{description}</p>
                  </div>
                  <Link
                    href={`${PLATFORM_URL}/careers/apply?role=${encodeURIComponent(title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ink mt-5 md:mt-0"
                  >
                    Apply now
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="rule">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 py-10 md:py-14">
          <p className="text-[22px] font-extrabold">Have a question about working here?</p>
          <Link
            href="/contact?intent=careers"
            className="text-[17px] font-bold text-royal underline underline-offset-4"
          >
            Send us a message
          </Link>
        </div>
      </section>
    </main>
  );
}
