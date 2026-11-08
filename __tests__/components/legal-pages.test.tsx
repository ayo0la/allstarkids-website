import { render, screen } from "@testing-library/react";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// Carrier (A2P 10DLC) reviewers look for these exact disclosures on the public site.
describe("Privacy policy", () => {
  it("says mobile information is never shared or sold for marketing", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 1, name: /privacy policy/i })).toBeInTheDocument();
    expect(document.body.textContent).toMatch(/will never be shared or sold to third parties or lead generators/i);
    expect(document.body.textContent).toMatch(/No mobile information will be shared with third parties or affiliates for marketing or promotional purposes/i);
  });

  it("discloses that calls may be answered by an automated assistant and transcribed", () => {
    render(<PrivacyPage />);
    expect(document.body.textContent).toMatch(/automated assistant/i);
    expect(document.body.textContent).toMatch(/transcri/i);
  });

  it("names the legal entity and links to the terms", () => {
    render(<PrivacyPage />);
    expect(document.body.textContent).toMatch(/Stock Up LLC/);
    expect(screen.getAllByRole("link").some((a) => a.getAttribute("href") === "/terms")).toBe(true);
  });
});

describe("Terms and SMS terms", () => {
  it("includes the text messaging disclosures carriers require", () => {
    render(<TermsPage />);
    const text = document.body.textContent ?? "";
    expect(screen.getByRole("heading", { level: 1, name: /terms/i })).toBeInTheDocument();
    expect(text).toMatch(/All Star Kids Academy/);
    expect(text).toMatch(/Message frequency varies/i);
    expect(text).toMatch(/Message and data rates may apply/i);
    expect(text).toMatch(/Reply STOP/i);
    expect(text).toMatch(/Reply HELP/i);
    expect(text).toMatch(/\(404\) 284-2327/);
    expect(text).toMatch(/Carriers are not liable for delayed or undelivered messages/i);
    expect(screen.getAllByRole("link").some((a) => a.getAttribute("href") === "/privacy")).toBe(true);
  });
});

describe("Full policy coverage", () => {
  it("privacy covers the family portal, SSN encryption, payments and cookies", () => {
    render(<PrivacyPage />);
    const text = document.body.textContent ?? "";
    expect(text).toMatch(/family portal/i);
    expect(text).toMatch(/Social Security number; it is encrypted/i);
    expect(text).toMatch(/Stripe/);
    expect(text).toMatch(/Cookies/);
  });

  it("terms cover enrollment, e-signatures, payments and Georgia law", () => {
    render(<TermsPage />);
    const text = document.body.textContent ?? "";
    expect(text).toMatch(/does not guarantee a spot/i);
    expect(text).toMatch(/ESIGN Act/);
    expect(text).toMatch(/State of Georgia/);
  });
});
