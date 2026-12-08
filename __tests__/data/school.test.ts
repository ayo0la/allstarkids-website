import { school } from "@/data/school";
import { rooms } from "@/data/rooms";
import { programs } from "@/data/programs";

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

describe("school data", () => {
  it("has no dashes, banned words or TBD", () => {
    const all = strings({ school, rooms, programs });
    const banned = /—|–|premier|nurturing|journey|thrive|TBD/i;
    expect(all.filter((s) => banned.test(s))).toEqual([]);
  });

  it("has seven rooms and an unconfirmed Pre-K age", () => {
    expect(rooms).toHaveLength(7);
    expect(rooms.find((r) => r.id === "pre-k")!.ages).toBeUndefined();
  });

  it("states the ages served", () => {
    expect(school.ages).toBe("12 weeks to 12 years");
  });
});
