type MonogramProps = {
  brideInitial?: string;
  groomInitial?: string;
  className?: string;
};

export function Monogram({
  brideInitial = "A",
  groomInitial = "J",
  className = "",
}: MonogramProps) {
  return (
    <div
      className={`font-serif text-4xl leading-none text-rosewood ${className}`}
      aria-label={`${brideInitial} and ${groomInitial}`}
    >
      {brideInitial} <span className="italic text-blush-deep">&amp;</span>{" "}
      {groomInitial}
    </div>
  );
}
