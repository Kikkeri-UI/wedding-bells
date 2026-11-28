const links = [
  { href: "#engagement", label: "Engagement" },
  { href: "#story", label: "Story" },
] as const;

export function SiteNav() {
  return (
    <nav
      aria-label="Primary"
      className="relative z-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="font-sans text-[11px] tracking-[0.2em] uppercase text-dust transition-colors hover:text-rosewood"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
