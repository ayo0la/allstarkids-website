export type Program = {
  id: string;
  name: string;
  ages?: string;
  description: string;
};

export const programs: Program[] = [
  {
    id: "georgia-pre-k",
    name: "Georgia Pre-K",
    ages: "4 year olds",
    description:
      "Georgia's Pre-K Program is funded by the state and free for eligible Georgia children who are four on or before September 1. We are an approved provider.",
  },
  {
    id: "after-school",
    name: "After School",
    ages: "5 to 12 years",
    description: "After school care in the School Age Room, Monday to Friday until 6:30 PM.",
  },
  {
    id: "summer-eaglets",
    name: "Summer Camp: Eaglets",
    ages: "5 to 7 years",
    description: "Our summer camp group for younger school-age children.",
  },
  {
    id: "summer-eagles",
    name: "Summer Camp: Eagles",
    ages: "8 to 12 years",
    description: "Our summer camp group for older children.",
  },
];
