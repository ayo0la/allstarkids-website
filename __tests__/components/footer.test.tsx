import { render, screen } from "@testing-library/react";
import Footer from "@/components/footer";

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

describe("Footer", () => {
  it("renders both badges", () => {
    render(<Footer />);
    expect(screen.getByAltText("Quality Rated Child Care")).toBeInTheDocument();
    expect(screen.getByAltText("Child Care Licensing")).toBeInTheDocument();
  });

  it("renders the phone and email links", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "(404) 284-2327" })).toHaveAttribute("href", "tel:4042842327");
    expect(screen.getByRole("link", { name: "info@allstarkidsacademyga.com" })).toHaveAttribute(
      "href",
      "mailto:info@allstarkidsacademyga.com",
    );
  });

  it("renders the address linked to the map", () => {
    render(<Footer />);
    const address = screen.getByRole("link", { name: /4518 Covington Hwy/ });
    expect(address.getAttribute("href")).toContain("google.com/maps");
  });

  it("renders the hours", () => {
    render(<Footer />);
    expect(screen.getByText("Monday to Friday, 6:00 AM to 6:30 PM")).toBeInTheDocument();
    expect(screen.getByText("Closed weekends and public holidays")).toBeInTheDocument();
  });

  it("links to the legal pages", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "Terms & SMS Terms" })).toHaveAttribute("href", "/terms");
  });

  it("renders the three social links", () => {
    render(<Footer />);
    ["Facebook", "Instagram", "TikTok"].forEach((name) => {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    });
  });

  it("has no dashes in its text", () => {
    const { container } = render(<Footer />);
    expect(container.textContent).not.toMatch(/[–—]/);
  });
});
