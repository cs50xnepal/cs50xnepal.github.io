import { ArrowDown, ArrowUpRight } from "lucide-react";
import Img from "./Img";
import ExtLink from "./ExtLink";
import Reveal from "./Reveal";
import { images } from "@/config/images";
import { links, site } from "@/data/links";
import { syllabus } from "@/data/courses";
import { instructors } from "@/data/instructors";
import { mentors, guestSpeakers } from "@/data/mentors";

const team = instructors.length + mentors.length + guestSpeakers.length;

export default function Hero() {
  const stats = [
    { value: String(syllabus.length), label: "weeks, from Python to a team project" },
    { value: String(team), label: "instructors, mentors and guest speakers" },
    { value: "IOE", label: "Purwanchal Campus" },
  ];
  return (
    <section id="top" className="relative overflow-hidden pt-20 sm:pt-24 lg:pt-28">
      <div className="container-x grid min-w-0 items-center gap-7 pb-10 sm:gap-10 sm:pb-12 lg:grid-cols-2 lg:gap-8 lg:pb-16">
        <div className="min-w-0">
          <Reveal>
            <p className="eyebrow mb-5 inline-flex max-w-full items-center gap-2 rounded-full bg-gold/25 px-3 py-1.5 text-ink sm:mb-6">
              <span className="hero-course-dot h-2 w-2 rounded-full bg-crimson" aria-hidden="true" />
              <span className="truncate">{site.course}</span>
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display text-[clamp(2.5rem,7.5vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-crimson sm:text-[clamp(3.5rem,7vw,4.5rem)] lg:text-[4rem]">
              The golden duck
              <br />
              has <span className="relative whitespace-nowrap"><span className="relative z-10">returned.</span><span className="absolute inset-x-0 bottom-1 z-0 h-3 bg-gold sm:h-4" aria-hidden="true" /></span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-mute sm:mt-6 sm:text-lg">
              Dive into the fundamentals of artificial intelligence through the renowned CS50 curriculum, now adapted for
              students in Nepal and guided by instructors from Purwanchal Campus.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <ExtLink href={links.enroll} className="btn-gold w-full sm:w-auto">
                Enrollment status <ArrowUpRight size={16} aria-hidden="true" />
              </ExtLink>
              <ExtLink href={links.syllabus} className="btn-ghost w-full sm:w-auto">
                See the syllabus <ArrowDown size={16} aria-hidden="true" />
              </ExtLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative min-w-0">
          <div className="hero-art-stage relative mx-auto w-full max-w-[640px] px-1 sm:px-0">
            <Img
              src={images.hero.main}
              alt="CS50 Nepal duck mascot with a laptop, computer science books, and Himalayan mountains"
              width={1252}
              height={731}
              className="duck-float relative z-10 block h-auto w-full object-contain drop-shadow-[0_20px_34px_rgba(15,23,42,0.2)]"
              priority
            />
          </div>
        </Reveal>
      </div>

      <div className="glass-surface border-y border-ink/10">
        <dl className="container-x grid divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="interactive-row flex min-w-0 items-center gap-3 py-5 sm:gap-4 sm:py-6 md:px-5 md:first:pl-0 lg:px-6">
              <dt className="shrink-0 font-display text-3xl font-bold sm:text-4xl">{s.value}</dt>
              <dd className="min-w-0 text-sm leading-relaxed text-ink-mute">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
