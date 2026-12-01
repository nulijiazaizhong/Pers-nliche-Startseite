import React, { useEffect, useRef } from "react";
import { Player } from "@remotion/player";
import { Intro } from "./compositions/Intro";

const DURATION_IN_FRAMES = 110;
const FPS = 30;

export function IntroPlayer() {
  const playerRef = useRef(null);

  useEffect(() => {
    // AudioContext 在无用户手势时会阻塞播放循环，initiallyMuted 已规避；
    // 这里再兜底调一次 play，防止 autoPlay 在 StrictMode 下被跳过。
    const t = setTimeout(() => {
      try {
        const api = playerRef.current;
        if (api && !api.isPlaying()) {
          api.play();
        }
      } catch (_) {
        /* ignore */
      }
    }, 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="intro-player" aria-label="晚安标题动画">
      <Player
        ref={playerRef}
        component={Intro}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        compositionWidth={960}
        compositionHeight={540}
        autoPlay
        loop
        initiallyMuted
        controls={false}
        clickToPlay={false}
        doubleClickToFullscreen={false}
        spaceKeyToPlayOrPause={false}
        acknowledgeRemotionLicense
        style={{
          width: "100%",
          aspectRatio: "16 / 9",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "none",
          background: "transparent",
        }}
      />
    </div>
  );
}
