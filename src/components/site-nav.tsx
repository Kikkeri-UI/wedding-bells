import { cn } from "@/lib/utils";

const links = [
  { href: "#engagement", label: "Engagement" },
  { href: "#story", label: "Story" },
] as const;

type SiteNavProps = {
  className?: string;
};

export function SiteNav({ className }: SiteNavProps) {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        "relative z-10 flex flex-wrap items-center gap-x-7 gap-y-2",
        className,
      )}
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="font-sans text-[11px] tracking-[0.2em] uppercase text-ink/70 transition-colors hover:text-rosewood"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
