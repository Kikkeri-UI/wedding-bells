import Image from "next/image";
import { cn } from "@/lib/utils";

type OvalPortraitProps = {
  src: string;
  alt: string;
  className?: string;
};

export function OvalPortrait({ src, alt, className }: OvalPortraitProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[22rem] sm:mx-0 sm:max-w-[26rem] lg:max-w-[30rem]",
        className,
      )}
    >
      {/* Double oval frame */}
      <div className="rounded-full border-2 border-blush-deep/80 p-2.5 sm:p-3">
        <div className="overflow-hidden rounded-full border border-rosewood/25 bg-paper p-1">
          <div className="relative aspect-[3/4] overflow-hidden rounded-full">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              quality={95}
              sizes="(max-width: 640px) 352px, (max-width: 1024px) 416px, 480px"
              className="object-cover object-[center_12%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
