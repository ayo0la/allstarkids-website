export type DaySlot = {
  time: string;
  title: string;
  detail: string;
  now?: string;
  photo?: string;
  photoAlt?: string;
};

export type ParentQuote = { quote: string; firstName: string; room: string };

export type School = {
  name: "All Star Kids Academy";
  address: { street: "4518 Covington Hwy"; city: "Decatur"; state: "GA"; zip: "30035" };
  mapUrl: string;
  phone: { display: "(404) 284-2327"; href: "tel:4042842327" };
  email: "info@allstarkidsacademyga.com";
  opens: "06:00";
  closes: "18:30";
  ages: "8 weeks to 12 years";
  schedule: DaySlot[];
  director?: {
    name: string;
    title: string;
    portrait?: string;
    letter?: string[];
    yearsInFamilyCare?: number;
  };
  quotes: ParentQuote[];
  social: { label: "Facebook" | "Instagram" | "TikTok"; href: string }[];
};

export const school: School = {
  name: "All Star Kids Academy",
  address: { street: "4518 Covington Hwy", city: "Decatur", state: "GA", zip: "30035" },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=4518+Covington+Hwy+Decatur+GA+30035",
  phone: { display: "(404) 284-2327", href: "tel:4042842327" },
  email: "info@allstarkidsacademyga.com",
  opens: "06:00",
  closes: "18:30",
  ages: "8 weeks to 12 years",
  schedule: [
    {
      time: "06:00",
      title: "Doors open",
      detail: "Drop-off starts at 6:00 AM, Monday to Friday.",
      now: "Doors are open and children are arriving.",
    },
    {
      time: "07:00",
      title: "Breakfast",
      detail: "Served from 7:00 to 8:30 AM.",
      now: "Breakfast is being served.",
    },
    {
      time: "08:00",
      title: "Classrooms begin",
      detail: "Most children are in their rooms by 8:00. Late arrivals can still have breakfast until 8:30.",
      now: "Children are in their classrooms.",
    },
    {
      time: "10:30",
      title: "Outside play",
      detail: "About 30 minutes outdoors, starting around 10:00 or 10:30 depending on the room.",
      now: "Children are playing outside.",
    },
    {
      time: "11:00",
      title: "Lunch",
      detail: "Children come back inside for lunch.",
      now: "Lunch is being served.",
    },
    {
      time: "11:45",
      title: "Nap time",
      detail: "Starts at 11:30 or 11:45 depending on the room, and runs until 2:00 PM.",
      now: "It is nap time.",
    },
    {
      time: "14:00",
      title: "Snack",
      detail: "Snack is ready when children wake up.",
      now: "Children are having their snack.",
    },
    {
      time: "14:15",
      title: "Free play and classroom time",
      detail: "Through the afternoon, until pickup.",
      now: "Free play and classroom time.",
    },
    {
      time: "14:45",
      title: "After-schoolers arrive",
      detail: "Between 2:45 and 3:30 PM, with a snack on arrival.",
      now: "After-schoolers are arriving. The other rooms are in free play.",
    },
    {
      time: "16:00",
      title: "Dinner",
      detail: "Dinner starts at 4:00 PM. After-schoolers play outside for about 30 minutes first and eat between 4:15 and 4:45 PM.",
      now: "Dinner is being served.",
    },
    {
      time: "16:45",
      title: "Play until pickup",
      detail: "Pickup is any time of day, until 6:30 PM.",
      now: "Children are playing until pickup.",
    },
    {
      time: "18:30",
      title: "Last pickup",
      detail: "We close at 6:30 PM. Pickup after 6:30 PM has a one-time $45 fee.",
    },
  ],

  quotes: [],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/p/All-Star-Kids-Academy-61565962763578/" },
    { label: "Instagram", href: "https://www.instagram.com/allstarkidsacademy.ga/" },
    { label: "TikTok", href: "https://www.tiktok.com/@allstarkidsacademyga" },
  ],
};
