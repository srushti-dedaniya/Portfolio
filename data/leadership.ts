export interface LeadershipItem {
  id: string;
  role: string;
  title: string;
  description: string;
}

export const leadership: LeadershipItem[] = [
  {
    id: "1",
    role: "Core Organizer",
    title: "TATTVA — Student Project Showcase",
    description:
      "Core organizer for TATTVA, the college's student project showcase — managing planning, coordination, and execution for a large-scale event.",
  },
  {
    id: "2",
    role: "Hackathon Organizer",
    title: "CREATHON",
    description:
      "Co-managed CREATHON, a college hackathon with a $50,000 prize pool — handling registration, promotions, and participant coordination.",
  },
  {
    id: "3",
    role: "Organizing Team",
    title: "University Fair — International Exposure",
    description:
      "Helped run a University Fair with around 1,500 students and delegates from five countries, supporting international collaboration and outreach.",
  },
  {
    id: "4",
    role: "Organizing Team",
    title: "HR Meet 3.O — Industry Interaction",
    description:
      "Assisted with HR Meet 3.O, coordinating sessions and logistics for 50+ HR professionals and strengthening industry-academia engagement.",
  },
  {
    id: "5",
    role: "Participant",
    title: "Hackathon Competitor",
    description:
      "Competed in 6+ national and inter-college hackathons, building prototypes across IoT, web development, and AI under tight deadlines.",
  },
];
