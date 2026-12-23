import Course from "@/components/Course";

export const metadata = {
  title: "Computer Science Course Outcomes",
  description: "See what students learn in CS50x Nepal, from C, Python, and SQL to algorithms, data structures, and web programming.",
  alternates: { canonical: "/course/" },
};

export default function CoursePage() {
  return <Course page />;
}
