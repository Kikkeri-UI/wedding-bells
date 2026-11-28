import Link from "next/link";
import { CornerSpray } from "@/components/brand";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <CornerSpray
        className="pointer-events-none absolute -left-6 -top-4 h-44 w-44 text-blush-deep opacity-70"
        aria-hidden
      />
      <CornerSpray
        className="pointer-events-none absolute -right-6 -top-4 h-44 w-44 -scale-x-100 text-blush-deep opacity-70"
        aria-hidden
      />

      <p className="font-sans text-[11px] tracking-[0.42em] uppercase text-rosewood">
        Wedding Bells
      </p>
      <h1 className="mt-4 font-serif text-6xl font-medium leading-none text-ink sm:text-7xl">
        Design system
        <span className="mt-2 block italic text-rosewood">first</span>
      </h1>
      <p className="mt-6 max-w-md text-muted-foreground">
        Color, type, and floral motifs are in place. Open the living style guide
        to review them before we build the landing page.
      </p>
      <Link
        href="/design-system"
        className="mt-10 bg-blush px-7 py-3 font-sans text-xs tracking-[0.18em] uppercase text-ink transition-colors hover:bg-blush-deep"
      >
        View design system
      </Link>
    </main>
  );
}
