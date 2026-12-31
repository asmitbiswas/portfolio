export interface JourneyEntry {
  readonly period: string;
  readonly role: string;
  readonly description: string;
  readonly current: boolean;
}

export const journey: JourneyEntry[] = [
  {
    period: "2025 to now",
    role: "Developer and designer",
    description: "Building real projects and improving every day.",
    current: true,
  },
  {
    period: "2024 to 2025",
    role: "Freelance frontend developer",
    description: "Worked on client projects.",
    current: false,
  },
  {
    period: "2023 to 2024",
    role: "Started learning development",
    description: "Exploring code and design.",
    current: false,
  },
];

export const journeySignOff = "Keep coding.";
