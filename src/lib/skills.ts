// Publish only skills you can defend in an interview.
// Set confirmed: false to hide a skill until you verify it. Hidden items are not rendered.
export const skillGroups = [
  {
    title: "Cybersecurity",
    items: [
      { name: "Penetration Testing", confirmed: true },
      { name: "Network Security", confirmed: true },
      { name: "Vulnerability Assessment", confirmed: true },
      { name: "System Hardening", confirmed: true },
      { name: "Malware Analysis", confirmed: false },
      { name: "Threat Intelligence", confirmed: false },
    ],
  },
  {
    title: "Development",
    items: [
      { name: "Software Development", confirmed: true },
      { name: "Python", confirmed: true },
      { name: "JavaScript", confirmed: true },
      { name: "Bash", confirmed: true },
    ],
  },
  {
    title: "Security Tools",
    items: [
      { name: "Kali Linux", confirmed: true },
      { name: "Metasploit", confirmed: true },
      { name: "Burp Suite", confirmed: true },
      { name: "Nmap", confirmed: true },
      { name: "Wireshark", confirmed: true },
    ],
  },
];
