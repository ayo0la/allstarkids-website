import { render, screen } from "@testing-library/react";
import PageHeader from "@/components/page-header";

describe("PageHeader", () => {
  it("renders the title as an h1", () => {
    render(<PageHeader title="Our rooms" />);
    expect(screen.getByRole("heading", { level: 1, name: "Our rooms" })).toBeInTheDocument();
  });

  it("renders the lede when given", () => {
    render(<PageHeader title="Our rooms" lede="Six rooms, one building." />);
    expect(screen.getByText("Six rooms, one building.")).toBeInTheDocument();
  });

  it("renders no paragraph without a lede", () => {
    const { container } = render(<PageHeader title="Our rooms" />);
    expect(container.querySelector("p")).toBeNull();
  });
});
