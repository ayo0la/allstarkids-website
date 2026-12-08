export default function RoomTag({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      className="label inline-block px-2 py-1 text-ink"
      style={{ backgroundColor: color, borderRadius: 4 }}
    >
      {children}
    </span>
  );
}
