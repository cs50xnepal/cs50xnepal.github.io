import { ArrowUpRight } from "lucide-react";
import ExtLink from "./ExtLink";

const enrollmentForm = "https://docs.google.com/forms/d/e/1FAIpQLSeTuBJ9SyZOzbyakISq0lXBNNtcDVLYeD5Sy1dc1IZYxoh5vg/viewform?embedded=true";
const standaloneForm = enrollmentForm.replace("?embedded=true", "");

export default function Enrollment() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <header className="mb-8 max-w-3xl">
          <p className="eyebrow text-crimson">Enrollment</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Registration is open
          </h1>
          <p className="mt-4 leading-relaxed text-ink-mute">
            Complete the form below to apply for CS50x Nepal: Introduction to Computer Science.
          </p>
          <ExtLink href={standaloneForm} className="btn-gold mt-5">
            Open form in a new tab <ArrowUpRight size={16} aria-hidden="true" />
          </ExtLink>
        </header>

        <div className="glass-surface rounded-3xl p-2 sm:p-3">
          <iframe
            src={enrollmentForm}
            title="CS50x Nepal enrollment form"
            loading="lazy"
            scrolling="auto"
            className="h-[78svh] min-h-[620px] w-full overscroll-contain rounded-2xl border-0 bg-white sm:h-[82svh] sm:min-h-[700px]"
          />
        </div>
      </div>
    </section>
  );
}
