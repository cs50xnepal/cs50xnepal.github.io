"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  course,
  courseCalendar,
  courseDescription,
  courseInfo,
  learningOutcomes,
  prerequisites,
  recommendedBackground,
  requiredMaterials,
  syllabus,
} from "@/data/courses";

export default function FullSyllabus() {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] } } };
  const stagger = reduceMotion
    ? { hidden: {}, visible: {} }
    : { hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };

  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <motion.header variants={stagger} initial="hidden" animate="visible" className="mb-10 max-w-3xl">
          <motion.p variants={reveal} className="eyebrow text-crimson">Course syllabus</motion.p>
          <motion.h1 variants={reveal} className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">{course.title}</motion.h1>
          <motion.p variants={reveal} className="mt-4 leading-relaxed text-ink-mute">{courseDescription}</motion.p>
        </motion.header>

        <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} aria-labelledby="course-info-heading" className="mb-8">
          <motion.h2 variants={reveal} id="course-info-heading" className="mb-4 font-display text-2xl font-bold">Course information</motion.h2>
          <motion.dl variants={stagger} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {Object.entries({
              Duration: courseInfo.duration,
              Frequency: courseInfo.frequency,
              Session: courseInfo.sessionLength,
              Mode: courseInfo.mode,
              Audience: courseInfo.audience,
            }).map(([label, value]) => (
              <motion.div variants={reveal} whileHover={reduceMotion ? undefined : { y: -4 }} key={label} className="interactive-card glass-surface rounded-2xl p-4">
                <dt className="eyebrow text-ink-mute">{label}</dt>
                <dd className="mt-2 font-semibold">{value}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.section>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} className="mb-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <motion.section variants={reveal} whileHover={reduceMotion ? undefined : { y: -4 }} className="interactive-card glass-surface rounded-3xl p-6">
            <h2 className="font-display text-xl font-bold">Course requisites</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-mute">{prerequisites}</p>
            <h3 className="mt-6 font-display text-lg font-bold">Recommended background</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-mute">
              {recommendedBackground.map((item) => <li key={item} className="flex gap-2"><span className="text-crimson" aria-hidden="true">•</span>{item}</li>)}
            </ul>
          </motion.section>
          <motion.section variants={reveal} whileHover={reduceMotion ? undefined : { y: -4 }} className="interactive-card glass-surface rounded-3xl p-6">
            <h2 className="font-display text-xl font-bold">Required materials</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-mute">No physical textbook required. Students should have access to:</p>
            <ul className="mt-3 space-y-2 text-sm text-ink-mute">
              {requiredMaterials.map((item) => <li key={item} className="flex gap-2"><span className="text-crimson" aria-hidden="true">•</span>{item}</li>)}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink-mute">IDEs, CS50’s own resources and other technologies will be introduced throughout the course.</p>
          </motion.section>
          <motion.section variants={reveal} whileHover={reduceMotion ? undefined : { y: -4 }} className="interactive-card glass-surface rounded-3xl p-6 lg:col-span-1">
            <h2 className="font-display text-xl font-bold">Student learning outcomes</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-mute">
              {learningOutcomes.map((item) => <li key={item} className="flex gap-2"><span className="mt-1 text-crimson" aria-hidden="true">✓</span><span>{item}</span></li>)}
            </ul>
          </motion.section>
        </motion.div>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={stagger} aria-labelledby="calendar-heading" className="mb-12">
          <motion.div variants={reveal} className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow text-crimson">At a glance</p>
              <h2 id="calendar-heading" className="mt-2 font-display text-2xl font-bold">Course calendar</h2>
            </div>
            <p className="text-sm text-ink-mute"><span className="font-semibold text-ink">O</span> = Online classes&nbsp;&nbsp; <span className="font-semibold text-ink">P</span> = Physical classes</p>
          </motion.div>
          <div className="overflow-hidden rounded-3xl border border-ink/10 glass-surface">
            <motion.ul variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} className="divide-y divide-ink/10">
              {courseCalendar.map((item) => (
                <motion.li variants={reveal} key={`${item.week}-${item.title}`} className="interactive-row flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
                  <div className="min-w-0">
                    <p className="eyebrow text-ink-mute">{item.session ? `${item.week} · ${item.session}` : item.week}</p>
                    <p className="mt-1 font-semibold">{item.title}</p>
                  </div>
                  {item.type !== "—" && <span className="rounded-full border border-crimson/25 bg-crimson/5 px-3 py-1 font-mono text-xs font-semibold text-crimson">{item.type}</span>}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.section>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} className="mb-6">
          <motion.p variants={reveal} className="eyebrow text-crimson">Topics, sessions &amp; activities</motion.p>
          <motion.h2 variants={reveal} className="mt-2 font-display text-3xl font-bold">Detailed syllabus</motion.h2>
        </motion.div>
        <div className="space-y-6">
          {syllabus.map((week, weekIndex) => (
            <motion.article
              key={week.week}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.62, delay: weekIndex * 0.035, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="interactive-card glass-surface rounded-3xl p-6 sm:p-8"
            >
              <p className="eyebrow text-crimson">Week {week.week}</p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{week.title}</h2>
              <p className="mt-2 max-w-3xl text-ink-mute">{week.summary}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {week.days.map((day, index) => (
                  <section key={day.title} className="min-w-0 border-t-2 border-gold pt-4">
                    <p className="font-mono text-xs text-ink-mute">{day.session || `SESSION ${index + 1}`}</p>
                    <h3 className="mt-1 break-words font-display text-xl font-bold">{day.title}</h3>
                    {day.topics.length > 0 && (
                      <ul className="mt-3 space-y-2 text-sm text-ink-mute">
                        {day.topics.map((topic) => (
                          <li key={topic} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    )}
                    {day.activities?.length > 0 && (
                      <div className="mt-5 rounded-2xl bg-crimson/5 p-4">
                        <h4 className="eyebrow text-crimson">Projects &amp; exercises</h4>
                        <ul className="mt-2 space-y-1.5 text-sm text-ink-mute">
                          {day.activities.map((activity) => <li key={activity}>• {activity}</li>)}
                        </ul>
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
