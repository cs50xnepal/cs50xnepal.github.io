import Reveal from "./Reveal";

export default function Team({ page = false }) {
  const MainHeading = page ? "h1" : "h2";
  const InstructorHeading = page ? "h2" : "h3";

  return (
    <section id="team" className="bg-gold-pale py-16 sm:py-20">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-crimson">People behind CS50x Nepal</p>
            <MainHeading className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Meet the people behind the website.
            </MainHeading>
            <p className="mt-5 text-ink-mute">
              CS50x Nepal is made possible by its learning community. The website was designed and developed by Nitik Rauniyar.
            </p>
          </div>
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            <li>
              <Reveal className="group interactive-card glass-surface flex min-w-0 gap-3 rounded-2xl p-4 sm:gap-5 sm:p-6">
                <span aria-hidden="true" className="team-avatar flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-crimson/10 font-display text-xl font-bold tracking-wide text-crimson ring-1 ring-inset ring-crimson/15 sm:h-24 sm:w-24 sm:text-2xl">
                  NR
                </span>
                <div className="min-w-0">
                  <InstructorHeading className="break-words font-display text-2xl font-bold sm:text-3xl">
                    Nitik Rauniyar
                  </InstructorHeading>
                  <p className="mt-1 break-words text-sm font-semibold text-gold-deep">
                    Website developer
                  </p>
                  <p className="mt-3 break-words text-sm leading-relaxed text-ink-mute">
                    Nitik Rauniyar designed and developed the CS50x Nepal website to make course information, the syllabus, and enrollment details easy to find.
                  </p>
                  <a href="https://nitikrauniyar.com.np/" rel="me" className="mt-3 inline-block font-semibold text-crimson underline underline-offset-4">
                    Visit Nitik Rauniyar’s website
                  </a>
                </div>
              </Reveal>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
