"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/programs", label: "Rooms" },
  { href: "/about", label: "Our story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-royal bg-royal text-white">
      <div className="wrap flex items-center gap-2 py-4 lg:gap-7 lg:py-[18px]">
        <Link href="/" aria-label="All Star Kids Academy" className="block shrink-0">
          <Image
            src="/logo.webp"
            alt=""
            width={263}
            height={196}
            priority
            className="h-11 w-auto brightness-0 invert lg:h-14"
          />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-7 text-[15px] font-semibold lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0 lg:gap-3">
          <Link href="/contact?intent=visit" className="btn btn-star btn-sm max-[340px]:hidden lg:px-[18px] lg:py-2.5 lg:text-base">
            Book a visit
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="px-2.5 py-2 text-[14px] font-bold lg:hidden"
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile menu" className="menu-open border-t-2 border-white/20 lg:hidden">
          <div className="wrap flex flex-col py-2">
            <Link
              href="/contact?intent=visit"
              onClick={() => setOpen(false)}
              className="btn btn-star my-2 self-start"
            >
              Book a visit
            </Link>
            {[...links, { href: "/enroll", label: "Start enrollment" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-semibold"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
