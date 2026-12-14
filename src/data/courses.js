// Course copy and syllabus for CS50xNepal: Introduction to Computer Science.
export const course = {
  title: "CS50xNepal: Introduction to Computer Science",
  intro:
    "A local adaptation inspired by Harvard University's CS50x: Introduction to Computer Science.",
  aboutHeading: "A five-week introduction to computer science.",
  aboutBody:
    "The course introduces students to the intellectual ideas behind computer science, helping them understand technology and explore further topics.",
};

export const outcomes = [
  { title: "Core concepts", text: "Explain fundamental computer science concepts." },
  { title: "Algorithms", text: "Design algorithms to solve computational problems." },
  { title: "C programming", text: "Write small to medium-sized programs in C." },
  { title: "Memory", text: "Understand how memory and arrays work." },
  { title: "Data structures", text: "Understand basic data structures and algorithms." },
  { title: "Git and GitHub", text: "Use Git and GitHub for project management." },
];

export const courseInfo = {
  duration: "5 Weeks",
  frequency: "2–3 Days per Week",
  sessionLength: "1.5 Hours per Session",
  mode: "Physical In-Person Classes",
  audience: "First Year Engineering Students",
};

export const courseDescription =
  "This course is a local adaptation inspired by Harvard University's CS50x: Introduction to Computer Science. The course aims to introduce students to the intellectual ideas behind Computer Science, helping them better understand technologies and explore other topics.";

export const prerequisites = "None. Students with no prior programming experience are welcome.";
export const recommendedBackground = [
  "Basic Computer Literacy",
  "Curiosity and Willingness to Learn",
];
export const requiredMaterials = [
  "Personal Laptop (Windows/Linux/macOS)",
  "Internet Connection",
];

export const learningOutcomes = [
  "Explain fundamental computer science concepts.",
  "Design algorithms to solve computational problems.",
  "Write small to medium-sized programs in C.",
  "Understand how memory and arrays work.",
  "Understand basic data structures and algorithms.",
  "Use Git and GitHub for project management.",
  "Build simple web pages using HTML, CSS and JavaScript.",
  "Store and query information using SQL.",
  "Understand how web applications work.",
  "Feel prepared and motivated to complete the official Harvard CS50x course.",
];

export const courseCalendar = [
  { week: "Workshop", title: "Git and GitHub Workshop", type: "O/P" },
  { week: "Orientation", title: "Orientation & Introduction to CS50", type: "—" },
  { week: "Week 1", title: "Scratch and Introduction to C Programming", type: "P", session: "Session 1" },
  { week: "Week 1", title: "Review of C + Arrays and Strings", type: "P", session: "Session 2" },
  { week: "Week 2", title: "Memory and Pointers", type: "P", session: "Session 3" },
  { week: "Week 2", title: "Data Structures and Algorithms", type: "P", session: "Session 4" },
  { week: "Week 3", title: "Python as a Higher-Level Language", type: "P", session: "Session 5" },
  { week: "Week 3", title: "SQL and Databases", type: "P", session: "Session 6" },
  { week: "Week 4", title: "HTML, CSS and JavaScript", type: "P", session: "Session 7" },
  { week: "Week 4", title: "Flask and Web Applications", type: "P", session: "Session 8" },
  { week: "Week 5", title: "Project Workshop, Showcase and End of Session", type: "P" },
];

export const syllabus = [
  {
    week: 1,
    title: "Computational Thinking",
    summary: "Build a foundation in algorithms, programming logic, C, arrays and strings.",
    days: [
      {
        title: "Scratch and Introduction to C Programming",
        session: "Session 1",
        topics: ["Algorithms", "Abstraction", "Variables", "Conditionals", "Loops", "Events", "Input and Output"],
        activities: ["Build a Scratch Game", "Temperature Converter", "Basic Calculator"],
      },
      {
        title: "Arrays and Strings",
        session: "Session 2",
        topics: ["Short Review of C from Previous Session", "Arrays", "Strings", "Character Data", "Searching Arrays"],
        activities: ["Number Guessing Game", "Prime Number Checker", "Student Marks System"],
      },
    ],
  },
  {
    week: 2,
    title: "Computer Science Under the Hood",
    summary: "Explore memory, pointers, data structures and algorithmic performance.",
    days: [
      {
        title: "Memory and Pointers",
        session: "Session 3",
        topics: ["RAM vs Storage", "Variables in Memory", "Addresses", "Pointers", "Dynamic Memory Basics"],
        activities: ["Memory Simulations"],
      },
      {
        title: "Data Structures and Algorithms",
        session: "Session 4",
        topics: ["Linear Search", "Binary Search", "Sorting", "Big O Notation", "Linked Lists (Conceptual)"],
        activities: ["Search Race Simulation", "Sorting Visualization"],
      },
    ],
  },
  {
    week: 3,
    title: "Higher-Level Languages and Data",
    summary: "Move into Python and learn how applications store and query information.",
    days: [
      {
        title: "Python as a Higher-Level Language",
        session: "Session 5",
        topics: ["Why CS50 Moves from C to Python", "Comparing C and Python", "Lists", "Dictionaries", "Rapid Prototyping"],
        activities: ["Rewrite Earlier C Programs in Python"],
      },
      {
        title: "SQL and Databases",
        session: "Session 6",
        topics: ["Relational Databases", "Tables", "Queries", "CRUD Operations"],
        activities: ["Student Information Database"],
      },
    ],
  },
  {
    week: 4,
    title: "Web Programming",
    summary: "Create interactive web pages and understand the foundations of web applications.",
    days: [
      {
        title: "HTML, CSS and JavaScript",
        session: "Session 7",
        topics: ["Structure of Web Pages", "Forms", "Styling", "Layouts", "DOM Manipulation", "Interactivity"],
        activities: ["Personal Portfolio Website", "Interactive Quiz"],
      },
      {
        title: "Flask and Web Applications",
        session: "Session 8",
        topics: ["Client-Server Architecture", "Routing", "Templates", "Dynamic Content"],
        activities: ["Student Directory System"],
      },
    ],
  },
  {
    week: 5,
    title: "Project Workshop",
    summary: "Bring concepts together, complete a project and showcase what you have learned.",
    days: [
      {
        title: "Project Workshop, Showcase and End of Session",
        session: "Session 9",
        topics: ["Project Planning", "Implementation", "Review and Debugging", "Final Presentation"],
        activities: ["Build a Final Project", "Project Showcase"],
      },
    ],
  },
];
