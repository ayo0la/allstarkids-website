"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { rooms } from "@/data/rooms";
import PageHeader from "@/components/page-header";

type GalleryItem = { src: string; caption: string; color?: string };

const items: GalleryItem[] = [
  ...rooms.map((r) => ({ src: r.photo, caption: r.name, color: r.color })),
  { src: "/classrooms/bus.webp", caption: "One of our buses" },
];

const slides = items.map((item) => ({ src: item.src, alt: item.caption }));

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <main>
      <PageHeader title="Gallery" lede="The rooms and the buses, as they are." />

      <section className="rule">
        <div className="wrap py-10 md:py-14">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {items.map((item, i) => (
              <li key={item.src} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="block w-full max-w-full text-left"
                  aria-label={`Open photo: ${item.caption}`}
                >
                  <span className="relative block aspect-[4/3] w-full max-w-full overflow-hidden rounded-[8px]">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 768px) 50vw, 360px"
                      className="object-cover"
                    />
                  </span>
                </button>
                <p className="mt-2 flex min-w-0 items-center gap-2 break-words text-[15px] font-bold">
                  {item.color && (
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  )}
                  {item.caption}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
      />
    </main>
  );
}
