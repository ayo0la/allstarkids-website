import Hero from "@/components/home/hero";
import DayTimeline from "@/components/home/day-timeline";
import RoomsStrip from "@/components/home/rooms-strip";
import PreKBand from "@/components/home/pre-k-band";
import StoryTeaser from "@/components/home/story-teaser";
import ParentQuotes from "@/components/home/parent-quotes";
import Visit from "@/components/home/visit";
import { school } from "@/data/school";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <DayTimeline schedule={school.schedule} />
      <RoomsStrip />
      <PreKBand />
      <StoryTeaser director={school.director} />
      <ParentQuotes quotes={school.quotes} />
      <Visit />
    </main>
  );
}
