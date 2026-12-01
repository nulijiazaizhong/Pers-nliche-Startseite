import React, { useEffect, useRef } from "react";
import { Player } from "@remotion/player";
import { Intro } from "./compositions/Intro";

const DURATION_IN_FRAMES = 110;
const FPS = 30;

export function IntroPlayer() {
  const playerRef = useRef(null);
  const reduceMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ).current;

  useEffect(() => {
    document.documentElement.classList.add("intro-ok");

    if (reduceMotion) return;

    // AudioContext can block autoplay before a gesture; retry once.
    const t = setTimeout(() => {
      try {
        const api = playerRef.current;
        if (api && !api.isPlaying()) api.play();
      } catch (_) {
        /* player not ready yet */
      }
    }, 100);
    return () => clearTimeout(t);
  }, [reduceMotion]);

  return (
    <div className="intro-player" aria-hidden="true">
      <Player
        ref={playerRef}
        component={Intro}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        compositionWidth={960}
        compositionHeight={480}
        autoPlay={!reduceMotion}
        loop
        initiallyMuted
        controls={false}
        clickToPlay={false}
        doubleClickToFullscreen={false}
        spaceKeyToPlayOrPause={false}
        acknowledgeRemotionLicense
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
