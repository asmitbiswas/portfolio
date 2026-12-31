export interface Project {
  readonly title: string;
  readonly status: string;
  readonly summary: string;
  readonly stack: readonly string[];
}

export const projects: Project[] = [
  {
    title: "NEXUS",
    status: "Under Construction",
    summary: "A premium productivity platform for developers.",
    stack: ["Next.js", "React", "TypeScript"],
  },
  {
    title: "DevVault",
    status: "Under Construction",
    summary: "A modern developer reference hub.",
    stack: ["Next.js", "CSS", "UI Systems"],
  },
];
