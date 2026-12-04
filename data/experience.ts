export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  mode: string;
  location?: string;
  description?: string;
  responsibilities: string[];
  techStack?: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "1",
    company: "HackKro Private Limited",
    position: "Software Developer Intern",
    duration: "November 2026 – Present",
    mode: "Hybrid",
    description:
      "I work on production software at HackKro — the kind with real users, real edge cases, and no patience for 'it works on my machine.'",
    responsibilities: [
      "Build and connect frontend components, backend services, and the APIs that sit between them.",
      "Write reusable code and maintain features that are already live, not just the new ones.",
      "Trace bugs to their root cause and fix them properly with the engineering team.",
    ],
    techStack: ["Frontend", "Backend", "APIs", "Debugging"],
    current: true,
  },
];
