const enrollmentForm = "https://docs.google.com/forms/d/e/1FAIpQLSeTuBJ9SyZOzbyakISq0lXBNNtcDVLYeD5Sy1dc1IZYxoh5vg/viewform?embedded=true";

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
        </header>

        <div className="glass-surface overflow-hidden rounded-3xl p-2 sm:p-3">
          <iframe
            src={enrollmentForm}
            title="CS50x Nepal enrollment form"
            loading="lazy"
            scrolling="no"
            className="h-[1900px] w-full overflow-hidden rounded-2xl border-0 bg-white md:h-[1500px]"
          />
        </div>
      </div>
    </section>
  );
}
