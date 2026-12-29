export const profile = {
  fullName: "Syed Muhammad Taqi Naqvi",
  displayName: "Taqi Naqvi",
  role: "Full-Stack Developer",
  secondaryRole: "Software Engineer",
  location: "Lahore, Pakistan",
  email: "syedmtaqinaqvi55@gmail.com",
  phone: "+92 315 7577435",
  phoneHref: "tel:+923157577435",
  linkedin: "https://linkedin.com/in/taqi-naqvi-b89867282",
  github: "https://github.com/syedmuhammadtaqinaqvi",
  sharpLine:
    "I build full-stack products that connect the screen to the API, including Staffora on the Apple App Store.",
  finaleNote: [
    "I am an artist of my own will, and I follow that same instinct in the work I make.",
    "I like clear ideas, careful craft, and building things that feel finished.",
    "I work best when the problem is real and the result has to stand on its own.",
  ],
  about: [
    "I'm Taqi, a full-stack developer in Lahore. I like work that leaves the laptop and reaches people, including Staffora on the Apple App Store.",
    "I studied Software Engineering at the University of Lahore, worked at Speedforce Digital, and now work as a Full-Stack Developer on mobile applications at Onyx Tech. Before that I was a Web Developer at SA Enterprises, looking after dispatch operations and the leads that work brought in.",
    "The work I care about is practical. A clear interface, a reliable backend, and Staffora as a product people can actually use.",
  ],
} as const;

export const whyWorkWithMe = [
  {
    title: "Published mobile apps",
    body: "Staffora is published on the Apple App Store.",
  },
  {
    title: "Full-stack delivery",
    body: "I work from the app to the API, with Flutter and TypeScript on the front and Node.js, REST APIs, MongoDB, and Firebase behind them.",
  },
  {
    title: "AI-assisted development",
    body: "I use prompt engineering and AI-assisted tooling in the development workflow, including at Onyx Tech, to support delivery and code quality.",
  },
] as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export type StoreImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const otherWork = [
  {
    name: "Rental Force User App",
    href: "https://play.google.com/store/apps/details?id=com.sfd.rfuser",
  },
  {
    name: "Rental Force Provider App",
    href: "https://play.google.com/store/apps/details?id=com.sfd.rentalforceprovider",
  },
  {
    name: "Fashion Fusion",
    href: "https://fashion-fusion-d75c5.web.app",
  },
  {
    name: "Flavique",
    href: "https://flavique.food",
  },
  {
    name: "ECS KSA",
    href: "https://ecsksa.com",
  },
] as const;

export const staffora = {
  name: "Staffora",
  kicker: "Published · Apple App Store",
  href: "https://apps.apple.com/us/app/staffora/id6841949564",
  hrefLabel: "View on the App Store",
  summary:
    "Staffora is the mobile companion for organisations that already use Staffora HR. Employees sign in with a work account to check attendance, view leave, open payslips, and use the workplace tools their organisation enables. HR and branch administrators can review overview, analytics, approvals, staff, attendance, leave, and payroll.",
  role: "Listed on my resume and published on the Apple App Store.",
  icon: {
    src: "/projects/staffora/icon.webp",
    alt: "Staffora app icon",
    width: 256,
    height: 256,
  },
  shots: [
    {
      src: "/projects/staffora/01.webp",
      alt: "Staffora employee home screenshot from the App Store",
      width: 600,
      height: 1304,
    },
    {
      src: "/projects/staffora/02.webp",
      alt: "Staffora duty roster screenshot from the App Store",
      width: 600,
      height: 1304,
    },
    {
      src: "/projects/staffora/03.webp",
      alt: "Staffora HR home screenshot from the App Store",
      width: 600,
      height: 1304,
    },
    {
      src: "/projects/staffora/04.webp",
      alt: "Staffora sign-in screenshot from the App Store",
      width: 600,
      height: 1304,
    },
  ],
} as const;

export const skillGroups = [
  {
    title: "Languages",
    items: ["Dart", "TypeScript", "JavaScript", "C++", "Python (Basic)", "SQL"],
  },
  {
    title: "Mobile and frontend",
    items: [
      "Flutter",
      "Android and iOS",
      "Cross-platform development",
      "Next.js",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    title: "Backend and data",
    items: [
      "REST APIs",
      "Node.js",
      "MongoDB",
      "Firebase Authentication",
      "Firestore",
      "Cloud Storage",
      "Hosting",
      "Push Notifications",
    ],
  },
  {
    title: "Tools and practices",
    items: [
      "Git / GitHub",
      "Cursor",
      "Claude Code",
      "Warp",
      "AI-assisted development",
      "Prompt engineering",
      "Agile / Scrum",
      "CMS management",
    ],
  },
  {
    title: "Collaboration",
    items: ["Cross-functional collaboration", "Agile / Scrum", "Code review"],
  },
  {
    title: "Publishing",
    items: ["Google Play Store", "Apple App Store"],
  },
] as const;

export const experience = [
  {
    role: "Full-Stack Developer, Mobile Applications",
    company: "Onyx Tech",
    location: "Lahore",
    dates: "April 2026 — Present",
    points: [
      "I work with a cross-functional mobile team on sprint planning, code review, and production Flutter delivery.",
      "I design and build REST APIs with Node.js and MongoDB, then connect them to Flutter and TypeScript front ends.",
      "I use prompt engineering to bring AI-assisted tooling into the workflow, supporting team velocity and code quality.",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "Speedforce Digital",
    location: "Lahore",
    dates: "June 2025 — March 2026",
    points: [
      "I integrated Firebase Authentication, Firestore, Cloud Storage, Hosting, and Push Notifications for secure, scalable backends.",
      "I designed and developed cross-platform Android and iOS work in Flutter, with attention to performance and responsive UI.",
      "I worked in an agile team across sprint planning, code reviews, and feature delivery.",
    ],
  },
  {
    role: "Web Developer",
    company: "SA Enterprises",
    location: "Lahore",
    dates: "October 2024 — March 2025",
    points: [
      "I developed, managed, and maintained the company's dispatch operations work, ensuring uptime, performance, and accurate content.",
      "I owned lead generation, improving forms and traffic flow so qualified leads reached the sales team.",
    ],
  },
] as const;

export const education = [
  {
    credential: "Bachelor's Degree, Software Engineering",
    school: "University of Lahore",
    dates: "Fall 2021 — Fall 2025",
  },
  {
    credential: "F.Sc, Pre-Engineering",
    school: "Cheneb College Jhang",
    dates: "2018 — 2020",
  },
  {
    credential: "Matriculation",
    school: "Cadet College Jhang",
    dates: "2016 — 2018",
  },
] as const;
