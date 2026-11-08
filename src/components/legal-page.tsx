import type { ReactNode } from "react";

/** Shared layout for the privacy policy and terms pages. */
export default function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <main className="bg-[#fdfaf6] min-h-screen">
      <section className="bg-[#0a1628] py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-blue-300 text-sm font-bold uppercase tracking-widest mb-2">{eyebrow}</p>
          <h1 className="text-4xl md:text-5xl font-black text-white">{title}</h1>
          <p className="text-blue-200 text-sm mt-4">Last updated {updated}</p>
        </div>
      </section>
      <article className="max-w-3xl mx-auto px-6 py-12 text-slate-700 leading-relaxed space-y-4 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-[#0a1628] [&_h2]:pt-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-[#2563eb] [&_a]:underline">
        {children}
      </article>
    </main>
  );
}
