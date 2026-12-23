import Enrollment from "@/components/Enrollment";

export const metadata = { title: "Enroll in CS50x Nepal", description: "View enrollment information for CS50x Nepal, a local introduction to computer science at IOE Purwanchal Campus.", alternates: { canonical: "/enroll/" } };

export default function EnrollmentPage() {
  return <Enrollment />;
}
