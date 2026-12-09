/** @jest-environment node */
import {
  federalHolidays,
  formatTime,
  getDayStatus,
  isClosedDate,
  statusLine,
} from "@/lib/school-day";

describe("formatTime", () => {
  it("formats 24h times as 12h labels", () => {
    expect(formatTime("06:00")).toBe("6:00 AM");
    expect(formatTime("18:30")).toBe("6:30 PM");
    expect(formatTime("12:05")).toBe("12:05 PM");
  });
});

describe("federalHolidays", () => {
  it("lists 2026 observed dates and Dec 24", () => {
    const h = federalHolidays(2026);
    for (const d of ["2026-01-01", "2026-01-19", "2026-02-16", "2026-05-25", "2026-06-19", "2026-07-03"]) {
      expect(h).toContain(d);
    }
    for (const d of ["2026-09-07", "2026-10-12", "2026-11-11", "2026-11-26", "2026-12-24", "2026-12-25"]) {
      expect(h).toContain(d);
    }
    expect(h).not.toContain("2026-07-04");
  });

  it("observes weekend fixed-date holidays", () => {
    const h = federalHolidays(2027);
    expect(h).toContain("2027-06-18");
    expect(h).toContain("2027-07-05");
    expect(isClosedDate("2027-12-31")).toBe(true);
  });
});

describe("isClosedDate", () => {
  it("treats a Saturday as closed and a plain Wednesday as open", () => {
    expect(isClosedDate("2026-12-12")).toBe(true);
    expect(isClosedDate("2026-12-09")).toBe(false);
  });
});

describe("getDayStatus", () => {
  it("is open on a Wednesday afternoon", () => {
    expect(getDayStatus(new Date("2026-12-09T19:14:00Z"), { opens: "06:00", closes: "18:30", schedule: [] })).toEqual({
      state: "open",
      timeLabel: "2:14 PM",
      slot: null,
      closesLabel: "6:30 PM",
    });
  });

  it("handles the open and close boundaries", () => {
    const at = (t: string) => getDayStatus(new Date(`2026-12-09T${t}Z`));
    expect(at("10:59:59")).toMatchObject({ state: "closed", nextOpenDay: "today" });
    expect(at("11:00:00").state).toBe("open");
    expect(at("23:29:00").state).toBe("open");
    expect(at("23:30:00")).toMatchObject({ state: "closed", nextOpenDay: "tomorrow" });
  });

  it("follows the summer offset", () => {
    expect(getDayStatus(new Date("2026-06-10T10:00:00Z")).state).toBe("open");
    expect(getDayStatus(new Date("2026-06-10T09:59:00Z")).state).toBe("closed");
  });

  it("names the next open weekday", () => {
    expect(getDayStatus(new Date("2026-12-11T23:45:00Z"))).toMatchObject({ state: "closed", nextOpenDay: "Monday" });
    expect(getDayStatus(new Date("2026-12-23T23:45:00Z"))).toMatchObject({ state: "closed", nextOpenDay: "Monday" });
    expect(getDayStatus(new Date("2027-01-15T23:45:00Z"))).toMatchObject({ state: "closed", nextOpenDay: "Tuesday" });
    expect(getDayStatus(new Date("2026-11-26T17:00:00Z"))).toMatchObject({ state: "closed", nextOpenDay: "tomorrow" });
  });

  it("picks the last slot that has a now line", () => {
    const schedule = [
      { time: "06:00", title: "Doors open", detail: "", now: "Drop-off is under way." },
      { time: "14:30", title: "x", detail: "", now: "The bus is out." },
    ];
    const status = getDayStatus(new Date("2026-12-09T19:45:00Z"), { opens: "06:00", closes: "18:30", schedule });
    expect(status).toMatchObject({ state: "open" });
    expect(status.state === "open" && status.slot?.now).toBe("The bus is out.");
    expect(statusLine(status)).toBe("2:45 PM. The bus is out.");
  });
});

describe("statusLine", () => {
  it("covers the open and closed variants", () => {
    expect(statusLine(getDayStatus(new Date("2026-12-09T19:14:00Z"), { opens: "06:00", closes: "18:30", schedule: [] }))).toBe("Open now until 6:30 PM.");
    expect(statusLine(getDayStatus(new Date("2026-12-09T19:14:00Z")))).toBe("2:14 PM. Children are having their snack.");
    expect(statusLine(getDayStatus(new Date("2026-12-09T17:00:00Z")))).toBe("12:00 PM. It is nap time.");
    expect(statusLine(getDayStatus(new Date("2026-12-09T10:00:00Z")))).toBe("Closed now. Doors open today at 6:00 AM.");
    expect(statusLine(getDayStatus(new Date("2026-12-09T23:45:00Z")))).toBe("Closed now. Doors open tomorrow at 6:00 AM.");
    expect(statusLine(getDayStatus(new Date("2026-12-11T23:45:00Z")))).toBe("Closed now. Doors open Monday at 6:00 AM.");
  });
});
