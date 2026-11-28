import type { SVGProps } from "react";
import { PeonyPaths } from "./peony-paths";

type CornerSprayProps = SVGProps<SVGSVGElement> & {
  title?: string;
};

export function CornerSpray({
  title = "Corner spray",
  ...props
}: CornerSprayProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <g stroke="currentColor" strokeWidth="1.1" className="text-blush-deep">
        <path d="M8 172 C40 140 30 80 70 60 C96 48 90 20 120 12" />
        <path d="M20 168 C60 150 48 110 88 96" />
      </g>
      <g stroke="var(--sage)" strokeWidth="1.1">
        <ellipse
          cx="78"
          cy="78"
          rx="16"
          ry="7"
          transform="rotate(-40 78 78)"
        />
        <ellipse
          cx="104"
          cy="58"
          rx="14"
          ry="6"
          transform="rotate(-10 104 58)"
        />
        <ellipse
          cx="52"
          cy="112"
          rx="15"
          ry="6"
          transform="rotate(-60 52 112)"
        />
      </g>
      <g transform="translate(96 0) scale(0.58)" className="text-blush-deep">
        <PeonyPaths />
      </g>
    </svg>
  );
}
