"use client";

import type { MediaRatio } from "@/types/media";
import { getMediaFrameClassName } from "@/lib/media/ratios";
import "./media.css";

type MediaFrameProps = {
  ratio: MediaRatio;
  className?: string;
  children: React.ReactNode;
};

export function MediaFrame({ ratio, className = "", children }: MediaFrameProps) {
  return (
    <div
      className={`${getMediaFrameClassName(ratio)} ${className}`.trim()}
      data-ratio={ratio}
    >
      <div className="media-frame__inner">{children}</div>
    </div>
  );
}
