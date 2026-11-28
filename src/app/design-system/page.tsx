import { CornerSpray, Monogram, Peony, Sprig } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { brandColors, typeRoles } from "@/lib/tokens";
import Link from "next/link";

export default function DesignSystemPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:px-10">
      <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-rosewood">
        Design system
      </p>
      <h1 className="mt-3 font-serif text-5xl font-medium leading-none text-ink sm:text-6xl">
        A light-pink floral system
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Tokens, type, and motifs for Wedding Bells. Use these before building
        pages so every surface stays in the same family.
      </p>
      <p className="mt-3">
        <Link
          href="/"
          className="font-sans text-xs tracking-[0.16em] uppercase text-rosewood underline-offset-4 hover:underline"
        >
          Back to home
        </Link>
      </p>

      <section className="mt-14">
        <h2 className="font-serif text-3xl font-medium text-ink">Color</h2>
        <p className="mt-2 max-w-lg text-sm text-muted-foreground">
          Blush is the primary. Sage stays inside drawings. Rosewood carries
          emphasis in type.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {brandColors.map((color) => (
            <figure key={color.token} className="overflow-hidden border border-line">
              <div
                className="h-24"
                style={{ backgroundColor: color.hex }}
                aria-hidden
              />
              <figcaption className="bg-card px-3 py-3">
                <p className="font-sans text-sm text-ink">{color.name}</p>
                <p className="mt-1 font-sans text-[11px] tracking-wide text-muted-foreground">
                  {color.hex}
                </p>
                <p className="mt-1 font-sans text-[11px] text-rosewood">
                  {color.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl font-medium text-ink">Typography</h2>
        <div className="mt-6 grid gap-8 border-t border-line pt-6 md:grid-cols-3">
          {typeRoles.map((face) => (
            <article key={face.name}>
              <p className="font-sans text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
                {face.name}
              </p>
              <p className="mt-1 text-sm text-rosewood">{face.role}</p>
              <p className={`mt-4 ${face.className}`}>{face.sample}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl font-medium text-ink">Motifs</h2>
        <p className="mt-2 max-w-lg text-sm text-muted-foreground">
          Line drawings only. Prefer blush for flowers and sage for leaves.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <figure className="flex min-h-48 flex-col items-center justify-center gap-3 border border-line bg-card p-4">
            <Peony className="h-24 w-24 text-blush-deep" />
            <figcaption className="font-sans text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
              Peony
            </figcaption>
          </figure>
          <figure className="flex min-h-48 flex-col items-center justify-center gap-3 border border-line bg-card p-4">
            <Sprig className="h-36 w-auto" />
            <figcaption className="font-sans text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
              Garden sprig
            </figcaption>
          </figure>
          <figure className="flex min-h-48 flex-col items-center justify-center gap-3 border border-line bg-card p-4">
            <CornerSpray className="h-28 w-28 text-blush-deep" />
            <figcaption className="font-sans text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
              Corner spray
            </figcaption>
          </figure>
          <figure className="flex min-h-48 flex-col items-center justify-center gap-3 border border-line bg-card p-4">
            <Monogram />
            <figcaption className="font-sans text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
              Monogram
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl font-medium text-ink">
          Components
        </h2>
        <p className="mt-2 max-w-lg text-sm text-muted-foreground">
          shadcn Button, themed with blush primary and rosewood accent.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button>View invitation</Button>
          <Button variant="secondary">Details</Button>
          <Button variant="outline">Gallery</Button>
          <Button variant="ghost">Story</Button>
          <Button variant="link">RSVP</Button>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl font-medium text-ink">Usage</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="border border-line bg-petal p-8">
            <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-rosewood">
              Soft panel
            </p>
            <p className="mt-3 font-serif text-3xl text-ink">Petal surface</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Use for countdown cells and quiet bands.
            </p>
          </div>
          <div className="border border-line bg-blush p-8">
            <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-ink">
              Primary action
            </p>
            <p className="mt-3 font-serif text-3xl text-ink">Blush button</p>
            <p className="mt-2 text-sm text-ink/80">
              Primary fills stay blush; text stays ink.
            </p>
          </div>
        </div>
        <div className="relative mt-4 overflow-hidden border border-line bg-ivory px-8 py-12 text-center">
          <CornerSpray
            className="pointer-events-none absolute -left-4 -top-4 h-36 w-36 text-blush-deep opacity-80"
            aria-hidden
          />
          <CornerSpray
            className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 -scale-x-100 text-blush-deep opacity-80"
            aria-hidden
          />
          <p className="font-sans text-[11px] tracking-[0.42em] uppercase text-rosewood">
            The wedding of
          </p>
          <p className="mt-2 font-serif text-5xl font-medium leading-none text-ink sm:text-6xl">
            Aria <span className="italic text-rosewood">&amp;</span> Julian
          </p>
          <p className="mt-4 font-script text-2xl text-rosewood">
            until we are engaged
          </p>
        </div>
      </section>
    </main>
  );
}
