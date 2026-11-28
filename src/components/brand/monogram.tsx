type MonogramProps = {
  brideInitial?: string;
  groomInitial?: string;
  className?: string;
};

export function Monogram({
  brideInitial = "N",
  groomInitial = "S",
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
