"use client";

import { useRef } from "react";

export default function VoiceGuide({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  // audio logic still exists if you ever want to trigger it later
  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  return (
    <>
      {/* Button removed intentionally */}
      <audio ref={audioRef} src={src} />
    </>
  );
}