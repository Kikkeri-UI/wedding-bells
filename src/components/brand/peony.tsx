import type { SVGProps } from "react";
import { PeonyPaths } from "./peony-paths";

type PeonyProps = SVGProps<SVGSVGElement> & {
  title?: string;
};

export function Peony({ title = "Peony", ...props }: PeonyProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <PeonyPaths />
    </svg>
  );
}
