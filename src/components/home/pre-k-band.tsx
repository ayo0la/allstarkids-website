import Image from "next/image";
import { programs } from "@/data/programs";

const preK = programs.find((p) => p.id === "georgia-pre-k");

export default function PreKBand() {
  if (!preK) return null;

  return (
    <section className="rule bg-paper">
      <div className="wrap flex flex-wrap items-start gap-x-12 gap-y-6 py-12 md:py-14">
        <div className="min-w-0 flex-1 basis-[320px]">
          <h2 className="display max-w-[20ch] text-[clamp(30px,5vw,48px)] leading-[0.95] text-royal [font-stretch:80%]">
            Georgia Pre-K, at no cost to eligible families
          </h2>
          <p className="prose-measure mt-5 text-[17px] text-ink-soft">{preK.description}</p>
        </div>
        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-4">
          <Image
            src="/quality-rated-badge.webp"
            alt="Quality Rated Child Care"
            width={481}
            height={200}
            className="h-14 w-auto max-w-full md:h-[72px]"
          />
          <Image
            src="/childcare-licensing-badge.webp"
            alt="Child Care Licensing"
            width={382}
            height={131}
            className="h-14 w-auto max-w-full md:h-[72px]"
          />
        </div>
      </div>
    </section>
  );
}
