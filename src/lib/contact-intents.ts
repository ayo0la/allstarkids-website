export const INTENTS = [
  { value: "visit", label: "Book a visit" },
  { value: "enrollment", label: "Enrollment question" },
  { value: "careers", label: "Working here" },
  { value: "other", label: "Something else" },
] as const;

export type IntentValue = (typeof INTENTS)[number]["value"];

export function intentLabel(value: unknown): string | undefined {
  return INTENTS.find((i) => i.value === value)?.label;
}
