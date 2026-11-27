import React, { useEffect, useRef, useState } from "react";
import { isImageMedia } from "../../lib/sourceAttribution";

// Module-level manager for active playing videos (cap at 3 concurrent streams)
const MAX_CONCURRENT_VIDEOS = 3;
const activeVideos = new Set<HTMLVideoElement>();

function registerPlaying(video: HTMLVideoElement) {
  if (activeVideos.has(video)) return;
  if (activeVideos.size >= MAX_CONCURRENT_VIDEOS) {
    // Evict the first video in the set (the oldest or furthest)
    const oldest = activeVideos.values().next().value;
    if (oldest) {
      oldest.pause();
      activeVideos.delete(oldest);
    }
  }
  activeVideos.add(video);
}

function unregisterPlaying(video: HTMLVideoElement) {
  activeVideos.delete(video);
}

export interface LazyVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src?: string;
  poster?: string;
  className?: string;
  rootMargin?: string;
}

export function LazyVideo({
  src,
  poster,
  className = "",
  rootMargin = "100px",
  loop = true,
  muted = true,
  playsInline = true,
  autoPlay = true,
  ...rest
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isNear, setIsNear] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Check user preferences for data saving or reduced motion
  const shouldSkipAutoPlay = React.useMemo(() => {
    if (typeof window === "undefined") return false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as any;
    const saveData = Boolean(nav?.connection?.saveData);
    return reducedMotion || saveData;
  }, []);

  // IntersectionObserver to load video source when within rootMargin (100px)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsNear(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsNear(true);
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  // IntersectionObserver to manage playback when visible vs scrolled out
  useEffect(() => {
    if (!isNear || shouldSkipAutoPlay || hasError) return;
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;

    const playObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          registerPlaying(video);
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
        } else {
          video.pause();
          unregisterPlaying(video);
          setIsPlaying(false);
        }
      },
      { threshold: 0.1 }
    );

    playObserver.observe(video);

    return () => {
      playObserver.disconnect();
      if (video) {
        video.pause();
        unregisterPlaying(video);
      }
    };
  }, [isNear, shouldSkipAutoPlay, hasError]);

  const handleError = () => {
    setHasError(true);
    if (videoRef.current) {
      unregisterPlaying(videoRef.current);
    }
  };

  const isImg = isImageMedia(src);

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* Poster image shown first, as fallback, or while video warms up */}
      {poster && (
        <img
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${
            (isPlaying || isImg) && !hasError ? "opacity-0" : "opacity-100"
          }`}
        />
      )}

      {/* When media is an animated WebP/GIF image, render img tag for native fluid playback */}
      {isNear && src && !hasError && isImg && (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={handleError}
          className="w-full h-full object-cover"
        />
      )}

      {/* Video element instantiated when media is a video stream */}
      {isNear && src && !hasError && !shouldSkipAutoPlay && !isImg && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          loop={loop}
          muted={muted}
          playsInline={playsInline}
          preload="auto"
          onError={handleError}
          onLoadedData={() => setIsPlaying(true)}
          onCanPlay={() => setIsPlaying(true)}
          onPlay={() => setIsPlaying(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            poster ? (isPlaying ? "opacity-100" : "opacity-0") : "opacity-100"
          }`}
          {...rest}
        />
      )}

      {/* Ambient subtle loader shimmer if no poster and video not loaded yet */}
      {!poster && !isPlaying && !isImg && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent animate-pulse pointer-events-none" />
      )}
    </div>
  );
}
