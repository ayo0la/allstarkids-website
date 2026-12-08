export default function PageHeader({ title, lede }: { title: string; lede?: string }) {
  return (
    <section className="on-royal bg-royal text-white">
      <div className="wrap py-12 md:py-16">
        <h1 className="display text-left" style={{ fontSize: "clamp(44px, 8vw, 96px)" }}>
          {title}
        </h1>
        {lede && <p className="mt-5 max-w-[46ch] text-[17px] text-on-royal">{lede}</p>}
      </div>
    </section>
  );
}
