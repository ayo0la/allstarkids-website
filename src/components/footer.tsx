import Link from "next/link";
import Image from "next/image";
import { school } from "@/data/school";
import { formatTime } from "@/lib/school-day";

const siteLinks = [
  { href: "/programs", label: "Rooms" },
  { href: "/about", label: "Our story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
  { href: "/enroll", label: "Start enrollment" },
];

export default function Footer() {
  const { address } = school;
  return (
    <footer className="on-royal bg-ink text-white">
      <div className="wrap grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-5">
            <Image src="/logo.webp" alt="All Star Kids Academy" width={263} height={196} className="h-14 w-auto brightness-0 invert" />
          </div>
          <ul className="flex flex-col gap-2">
            {school.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="label mb-4 text-star">Visit</h2>
          <a href={school.mapUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {address.street}, {address.city}, {address.state} {address.zip}
          </a>
          <p className="mt-3">
            Monday to Friday, {formatTime(school.opens)} to {formatTime(school.closes)}
          </p>
          <p className="text-on-royal">Closed weekends and public holidays</p>
        </div>

        <div>
          <h2 className="label mb-4 text-star">Call or write</h2>
          <ul className="flex flex-col gap-2">
            <li>
              <a href={school.phone.href} className="underline underline-offset-4">{school.phone.display}</a>
            </li>
            <li>
              <a href={`mailto:${school.email}`} className="break-all underline underline-offset-4">{school.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="label mb-4 text-star">Site</h2>
          <ul className="flex flex-col gap-2">
            {siteLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap flex items-center gap-6 border-t border-white/20 py-6">
        <Image src="/quality-rated-badge.webp" alt="Quality Rated Child Care" width={481} height={200} style={{ height: 44, width: "auto" }} />
        <Image src="/childcare-licensing-badge.webp" alt="Child Care Licensing" width={382} height={131} style={{ height: 44, width: "auto" }} />
      </div>

      <div className="wrap border-t border-white/20 py-5 text-sm text-on-royal">
        © {new Date().getFullYear()} All Star Kids Academy. All rights reserved.
        <span className="mx-2">·</span>
        <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>
        <span className="mx-2">·</span>
        <Link href="/terms" className="underline underline-offset-4">Terms &amp; SMS Terms</Link>
      </div>
    </footer>
  );
}
