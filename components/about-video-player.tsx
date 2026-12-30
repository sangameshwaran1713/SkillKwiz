"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handleStartPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback: keep native controls visible if browser blocks programmatic play
        setHasStarted(false);
      });
    }
  };

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-200 bg-black">
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        controls
        playsInline
        preload="metadata"
        poster="/images/aboutpage/about_video_thumbnail.jpg"
        onPlay={() => setHasStarted(true)}
        onEnded={() => setHasStarted(false)}
      >
        <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!hasStarted && (
        <button
          type="button"
          onClick={handleStartPlay}
          aria-label="Play SkillKwiz video"
          className="group absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] focus-visible:ring-inset"
        >
          <span className="w-20 h-20 rounded-full bg-[#00418d]/95 group-hover:bg-[#00418d] group-hover:scale-105 transition-all flex items-center justify-center shadow-xl">
            <Play className="w-9 h-9 text-white fill-white ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
