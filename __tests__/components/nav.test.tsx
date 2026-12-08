import { render, screen, fireEvent, within } from "@testing-library/react";
import Nav from "@/components/nav";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) => <img {...props} />,
}));
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("Nav", () => {
  it("renders the logo link to the home page", () => {
    render(<Nav />);
    const wordmark = screen.getByRole("link", { name: "All Star Kids Academy" });
    expect(wordmark).toHaveAttribute("href", "/");
  });

  it.each([
    ["Rooms", "/programs"],
    ["Our story", "/about"],
    ["Gallery", "/gallery"],
    ["Careers", "/careers"],
    ["Contact", "/contact"],
  ])("renders the %s link to %s", (label, href) => {
    render(<Nav />);
    expect(screen.getByRole("link", { name: label })).toHaveAttribute("href", href);
  });

  it("renders the Book a visit pill, hidden below 340px", () => {
    render(<Nav />);
    const links = screen.getAllByRole("link", { name: "Book a visit" });
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/contact?intent=visit");
    expect(links[0].className).toContain("max-[340px]:hidden");
  });

  it("offers Book a visit and Start enrollment inside the open mobile menu", () => {
    render(<Nav />);
    fireEvent.click(screen.getByLabelText("Toggle menu"));
    expect(screen.getAllByRole("link", { name: "Book a visit" })).toHaveLength(2);
    const menu = within(screen.getByRole("navigation", { name: "Mobile menu" }));
    expect(menu.getByRole("link", { name: "Book a visit" })).toHaveAttribute("href", "/contact?intent=visit");
    expect(menu.getByRole("link", { name: "Start enrollment" })).toHaveAttribute("href", "/enroll");
  });

  it("toggles the mobile menu open and closed", () => {
    render(<Nav />);
    const toggle = screen.getByLabelText("Toggle menu");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();
    fireEvent.click(toggle);
    expect(screen.getByRole("navigation", { name: "Mobile menu" })).toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(toggle);
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("offers Start enrollment in the mobile menu and closes when a link is chosen", () => {
    render(<Nav />);
    fireEvent.click(screen.getByLabelText("Toggle menu"));
    const enroll = screen.getByRole("link", { name: "Start enrollment" });
    expect(enroll).toHaveAttribute("href", "/enroll");
    fireEvent.click(enroll);
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();
  });

  it("closes on Escape and returns focus to the toggle", () => {
    render(<Nav />);
    const toggle = screen.getByLabelText("Toggle menu");
    fireEvent.click(toggle);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();
  });

  it("has no Enroll Now text", () => {
    const { container } = render(<Nav />);
    fireEvent.click(screen.getByLabelText("Toggle menu"));
    expect(container.textContent).not.toContain("Enroll Now");
  });
});
