import Image from "next/image";
import Link from "next/link";
import type { School } from "@/data/school";

export default function StoryTeaser({ director }: { director: School["director"] }) {
  if (!director?.letter?.length || !director.portrait) return null;

  return (
    <section className="rule">
      <div className="wrap flex flex-wrap items-start gap-x-10 gap-y-6 py-12 md:py-14">
        <Image
          src={director.portrait}
          alt={`${director.name}, ${director.title}`}
          width={200}
          height={250}
          className="h-auto w-[200px] max-w-full rounded-[6px] object-cover"
        />
        <div className="min-w-0 flex-1 basis-[300px]">
          <h2 className="label mb-3">From the director</h2>
          <p className="prose-measure text-[19px] leading-snug">{director.letter[0]}</p>
          <p className="mt-3 text-[15px] font-bold">
            {director.name}, {director.title}
          </p>
          <Link href="/about" className="mt-4 inline-block font-bold text-royal underline underline-offset-4">
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
