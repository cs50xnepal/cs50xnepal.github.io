// Shared site metadata, internal routes, and external resources.
export const site = {
  name: "CS50x Nepal",
  course: "CS50x: Introduction to Computer Science",
  tagline: "The golden duck has returned.",
  description:
    "Explore computer science and programming through CS50x Nepal, a four-week course at IOE Purwanchal Campus, developed by Nitik Rauniyar.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://nitikrauniyar1.github.io/cs50x-nepal"),
};

export const links = {
  enroll: "/enroll",
  syllabus: "/syllabus",
  localTeam: "/team",
  codeOfConduct: "/code-of-conduct",
  hackathon: "https://cs50xnepal.ioepc.edu.np/hackathon",
  excess: "https://excess.ioepc.edu.np/",
  previousEdition: "https://cs50xnepal.vercel.app/",
  harvardCourse: "https://cs50.harvard.edu/x/",
  certificate: "https://cs50.harvard.edu/x/certificate/",
  youtube: "https://www.youtube.com/@cs50xnepal",
  facebook: "https://www.facebook.com/profile.php?id=61554706883546&mibextid=kFxxJD",
  x: "https://x.com/CS50xNepal?t=zhIVQxpn57jrtVVsYZJG0w&s=09",
  linkedin: "https://www.linkedin.com/company/cs50x-nepal/",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Course", href: "/course" },
  { label: "Syllabus", href: "/syllabus" },
  { label: "Instructors", href: "/team" },
  { label: "Stories", href: "/stories" },
  { label: "FAQs", href: "/faqs" },
];

export const footerGroups = [
  {
    title: "Reference sites",
    items: [
      { label: "Harvard CS50x", href: links.harvardCourse },
      { label: "IOE Purwanchal Campus", href: "https://www.ioepc.edu.np/" },
      { label: "EXCESS Nepal", href: "https://excess.ioepc.edu.np/" },
      { label: "Robotics Club", href: "https://robotics.ioepc.edu.np/" },
    ],
  },
  {
    title: "Useful links",
    items: [
      { label: "Code of Conduct", href: links.codeOfConduct },
      { label: "CS50x Nepal syllabus", href: links.syllabus },
      { label: "Instructors", href: links.localTeam },
      { label: "CS50x certificate information", href: links.certificate },
    ],
  },
  {
    title: "Useful tools",
    items: [
      { label: "Visual Studio Code", href: "https://vscode.dev/" },
      { label: "CS50 Codespace", href: "https://cs50.dev/" },
      { label: "CS50 Ed", href: "https://cs50.edx.org/ed" },
      { label: "Gradebook", href: "https://cs50.me/cs50x" },
    ],
  },
];

