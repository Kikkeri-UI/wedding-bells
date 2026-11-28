export function PeonyPaths() {
  return (
    <>
      <g stroke="currentColor" strokeWidth="1.15" fill="none">
        <circle cx="60" cy="60" r="10" />
        <ellipse cx="60" cy="38" rx="12" ry="18" />
        <ellipse cx="60" cy="82" rx="12" ry="18" />
        <ellipse cx="38" cy="60" rx="18" ry="12" />
        <ellipse cx="82" cy="60" rx="18" ry="12" />
        <ellipse
          cx="44"
          cy="44"
          rx="14"
          ry="16"
          transform="rotate(-40 44 44)"
        />
        <ellipse
          cx="76"
          cy="44"
          rx="14"
          ry="16"
          transform="rotate(40 76 44)"
        />
        <ellipse
          cx="44"
          cy="76"
          rx="14"
          ry="16"
          transform="rotate(40 44 76)"
        />
        <ellipse
          cx="76"
          cy="76"
          rx="14"
          ry="16"
          transform="rotate(-40 76 76)"
        />
      </g>
      <circle cx="60" cy="60" r="3.5" fill="currentColor" stroke="none" />
    </>
  );
}
