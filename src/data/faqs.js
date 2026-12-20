import { links } from "./links";

export const faqs = [
  {
    q: "When and where is CS50x Nepal held?",
    a: "This is a four-week, in-person course at IOE Purwanchal Campus. Check the enrollment page and CS50x Nepal's social channels for dates and venue updates.",
    cta: { label: "Check enrollment updates", href: links.enroll },
  },
  {
    q: "Is CS50x Nepal suitable for beginners?",
    a: "Yes. No prior programming experience is required. Curiosity, regular practice, and access to a laptop will help you get the most out of the course.",
  },
  {
    q: "How do I enroll in CS50x Nepal?",
    a: "Registration is open. Submit the enrollment form on the enrollment page to apply.",
    cta: { label: "Go to enrollment", href: links.enroll },
  },
  {
    q: "What topics and programming languages are covered?",
    a: "The local syllabus moves from computational thinking and C to memory, data structures, Python, SQL, and web development with HTML, CSS, JavaScript, and Flask.",
    cta: { label: "Open the full syllabus", href: links.syllabus },
  },
  {
    q: "How much time should I set aside each week?",
    a: "The course has two to three in-person sessions per week, each about 1.5 hours long. Plan additional time between sessions to practise and work on course activities.",
  },
  {
    q: "Are there assignments or exams?",
    a: "The course includes practical programming activities and a final project. Any assessment or submission details for an edition will be shared with enrolled learners.",
  },
  {
    q: "Can I get a Harvard certificate by taking CS50x Nepal?",
    a: "CS50x Nepal is a local course inspired by Harvard's CS50x; participation here does not itself grant a Harvard certificate. Harvard certificate requirements are listed on its official CS50x page.",
    cta: { label: "CS50x certificate information", href: links.certificate },
  },
  {
    q: "What computer or software do I need?",
    a: "Bring a laptop that can connect to the internet. The course introduces the programming tools you need, including Harvard's browser-based CS50 Codespace.",
    cta: { label: "Open CS50 Codespace", href: "https://cs50.dev/" },
  },
  {
    q: "Can I take the local course at my own pace?",
    a: "The local course follows a scheduled, in-person timetable, so learners should plan to attend sessions and keep up with the weekly activities. Harvard's online CS50x is a separate course with its own schedule and requirements.",
    cta: { label: "Visit Harvard CS50x", href: links.harvardCourse },
  },
  {
    q: "Where can I find the course rules?",
    a: "Everyone taking part in CS50x Nepal is expected to follow the course Code of Conduct.",
    cta: { label: "Read the Code of Conduct", href: links.codeOfConduct },
  },
];
