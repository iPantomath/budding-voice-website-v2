import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { GalleryVideo } from "./GalleryVideo";
import { cn } from "@/utils/cn";

/**
 * Tile shapes on the collage grid (2 columns on mobile, 4 from md up):
 * - feature: full width on mobile, 2×2 block from md
 * - tall:    1 column × 2 rows
 * - wide:    2 columns × 1 row
 * - standard: 1×1
 */
export type MediaCollageLayout = "feature" | "tall" | "wide" | "standard";

interface MediaCollageBaseItem {
  src: string;
  alt: string;
  caption?: string;
  layout?: MediaCollageLayout;
  /** Tailwind object-position class to keep the subject in frame when cropped. */
  focus?: string;
}

export interface MediaCollageImageItem extends MediaCollageBaseItem {
  type: "image";
}

export interface MediaCollageVideoItem extends MediaCollageBaseItem {
  type: "video";
  poster: string;
}

export type MediaCollageItem = MediaCollageImageItem | MediaCollageVideoItem;

export interface MediaCollageProps {
  items: MediaCollageItem[];
  className?: string;
}

const LAYOUT_CLASSES: Record<MediaCollageLayout, string> = {
  feature: "col-span-2 md:row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
  standard: "",
};

const LAYOUT_SIZES: Record<MediaCollageLayout, string> = {
  feature: "(min-width: 768px) 50vw, 100vw",
  tall: "(min-width: 768px) 25vw, 50vw",
  wide: "(min-width: 768px) 50vw, 100vw",
  standard: "(min-width: 768px) 25vw, 50vw",
};

const MediaCollage = ({ items, className }: MediaCollageProps) => {
  return (
    <div
      className={cn(
        "grid grid-flow-row-dense grid-cols-2 auto-rows-[9rem] gap-3",
        "sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-4 md:auto-rows-[10rem] lg:auto-rows-[13rem] xl:auto-rows-[14rem]",
        className
      )}
    >
      {items.map((item, index) => {
        const layout = item.layout ?? "standard";

        return (
          <Reveal
            key={item.src}
            index={index}
            delay={0.04}
            className={LAYOUT_CLASSES[layout]}
          >
            <figure className="group relative h-full w-full overflow-hidden rounded-xl bg-light-grey">
              {item.type === "video" ? (
                <GalleryVideo
                  src={item.src}
                  poster={item.poster}
                  label={item.alt}
                  className={item.focus}
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={LAYOUT_SIZES[layout]}
                  className={cn(
                    "object-cover transition-transform duration-300 group-hover:scale-105",
                    item.focus
                  )}
                />
              )}
              {item.caption && (
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <p className="text-xs font-medium text-white sm:text-sm">
                    {item.caption}
                  </p>
                </figcaption>
              )}
            </figure>
          </Reveal>
        );
      })}
    </div>
  );
};

export { MediaCollage };
