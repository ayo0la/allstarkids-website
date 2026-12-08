import type { ParentQuote } from "@/data/school";

export default function ParentQuotes({ quotes }: { quotes: ParentQuote[] }) {
  if (quotes.length < 2) return null;

  return (
    <section className="rule">
      <div className="wrap py-12 md:py-14">
        <h2 className="label mb-5">What parents say</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {quotes.slice(0, 2).map((q) => (
            <figure key={`${q.firstName}-${q.room}`} className="min-w-0">
              <blockquote className="text-[20px] leading-snug font-bold">
                {"“"}
                {q.quote}
                {"”"}
              </blockquote>
              <figcaption className="mt-3 text-[15px] text-ink-soft">
                {q.firstName}, {q.room}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
