export interface Profile {
  readonly name: string;
  readonly age: number;
  readonly location: string;
  readonly availability: string;
  readonly aboutBio: string;
  readonly email: string;
  readonly githubUser: string;
  readonly githubUrl: string;
  readonly sessionYear: number;
  readonly fallbackContributions: number;
}

export const profile: Profile = {
  name: "Asmit Biswas",
  age: 13,
  location: "India",
  availability: "Open to new projects",
  aboutBio:
    "I’m 13 yr old Asmit, a developer, designer and creator based in India. I love building things for the web, learning new technologies, and exploring code, design and music.",
  email: "asmitbiswas1308@gmail.com",
  githubUser: "asmitbiswas",
  githubUrl: "https://github.com/asmitbiswas",
  sessionYear: 2027,
  fallbackContributions: 13,
};
