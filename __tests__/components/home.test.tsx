import { render, screen, within } from "@testing-library/react";
import { school } from "@/data/school";
import { rooms } from "@/data/rooms";
import DayTimeline from "@/components/home/day-timeline";
import StoryTeaser from "@/components/home/story-teaser";
import ParentQuotes from "@/components/home/parent-quotes";
import RoomsStrip from "@/components/home/rooms-strip";
import PreKBand from "@/components/home/pre-k-band";
import Visit from "@/components/home/visit";
import Hero from "@/components/home/hero";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ priority, ...props }: Record<string, unknown>) => {
    void priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />;
  },
}));
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("DayTimeline", () => {
  it("shows each slot from the schedule", () => {
    render(<DayTimeline schedule={school.schedule} />);
    expect(screen.getByText("6:00 AM")).toBeInTheDocument();
    expect(screen.getByText("Doors open")).toBeInTheDocument();
    expect(screen.getByText("6:30 PM")).toBeInTheDocument();
    expect(screen.getByText("Last pickup")).toBeInTheDocument();
    expect(screen.getByText("Nap time")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(school.schedule.length);
    expect(screen.getByText("Times vary a little by classroom. Closed weekends and public holidays.")).toBeInTheDocument();
  });

  it("marks the row for the current part of the day", () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-12-09T17:00:00Z"));
    render(<DayTimeline schedule={school.schedule} />);
    const current = screen.getAllByRole("listitem").filter((li) => li.getAttribute("aria-current") === "time");
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent("Nap time");
    expect(current[0]).toHaveTextContent("Now");
    jest.useRealTimers();
  });

  it("marks no row when the school is closed", () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-12-12T15:00:00Z"));
    render(<DayTimeline schedule={school.schedule} />);
    expect(screen.getAllByRole("listitem").filter((li) => li.hasAttribute("aria-current"))).toHaveLength(0);
    jest.useRealTimers();
  });

  it("renders nothing for an empty schedule", () => {
    const { container } = render(<DayTimeline schedule={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("StoryTeaser", () => {
  it("renders nothing without a director letter and portrait", () => {
    const { container } = render(<StoryTeaser director={undefined} />);
    expect(container).toBeEmptyDOMElement();
    const partial = render(<StoryTeaser director={{ name: "A", title: "B", letter: ["x"] }} />);
    expect(partial.container).toBeEmptyDOMElement();
  });
});

describe("ParentQuotes", () => {
  const one = { quote: "Great place.", firstName: "Dana", room: "Busy Bees" };
  const two = { quote: "Loved it.", firstName: "Lee", room: "Infant Room" };

  it("renders nothing with fewer than two quotes", () => {
    expect(render(<ParentQuotes quotes={[]} />).container).toBeEmptyDOMElement();
    expect(render(<ParentQuotes quotes={[one]} />).container).toBeEmptyDOMElement();
  });

  it("shows both quotes with attributions and no star ratings", () => {
    const { container } = render(<ParentQuotes quotes={[one, two]} />);
    expect(screen.getByText(/Great place\./)).toBeInTheDocument();
    expect(screen.getByText(/Loved it\./)).toBeInTheDocument();
    expect(screen.getByText("Dana, Busy Bees")).toBeInTheDocument();
    expect(screen.getByText("Lee, Infant Room")).toBeInTheDocument();
    expect(container.querySelector("[aria-label*='star' i]")).toBeNull();
  });
});

describe("RoomsStrip", () => {
  it("lists all seven rooms with links to the programs page", () => {
    render(<RoomsStrip />);
    for (const room of rooms) expect(screen.getByText(room.name)).toBeInTheDocument();
    expect(rooms).toHaveLength(7);
    expect(screen.getByText("8 weeks to 12 months")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "See the room" })[0]).toHaveAttribute(
      "href",
      "/programs#infant",
    );
  });

  it("gives every row one See the room link to its room", () => {
    render(<RoomsStrip />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(7);
    items.forEach((item, i) => {
      const links = within(item).getAllByRole("link", { name: "See the room" });
      expect(links).toHaveLength(1);
      expect(links[0]).toHaveAttribute("href", `/programs#${rooms[i].id}`);
    });
  });

  it("shows no digits on the Pre-K Room row", () => {
    render(<RoomsStrip />);
    const row = screen.getByText("Pre-K Room").closest("li")!;
    expect(row.textContent).not.toMatch(/\d/);
    expect(within(row).getByRole("link")).toHaveAttribute("href", "/programs#pre-k");
  });
});

describe("home sections", () => {
  it("contain no em or en dashes", () => {
    const { container } = render(
      <>
        <Hero />
        <DayTimeline schedule={school.schedule} />
        <RoomsStrip />
        <PreKBand />
        <Visit />
      </>,
    );
    expect(container.textContent).not.toMatch(/[–—]/);
  });

  it("Pre-K band shows the heading and both badges", () => {
    render(<PreKBand />);
    expect(
      screen.getByRole("heading", { name: "Georgia Pre-K, at no cost to eligible families" }),
    ).toBeInTheDocument();
    expect(screen.getByAltText("Quality Rated Child Care")).toBeInTheDocument();
    expect(screen.getByAltText("Child Care Licensing")).toBeInTheDocument();
  });

  it("Visit shows address, hours and phone", () => {
    render(<Visit />);
    expect(screen.getByRole("link", { name: /4518 Covington Hwy/ })).toHaveAttribute(
      "href",
      school.mapUrl,
    );
    expect(screen.getByRole("link", { name: "(404) 284-2327" })).toHaveAttribute(
      "href",
      "tel:4042842327",
    );
    expect(screen.getByText("Monday to Friday, 6:00 AM to 6:30 PM")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Book a visit" })).toHaveAttribute(
      "href",
      "/contact?intent=visit",
    );
  });
});
