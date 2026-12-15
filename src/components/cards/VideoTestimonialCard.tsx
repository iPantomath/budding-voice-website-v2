"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/utils/cn";

export interface VideoTestimonialCardProps {
  youtubeId: string;
  name: string;
  role: string;
  /** Portrait cards stretch to fill their grid row from lg up. */
  orientation: "portrait" | "landscape";
  className?: string;
}

const EMBED_ORIGIN = "https://www.youtube-nocookie.com";
const PAUSE_COMMAND = JSON.stringify({ event: "command", func: "pauseVideo", args: [] });

const pauseOtherVideos = () => {
  document
    .querySelectorAll<HTMLIFrameElement>("iframe[data-testimonial-video]")
    .forEach((frame) => frame.contentWindow?.postMessage(PAUSE_COMMAND, EMBED_ORIGIN));
};

const VideoTestimonialCard = ({
  youtubeId,
  name,
  role,
  orientation,
  className,
}: VideoTestimonialCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const title = `Video testimonial from ${name}, ${role}`;

  return (
    <figure
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-md",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full bg-black",
          orientation === "portrait"
            ? "aspect-[9/16] lg:aspect-auto lg:flex-1"
            : "aspect-video"
        )}
      >
        {isPlaying ? (
          <iframe
            data-testimonial-video
            src={`${EMBED_ORIGIN}/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              pauseOtherVideos();
              setIsPlaying(true);
            }}
            aria-label={`Play ${title}`}
            className="group absolute inset-0 h-full w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-orange"
          >
            <Image
              src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
              alt=""
              fill
              sizes={
                orientation === "portrait"
                  ? "(min-width: 1024px) 40vw, 384px"
                  : "(min-width: 1024px) 60vw, 100vw"
              }
              className="object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange text-white shadow-lg transition-transform group-hover:scale-110">
                <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="border-t border-light-grey px-5 py-4">
        <p className="font-semibold text-text-primary">{name}</p>
        <p className="text-sm text-text-secondary">{role}</p>
      </figcaption>
    </figure>
  );
};

export { VideoTestimonialCard };
