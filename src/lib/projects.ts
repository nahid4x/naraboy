// Set confirmed: false to hide a project until you are happy to show it publicly.
// Add a link only if it works. No link means no button.
export type Project = {
  name: string;
  description: string;
  tech: string[];
  links: { label: string; href: string }[];
  confirmed: boolean;
};

export const projects: Project[] = [
  {
    name: "NARA SENTINEL",
    description:
      "Network security and privacy scanner with two modules: network device discovery and hidden camera or recorder detection.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "Nmap", "Docker"],
    links: [],
    confirmed: true,
  },
  {
    name: "NaraDrop",
    description:
      "Peer-to-peer file transfer with automatic device discovery and group room broadcast. Moved from PeerJS to raw WebRTC with Cloudflare Worker signaling.",
    tech: ["WebRTC", "Cloudflare Workers", "JavaScript"],
    links: [{ label: "Live demo", href: "https://naradrop.vercel.app" }],
    confirmed: true,
  },
  {
    name: "LostLink (FindIt)",
    description:
      "Lost and found management system with AI-assisted matching. University team project built as microservices behind an Nginx gateway.",
    tech: ["React", "Node.js", "MongoDB", "Redis", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/nahid4x/lost-and-found-management-system" }],
    confirmed: true,
  },
  {
    name: "NaraWatch",
    description:
      "Real-time watch-party app on Cloudflare Durable Objects with WebRTC voice chat and an Android bridge through Capacitor.",
    tech: ["Cloudflare Durable Objects", "WebRTC", "HLS.js", "Capacitor"],
    links: [],
    confirmed: false,
  },
  {
    name: "BorrowBox",
    description: "Student item borrowing management system with admin and student roles. University coursework.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js"],
    links: [],
    confirmed: false,
  },
];
