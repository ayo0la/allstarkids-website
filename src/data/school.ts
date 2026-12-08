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
  ages: "12 weeks to 12 years";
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
  ages: "12 weeks to 12 years",
  schedule: [
    {
      time: "06:00",
      title: "Doors open",
      detail: "Drop-off starts at 6:00 AM, Monday to Friday.",
      photo: "/classrooms/infant-room.webp",
      photoAlt: "The Infant Room",
    },
    {
      time: "18:30",
      title: "Last pickup",
      detail: "We close at 6:30 PM.",
      photo: "/classrooms/school-age-room.webp",
      photoAlt: "The School Age Room",
    },
  ],
  quotes: [],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/p/All-Star-Kids-Academy-61565962763578/" },
    { label: "Instagram", href: "https://www.instagram.com/allstarkidsacademy.ga/" },
    { label: "TikTok", href: "https://www.tiktok.com/@allstarkidsacademyga" },
  ],
};
