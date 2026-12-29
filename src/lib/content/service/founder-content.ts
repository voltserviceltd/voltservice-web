import founderPhoto from "@/assets/founder/babatunde-kalejaiye.webp";

export const founderContent = {
  name: "Babatunde Kalejaiye",
  role: "Founder and software engineer",
  linkedInUrl: "https://www.linkedin.com/in/babatunde-kalejaiye-729248125/",
  linkedInLabel: "Babatunde on LinkedIn",
  photo: { src: founderPhoto, alt: "Babatunde Kalejaiye, founder of VoltService." },
  /** The home page's short version of the paragraphs below. */
  quote:
    "I founded VoltService to help businesses turn operational problems and product ideas into dependable software. Clients work directly with me throughout the project, with additional specialists brought in when the work requires them.",
  paragraphs: [
    "I founded VoltService to help businesses turn operational problems and product ideas into dependable software. I work across product planning, software development, deployment and long-term technical support.",
    "Clients work directly with me throughout the project, with additional specialists brought in when the work requires them. That means clearer communication, one person accountable, and software that stays maintainable after launch.",
  ],
} as const;
