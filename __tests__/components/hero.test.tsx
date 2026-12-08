import { render, screen } from "@testing-library/react";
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

describe("Hero", () => {
  it("names the opening hours as the main heading", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Open 6:00 AM to 6:30 PM" }),
    ).toBeInTheDocument();
  });

  it("shows the sub-headline", () => {
    render(<Hero />);
    expect(
      screen.getByText("Open before your shift starts. Still here when it ends."),
    ).toBeInTheDocument();
  });

  it("links Book a visit to the visit contact form", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Book a visit" })).toHaveAttribute(
      "href",
      "/contact?intent=visit",
    );
  });

  it("links Start enrollment to /enroll", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Start enrollment" })).toHaveAttribute(
      "href",
      "/enroll",
    );
  });

  it("shows the bus photo", () => {
    render(<Hero />);
    expect(screen.getByAltText("An All Star Kids Academy bus")).toBeInTheDocument();
  });

  it("no longer carries the old headline", () => {
    render(<Hero />);
    expect(screen.queryByText(/Becomes a Star/)).not.toBeInTheDocument();
  });
});
