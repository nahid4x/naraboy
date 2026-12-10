// Single source of truth for verified public site info.
// Add only details you have confirmed. Leave anything unconfirmed out.
export const site = {
  name: "NAHID",
  title: "Cybersecurity Researcher & Developer",
  description:
    "Researching, developing, and securing modern digital systems through cybersecurity expertise and software engineering.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  github: "https://github.com/nahid4x",
  email: "n4xpower@gmail.com",
} as const;
