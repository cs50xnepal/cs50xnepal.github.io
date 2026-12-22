import Reveal from "./Reveal";

const instructors = Array.from({ length: 6 }, (_, index) => ({
  name: "XYZ",
  role: "Lorem ipsum dolor sit amet",
  bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.",
  id: index,
}));

export default function Team({ page = false }) {
  const MainHeading = page ? "h1" : "h2";
  const InstructorHeading = page ? "h2" : "h3";

  return (
    <section id="team" className="bg-gold-pale py-16 sm:py-20">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-crimson">Instructors</p>
            <MainHeading className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Meet the people behind the duck.
            </MainHeading>
            <p className="mt-5 text-ink-mute">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
            </p>
          </div>
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {instructors.map((instructor) => (
              <li key={instructor.id}>
                <Reveal delay={instructor.id * 0.045} className="group interactive-card glass-surface flex min-w-0 gap-3 rounded-2xl p-3 sm:gap-5 sm:p-4">
                  <span aria-hidden="true" className="team-avatar flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-crimson/10 font-display text-xl font-bold tracking-wide text-crimson ring-1 ring-inset ring-crimson/15 sm:h-24 sm:w-24 sm:text-2xl">
                    XYZ
                  </span>
                  <div className="min-w-0">
                    <InstructorHeading className="break-words font-display text-xl font-bold sm:text-2xl">
                      {instructor.name}
                    </InstructorHeading>
                    <p className="mt-0.5 break-words text-sm font-semibold text-gold-deep">
                      {instructor.role}
                    </p>
                    <p className="mt-2 break-words text-sm leading-relaxed text-ink-mute">
                      {instructor.bio}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
