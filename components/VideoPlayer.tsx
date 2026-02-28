"use client";

import { useState } from "react";
import Image from "next/image";

interface VideoPlayerProps {
  videoId: string;
  thumbnailUrl: string;
  alt: string;
  locale: any;
}

export default function VideoPlayer({ videoId, thumbnailUrl, alt, locale }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="absolute inset-0 w-full h-full">
      {playing ? (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={locale.videoPlayer.iframeTitle}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="relative w-full h-full cursor-pointer group" onClick={() => setPlaying(true)}>
          <Image src={thumbnailUrl} alt={alt} fill className="object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
            <div className="flex items-center justify-center w-16 h-16 rounded-full transition-transform group-hover:scale-110"
              style={{ backgroundColor: "var(--amber-bg)" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                viewBox="0 0 24 24"
                fill="#1a1a1a"
              >
                <path d="M3 22v-20l18 10-18 10z" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
