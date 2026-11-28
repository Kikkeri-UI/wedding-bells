import { CornerSpray } from "@/components/brand";
import { Countdown } from "@/components/countdown";
import { SiteNav } from "@/components/site-nav";
import { wedding } from "@/lib/wedding";

export default function Home() {
  const { bride, groom, engagement, copy } = wedding;

  return (
    <main className="flex flex-1 flex-col">
      <section
        id="engagement"
        className="relative flex min-h-dvh flex-col items-center overflow-hidden px-6 pb-16 pt-10 text-center sm:px-10 sm:pt-12"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#ffffff_0%,var(--ivory)_58%)]"
        />

        <div className="pointer-events-none absolute -left-8 -top-6 animate-[soft-float_9s_ease-in-out_infinite]">
          <CornerSpray
            className="h-48 w-48 text-blush-deep opacity-80 sm:h-56 sm:w-56"
            aria-hidden
          />
        </div>
        <div
          className="pointer-events-none absolute -right-8 -top-6 animate-[soft-float_10s_ease-in-out_infinite]"
          style={{ animationDelay: "1.2s" }}
        >
          <CornerSpray
            className="h-48 w-48 -scale-x-100 text-blush-deep opacity-80 sm:h-56 sm:w-56"
            aria-hidden
          />
        </div>
        <div className="pointer-events-none absolute -bottom-10 -left-4">
          <CornerSpray
            className="h-40 w-40 -scale-y-100 text-blush-deep opacity-55 sm:h-48 sm:w-48"
            aria-hidden
          />
        </div>
        <div className="pointer-events-none absolute -bottom-10 -right-4">
          <CornerSpray
            className="h-40 w-40 -scale-100 text-blush-deep opacity-55 sm:h-48 sm:w-48"
            aria-hidden
          />
        </div>

        <SiteNav />

        <div className="relative z-10 mt-16 flex flex-1 flex-col items-center justify-center sm:mt-20">
          <p className="animate-[fade-up_0.9s_ease_both] font-sans text-[12px] tracking-[0.42em] uppercase text-rosewood">
            {copy.eyebrow}
          </p>

          <h1 className="mt-4 animate-[fade-up_1s_ease_both] font-serif text-[clamp(3.75rem,12vw,7rem)] font-medium leading-[0.9] text-ink [animation-delay:80ms]">
            {bride.firstName}{" "}
            <span className="italic font-normal text-rosewood">&amp;</span>{" "}
            {groom.firstName}
          </h1>

          <div
            className="mx-auto mt-7 h-px w-16 animate-[fade-up_1s_ease_both] bg-blush-deep [animation-delay:140ms]"
            aria-hidden
          />

          <p className="mt-7 animate-[fade-up_1s_ease_both] font-sans text-[11px] tracking-[0.24em] uppercase text-dust [animation-delay:180ms]">
            {engagement.label}
          </p>
          <p className="mt-2 animate-[fade-up_1s_ease_both] font-serif text-3xl font-medium text-ink sm:text-4xl [animation-delay:220ms]">
            {engagement.displayDate}
          </p>

          <p className="mt-5 max-w-md animate-[fade-up_1s_ease_both] font-serif text-lg italic text-rosewood sm:text-xl [animation-delay:260ms]">
            {copy.supporting}
          </p>

          <Countdown className="mt-10 animate-[fade-up_1.1s_ease_both] [animation-delay:320ms]" />
        </div>
      </section>

      <section
        id="story"
        className="relative border-t border-line bg-petal px-6 py-24 text-center sm:px-10"
      >
        <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-rosewood">
          Our story
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
          A beginning written in soft pink and garden light
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
          We are preparing to celebrate our engagement on{" "}
          {engagement.displayDate}. Details for the day will appear here as
          plans settle — for now, this page holds the date and the countdown
          with you.
        </p>
      </section>

      <footer className="border-t border-line bg-ivory px-6 py-10 text-center">
        <p className="font-serif text-2xl text-ink">
          {bride.initial}{" "}
          <span className="italic text-blush-deep">&amp;</span>{" "}
          {groom.initial}
        </p>
        <p className="mt-2 font-sans text-[11px] tracking-[0.16em] uppercase text-dust">
          Engagement · {engagement.displayDate}
        </p>
      </footer>
    </main>
  );
}
