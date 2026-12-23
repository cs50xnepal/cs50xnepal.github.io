import Team from "@/components/Team";

export const metadata = {
  title: "Website Developer and Team",
  description: "Meet the people behind CS50x Nepal and learn about Nitik Rauniyar, the developer of the CS50x Nepal website.",
  alternates: { canonical: "/team/" },
};

export default function TeamPage() {
  return <Team page />;
}
