import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ContactForm from "@/components/contact-form";

let params = new URLSearchParams();
jest.mock("next/navigation", () => ({
  useSearchParams: () => params,
}));

const VISIT_PLACEHOLDER = "Tell us which days and times work for you, and your child's age.";

function fill() {
  fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Jane" } });
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "jane@test.com" } });
  fireEvent.change(screen.getByLabelText(/message/i), { target: { value: "Hello there" } });
}

describe("ContactForm", () => {
  beforeEach(() => {
    params = new URLSearchParams();
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }) as never;
  });

  it("defaults the intent to other", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/what can we help with/i)).toHaveValue("other");
    expect(screen.getByLabelText(/message/i)).toHaveAttribute("placeholder", "How can we help?");
  });

  it("selects visit from the query and shows the visit placeholder", () => {
    params = new URLSearchParams("intent=visit");
    render(<ContactForm />);
    expect(screen.getByRole("option", { name: "Book a visit" })).toHaveProperty("selected", true);
    expect(screen.getByLabelText(/message/i)).toHaveAttribute("placeholder", VISIT_PLACEHOLDER);
  });

  it("follows the intent when the query changes on the same page", () => {
    params = new URLSearchParams("intent=other");
    const { rerender } = render(<ContactForm />);
    params = new URLSearchParams("intent=visit");
    rerender(<ContactForm />);
    expect(screen.getByLabelText(/what can we help with/i)).toHaveValue("visit");
    expect(screen.getByRole("option", { name: "Book a visit" })).toHaveProperty("selected", true);
  });

  it("falls back to other for an unknown intent", () => {
    params = new URLSearchParams("intent=bogus");
    render(<ContactForm />);
    expect(screen.getByLabelText(/what can we help with/i)).toHaveValue("other");
  });

  it("prefills the message and selects careers", () => {
    params = new URLSearchParams("intent=careers&message=Hello");
    render(<ContactForm />);
    expect(screen.getByRole("option", { name: "Working here" })).toHaveProperty("selected", true);
    expect(screen.getByLabelText(/message/i)).toHaveValue("Hello");
  });

  it("reaches every field by label", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/what can we help with/i)).toHaveAttribute("id", "contact-intent");
    expect(screen.getByLabelText(/name/i)).toHaveAttribute("id", "contact-name");
    expect(screen.getByLabelText(/email/i)).toHaveAttribute("id", "contact-email");
    expect(screen.getByLabelText(/message/i)).toHaveAttribute("id", "contact-message");
  });

  it("posts the intent", async () => {
    params = new URLSearchParams("intent=enrollment");
    render(<ContactForm />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    const body = JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body);
    expect(body).toEqual({ name: "Jane", email: "jane@test.com", message: "Hello there", intent: "enrollment" });
  });

  it("shows an alert on a server error", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, json: async () => ({ error: "Failed to send message. Please try again." }) }) as never;
    render(<ContactForm />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Failed to send message.");
  });

  it("shows the success message", async () => {
    render(<ContactForm />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(await screen.findByText("Message sent.")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("We will get back to you soon.");
  });
});
