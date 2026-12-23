import FullSyllabus from "@/components/FullSyllabus";

export const metadata = { title: "Full CS50x Nepal Syllabus", description: "Browse the CS50x Nepal course syllabus, including weekly topics, programming languages, and hands-on workshops.", alternates: { canonical: "/syllabus/" } };

export default function SyllabusPage() {
  return <FullSyllabus />;
}
