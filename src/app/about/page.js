import About from "@/components/About";

export const metadata = {
  title: "About CS50x Nepal",
  description: "Learn about CS50x Nepal, its four-week introduction to computer science at IOE Purwanchal Campus, and the community behind the course.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return <About page />;
}
