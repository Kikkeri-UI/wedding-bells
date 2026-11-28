import type { SVGProps } from "react";
import { PeonyPaths } from "./peony-paths";

type SprigProps = SVGProps<SVGSVGElement> & {
  title?: string;
};

export function Sprig({ title = "Garden sprig", ...props }: SprigProps) {
  return (
    <svg
      viewBox="0 0 80 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <g stroke="var(--sage)" strokeWidth="1.2">
        <path d="M40 210 C42 150 38 90 40 16" />
        <ellipse
          cx="28"
          cy="60"
          rx="12"
          ry="6"
          transform="rotate(-30 28 60)"
        />
        <ellipse
          cx="54"
          cy="88"
          rx="13"
          ry="6"
          transform="rotate(28 54 88)"
        />
        <ellipse
          cx="26"
          cy="116"
          rx="12"
          ry="6"
          transform="rotate(-34 26 116)"
        />
        <ellipse
          cx="55"
          cy="146"
          rx="13"
          ry="6"
          transform="rotate(32 55 146)"
        />
        <ellipse
          cx="30"
          cy="176"
          rx="11"
          ry="5.5"
          transform="rotate(-24 30 176)"
        />
      </g>
      <g transform="translate(4 -8) scale(0.6)" className="text-blush-deep">
        <PeonyPaths />
      </g>
    </svg>
  );
}
