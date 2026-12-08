import type { ReactNode } from "react";

/** Shared layout for the privacy policy and terms pages. */
export default function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <main>
      <section className="on-royal bg-royal text-white">
        <div className="wrap py-12 md:py-16">
          <p className="label">{eyebrow}</p>
          <h1 className="display mt-3 text-left break-words" style={{ fontSize: "clamp(36px, 6vw, 72px)" }}>
            {title}
          </h1>
          <p className="mt-5 text-[15px] text-on-royal">Last updated {updated}</p>
        </div>
      </section>
      <article className="legal-prose wrap max-w-[calc(68ch+80px)] break-words py-10 text-[17px] leading-relaxed text-ink md:py-14 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-royal [&_a]:underline [&_a]:underline-offset-2">
        {children}
      </article>
    </main>
  );
}
