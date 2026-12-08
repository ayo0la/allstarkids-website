"use client";

import { useEffect, useState } from "react";
import { getDayStatus, statusLine } from "@/lib/school-day";

type Marker = { line: string; open: boolean };

function read(): Marker {
  const status = getDayStatus(new Date());
  return { line: statusLine(status), open: status.state === "open" };
}

export default function NowMarker() {
  const [marker, setMarker] = useState<Marker | null>(null);

  useEffect(() => {
    setMarker(read());
    const id = setInterval(() => setMarker(read()), 60_000);
    return () => clearInterval(id);
  }, []);

  if (!marker) return null;

  return (
    <p role="status" aria-live="off" className="mb-5 flex items-center gap-2 text-[15px] font-bold">
      <span
        aria-hidden="true"
        className={`inline-block h-[10px] w-[10px] shrink-0 rounded-full ${
          marker.open ? "bg-star" : "bg-royal"
        }`}
      />
      <span>{marker.line}</span>
    </p>
  );
}
