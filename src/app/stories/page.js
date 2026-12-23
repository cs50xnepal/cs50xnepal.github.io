import Testimonials from "@/components/Testimonials";

export const metadata = { title: "CS50x Nepal Learner Stories", description: "Read learner experiences from the CS50x Nepal computer science course community.", alternates: { canonical: "/stories/" } };

export default function StoriesPage() {
  return <Testimonials page />;
}
