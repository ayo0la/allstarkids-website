import { render, screen } from "@testing-library/react";
import { rooms } from "@/data/rooms";
import { programs } from "@/data/programs";
import ProgramsPage from "@/app/programs/page";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ fill, priority, ...props }: Record<string, unknown>) => {
    void fill;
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

describe("Rooms page", () => {
  it("has the page title", () => {
    render(<ProgramsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "The rooms" })).toBeInTheDocument();
  });

  it("has one h2 per room, named for the room", () => {
    render(<ProgramsPage />);
    for (const room of rooms) {
      expect(screen.getByRole("heading", { level: 2, name: room.name })).toBeInTheDocument();
    }
  });

  it("gives each room section its id", () => {
    const { container } = render(<ProgramsPage />);
    for (const room of rooms) {
      expect(container.querySelector(`section#${room.id}`)).not.toBeNull();
    }
  });

  it("shows ages where a room has them and omits them for the Pre-K Room", () => {
    const { container } = render(<ProgramsPage />);
    expect(screen.getByText("12 to 24 months")).toBeInTheDocument();
    const preK = container.querySelector("section#pre-k") as HTMLElement;
    expect(preK.querySelector("[data-ages]")).toBeNull();
    expect(container.querySelector("section#toddlers [data-ages]")).not.toBeNull();
  });

  it("lists the programs", () => {
    render(<ProgramsPage />);
    expect(screen.getByRole("heading", { level: 2, name: "Programs" })).toBeInTheDocument();
    for (const p of programs) {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    }
  });

  it("links to a visit and to enrollment", () => {
    render(<ProgramsPage />);
    expect(screen.getByRole("link", { name: "Book a visit" })).toHaveAttribute("href", "/contact?intent=visit");
    expect(screen.getByRole("link", { name: "Start enrollment" })).toHaveAttribute("href", "/enroll");
  });

  it("has no placeholder text or dashes", () => {
    const { container } = render(<ProgramsPage />);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/TBD|Hours:/);
    expect(text).not.toMatch(/[—–]/);
  });

  it("gives every photo an alt that starts with The", () => {
    render(<ProgramsPage />);
    const imgs = screen.getAllByRole("img");
    expect(imgs).toHaveLength(rooms.length);
    for (const img of imgs) expect(img.getAttribute("alt")).toMatch(/^The /);
  });
});
