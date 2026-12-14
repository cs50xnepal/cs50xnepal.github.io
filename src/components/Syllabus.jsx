"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ExtLink from "./ExtLink";
import { courseInfo, syllabus } from "@/data/courses";
import { links } from "@/data/links";

export default function Syllabus() {
  const [active, setActive] = useState(0);
  const week = syllabus[active];
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };
  const stagger = reduceMotion
    ? { hidden: {}, visible: {} }
    : { hidden: {}, visible: { transition: { staggerChildren: 0.075, delayChildren: 0.08 } } };

  const onKeyDown = (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + dir + syllabus.length) % syllabus.length;
    setActive(next);
    document.getElementById(`week-tab-${next}`)?.focus();
  };

  return (
    <section id="syllabus" className="bg-sand py-16 sm:py-20">
      <div className="container-x">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <motion.p variants={reveal} className="eyebrow text-crimson">Syllabus</motion.p>
            <motion.h2 variants={reveal} className="mt-4 font-display text-4xl font-bold sm:text-5xl">Five weeks, one clear path.</motion.h2>
            <motion.p variants={reveal} className="mt-4 max-w-2xl text-ink-mute">A local introduction to computer science, from Scratch and C to databases and web applications.</motion.p>
          </div>
          <motion.div variants={reveal} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
            <ExtLink href={links.syllabus} className="btn-ghost">
              Full syllabus <ArrowUpRight size={16} aria-hidden="true" />
            </ExtLink>
          </motion.div>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} className="mt-8 flex flex-wrap gap-2" aria-label="Course format">
          {[courseInfo.duration, courseInfo.frequency, courseInfo.sessionLength, courseInfo.mode].map((item) => (
            <motion.span variants={reveal} key={item} whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }} className="rounded-full border border-ink/10 bg-white/40 px-4 py-2 text-sm text-ink-mute">{item}</motion.span>
          ))}
        </motion.div>

        <div className="mt-8 grid min-w-0 gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} role="tablist" aria-label="Course weeks" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid gap-2 lg:flex lg:flex-col">
            {syllabus.map((w, i) => (
              <motion.button
                variants={reveal}
                key={w.week}
                id={`week-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls="week-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                whileHover={reduceMotion ? undefined : { x: i === active ? 0 : 4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                className={`syllabus-tab w-full min-w-0 rounded-2xl border px-5 py-4 text-left ${
                  i === active ? "border-crimson-fill bg-crimson-fill text-white" : "glass-control hover:border-crimson/50"
                }`}
              >
                <span className={`eyebrow block ${i === active ? "text-white/80" : "text-ink-mute"}`}>Week {w.week}</span>
                <span className="mt-1 block font-display text-lg font-bold leading-snug">{w.title}</span>
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            layout={!reduceMotion}
            transition={{ layout: { duration: reduceMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] } }}
            id="week-panel"
            role="tabpanel"
            aria-labelledby={`week-tab-${active}`}
            className="glass-surface min-w-0 overflow-hidden rounded-3xl p-6 sm:p-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow text-crimson">Week {week.week}</p>
                <h3 className="mt-2 font-display text-3xl font-bold">{week.title}</h3>
                <p className="mt-3 max-w-2xl text-ink-mute">{week.summary}</p>
                <motion.div variants={stagger} initial="hidden" animate="visible" className="mt-6 grid gap-5 md:grid-cols-2">
                  {week.days.map((d, i) => (
                    <motion.div variants={reveal} key={d.title} className="min-w-0 border-t-2 border-ink pt-4">
                      <p className="font-mono text-xs text-ink-mute">{d.session || `SESSION ${i + 1}`}</p>
                      <h4 className="mt-1 break-words font-display text-xl font-bold">{d.title}</h4>
                      {d.topics.length > 0 && (
                        <ul className="mt-3 space-y-2 text-sm">
                          {d.topics.map((t) => (
                            <li key={t} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}
                      {d.activities?.length > 0 && (
                        <div className="mt-4 rounded-2xl bg-crimson/5 p-4">
                          <p className="eyebrow text-crimson">Projects &amp; activities</p>
                          <ul className="mt-2 space-y-1 text-sm text-ink-mute">
                            {d.activities.map((activity) => <li key={activity}>• {activity}</li>)}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
