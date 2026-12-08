export type Room = {
  id: string;
  name: string;
  ages?: string;
  color: string;
  photo: string;
  description: string;
};

export const rooms: Room[] = [
  {
    id: "infant",
    name: "Infant Room",
    ages: "12 weeks to 12 months",
    color: "#8ec3e6",
    photo: "/classrooms/infant-room.webp",
    description: "Cribs along the wall, a rocking chair, and a big blue rug for floor time.",
  },
  {
    id: "toddlers",
    name: "Toddlers Room",
    ages: "12 to 24 months",
    color: "#9bd58a",
    photo: "/classrooms/toddlers-room.webp",
    description: "The green room, with a tree painted on the wall and a number rug on the floor.",
  },
  {
    id: "explorers",
    name: "Explorers Room",
    ages: "2 to 2½ years",
    color: "#e9e4d8",
    photo: "/classrooms/explorers-room.webp",
    description: "Bright and open, with low tables and yellow chairs sized for two year olds.",
  },
  {
    id: "busy-bees",
    name: "Busy Bees",
    ages: "2½ to 3 years",
    color: "#a9cdea",
    photo: "/classrooms/busy-bees.webp",
    description: "An indoor slide, a shape rug, and tables for small groups.",
  },
  {
    id: "gummy-bears",
    name: "Gummy Bears",
    ages: "3 to 5 years",
    color: "#bcb6dc",
    photo: "/classrooms/gummy-bears.webp",
    description: "The lavender room with the red curtains.",
  },
  {
    id: "pre-k",
    name: "Pre-K Room",
    color: "#9fb1c9",
    photo: "/classrooms/pre-k-room.webp",
    description:
      "Home of our Georgia Pre-K class, with an alphabet rug and learning centers around the room.",
  },
  {
    id: "school-age",
    name: "School Age Room",
    ages: "5 to 12 years",
    color: "#f3cf4d",
    photo: "/classrooms/school-age-room.webp",
    description: "The yellow room. Big tables for after school and summer camp.",
  },
];
