/**
 * @jest-environment node
 */
import { POST } from "@/app/api/contact/route";
import { NextRequest } from "next/server";

const mockSend = jest.fn();
jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: { send: (...args: unknown[]) => mockSend(...args) },
  })),
}));

function makeRequest(body: object) {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    mockSend.mockReset();
    mockSend.mockResolvedValue({ data: { id: "mock-id" }, error: null });
  });

  it("returns 400 when required fields are missing", async () => {
    const req = makeRequest({ name: "Test" });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBeTruthy();
  });

  it("returns 200 and sends email when all fields are valid", async () => {
    const req = makeRequest({ name: "Jane", email: "jane@test.com", message: "Hello!" });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
  });

  it("adds the intent label to the subject and text", async () => {
    const res = await POST(makeRequest({ name: "Jane", email: "jane@test.com", message: "Hi", intent: "visit" }));
    expect(res.status).toBe(200);
    const arg = mockSend.mock.calls[0][0];
    expect(arg.subject).toMatch(/\(Book a visit\)$/);
    expect(arg.text.startsWith("About: Book a visit")).toBe(true);
  });

  it("ignores an unknown intent", async () => {
    const res = await POST(makeRequest({ name: "Jane", email: "jane@test.com", message: "Hi", intent: "nonsense" }));
    expect(res.status).toBe(200);
    const arg = mockSend.mock.calls[0][0];
    expect(arg.subject).toBe("Website message from Jane");
    expect(arg.text).not.toContain("About:");
  });
});
