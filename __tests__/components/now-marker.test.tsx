import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import NowMarker from "@/components/home/now-marker";

describe("NowMarker", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("shows the open line during school hours", () => {
    jest.setSystemTime(new Date("2026-12-09T19:14:00Z"));
    render(<NowMarker />);
    expect(screen.getByRole("status")).toHaveTextContent("Open now until 6:30 PM.");
  });

  it("shows the closed line on a weekend", () => {
    jest.setSystemTime(new Date("2026-12-12T15:00:00Z"));
    render(<NowMarker />);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Closed now. Doors open Monday at 6:00 AM.",
    );
  });

  it("renders nothing on the server", () => {
    jest.setSystemTime(new Date("2026-12-09T19:14:00Z"));
    expect(renderToString(<NowMarker />)).toBe("");
  });

  it("updates every minute", () => {
    jest.setSystemTime(new Date("2026-12-09T23:29:30Z"));
    render(<NowMarker />);
    expect(screen.getByRole("status")).toHaveTextContent("Open now until 6:30 PM.");
    act(() => {
      jest.advanceTimersByTime(60_000);
    });
    expect(screen.getByRole("status")).toHaveTextContent(
      "Closed now. Doors open tomorrow at 6:00 AM.",
    );
  });
});
