"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePrefersReducedMotion } from "@/lib/media/hooks/usePrefersReducedMotion";
import type { MediaRatio, ResolvedPosterAsset, ResolvedVideoAsset } from "@/types/media";
import { MediaFrame } from "./MediaFrame";
import { PosterImage } from "./PosterImage";
import { useActiveVideo } from "./ActiveVideoProvider";

type VideoPlayerProps = {
  id: string;
  ratio: MediaRatio;
  poster: ResolvedPosterAsset;
  source?: ResolvedVideoAsset;
  autoPlayInView?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  className?: string;
};

export function VideoPlayer({
  id,
  ratio,
  poster,
  source,
  autoPlayInView = false,
  loop = true,
  muted = true,
  controls = false,
  className = "",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { register, unregister, requestPlay, activeId, pauseAll } = useActiveVideo();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const canAutoPlay = autoPlayInView && !prefersReducedMotion && Boolean(source);

  const ensureSourceLoaded = useCallback(() => {
    const video = videoRef.current;
    if (!video || !source || isLoaded) {
      return;
    }

    video.src = source.resolvedSrc;
    video.load();
    setIsLoaded(true);
  }, [isLoaded, source]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    register(id, video);
    return () => unregister(id);
  }, [id, register, unregister]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !canAutoPlay) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }

        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          ensureSourceLoaded();
          void requestPlay(id);
        } else if (activeId === id) {
          pauseAll();
        }
      },
      { threshold: [0, 0.4, 0.8] },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [activeId, canAutoPlay, ensureSourceLoaded, id, pauseAll, requestPlay]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const handlePlaying = () => setHasStarted(true);
    const handlePause = () => {
      if (video.currentTime === 0) {
        setHasStarted(false);
      }
    };

    video.addEventListener("playing", handlePlaying);
    video.addEventListener("pause", handlePause);
    return () => {
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  const handlePlayClick = useCallback(async () => {
    if (!source || prefersReducedMotion) {
      return;
    }

    ensureSourceLoaded();
    await requestPlay(id);
  }, [ensureSourceLoaded, id, prefersReducedMotion, requestPlay, source]);

  const showPoster = !hasStarted || prefersReducedMotion || !source;

  return (
    <MediaFrame ratio={ratio} className={className}>
      <div ref={containerRef} className="video-player">
        {source ? (
          <video
            ref={videoRef}
            className="video-player__video"
            poster={poster.resolvedSrc}
            playsInline
            muted={muted}
            loop={loop}
            controls={controls}
            preload="none"
          />
        ) : null}

        {showPoster ? (
          <div className="video-player__poster">
            <PosterImage poster={poster} />
            {source && prefersReducedMotion ? (
              <button
                type="button"
                className="video-player__play-button"
                onClick={handlePlayClick}
                aria-label="Reproducir vídeo"
              >
                Play
              </button>
            ) : null}
          </div>
        ) : null}

        {activeId === id ? <span className="video-player__rec" aria-hidden /> : null}
      </div>
    </MediaFrame>
  );
}
