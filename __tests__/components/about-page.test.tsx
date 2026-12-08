import { render, screen } from "@testing-library/react";
import AboutPage from "@/app/about/page";

type MockDirector = { name: string; title: string; letter?: string[]; portrait?: string } | undefined;
// var, not let: the mock factory runs while imports evaluate, before a let would initialise.
// eslint-disable-next-line no-var
var mockDirector: MockDirector;
jest.mock("@/data/school", () => {
  const actual = jest.requireActual("@/data/school");
  // defineProperty, because object spread would copy the getter's value once instead of keeping the getter
  const school = { ...actual.school };
  Object.defineProperty(school, "director", { get: () => mockDirector, enumerable: true });
  return { ...actual, school };
});
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ fill, ...props }: Record<string, unknown>) => {
    void fill;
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

describe("AboutPage", () => {
  beforeEach(() => {
    mockDirector = undefined;
  });

  it("renders the Our story heading", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Our story" })).toBeInTheDocument();
  });

  it("shows the school facts", () => {
    render(<AboutPage />);
    const text = document.body.textContent ?? "";
    expect(text).toContain("(404) 284-2327");
    expect(text).toContain("4518 Covington Hwy");
    expect(text).toContain("12 weeks to 12 years");
  });

  it("shows the family-run fallback while there is no director letter", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { name: "A family-run school on Covington Highway" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Book a visit" })).toHaveAttribute(
      "href",
      "/contact?intent=visit",
    );
  });

  it("has no values, staff or letter content and no dashes", () => {
    render(<AboutPage />);
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/Academy Director|Lead Educator|Our Values|Meet Our Team|Dear parent/);
    expect(text).not.toMatch(/[—–]/);
  });

  it("captions three room photos", () => {
    render(<AboutPage />);
    for (const c of ["The Pre-K Room", "The Toddlers Room", "One of our buses"]) {
      expect(screen.getByText(c)).toBeInTheDocument();
    }
  });

  describe("with a director letter", () => {
    const director = {
      name: "Jane Doe",
      title: "Director",
      letter: ["First paragraph of the letter.", "Second paragraph of the letter."],
    };

    it("shows the letter, the name and the title, and a portrait when there is one", () => {
      mockDirector = { ...director, portrait: "/director.webp" };
      render(<AboutPage />);
      expect(screen.getByText("Dear parent,")).toBeInTheDocument();
      expect(screen.getByText("First paragraph of the letter.")).toBeInTheDocument();
      expect(screen.getByText("Second paragraph of the letter.")).toBeInTheDocument();
      expect(screen.getByText("Jane Doe")).toBeInTheDocument();
      expect(screen.getByText("Director")).toBeInTheDocument();
      expect(screen.getByAltText("Jane Doe")).toHaveAttribute("src", "/director.webp");
      expect(
        screen.queryByRole("heading", { name: "A family-run school on Covington Highway" }),
      ).not.toBeInTheDocument();
    });

    it("renders no portrait image without a portrait", () => {
      mockDirector = director;
      render(<AboutPage />);
      expect(screen.getByText("Dear parent,")).toBeInTheDocument();
      expect(screen.queryByAltText("Jane Doe")).not.toBeInTheDocument();
    });
  });
});
