import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Hero headline animation — about 3.7s at 30fps.
 * Frame 0 already shows content so autoplay delays never flash white.
 * Heading gradient follows the design system: #FFFFFF → #9B9B9B, text only.
 */
export const Intro = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const nameSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
    durationInFrames: 35,
  });
  const nameScale = interpolate(nameSpring, [0, 0.7, 1], [0.4, 1.08, 1]);
  const nameOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enProgress = spring({
    frame: frame - 14,
    fps,
    config: { damping: 18, stiffness: 70 },
  });
  const letterSpacing = interpolate(enProgress, [0, 1], ["0.06em", "0.3em"]);
  const enOpacity = interpolate(frame, [14, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 20, stiffness: 60 },
  });

  const bioOpacity = interpolate(frame, [40, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bioY = interpolate(frame, [40, 66], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mottoOpacity = interpolate(frame, [56, 84], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mottoY = interpolate(frame, [56, 84], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sparkles = [
    { x: 0.14, y: 0.26, delay: 26, size: 4 },
    { x: 0.86, y: 0.3, delay: 38, size: 3 },
    { x: 0.18, y: 0.76, delay: 48, size: 3 },
    { x: 0.82, y: 0.72, delay: 32, size: 4 },
  ];

  const fontSizeName = Math.round(Math.min(width * 0.13, 96));
  const fontSizeSub = Math.round(Math.min(width * 0.03, 20));

  return (
    <AbsoluteFill
      style={{
        background: "transparent",
        fontFamily: '"Manrope", "LXGW WenKai", "PingFang SC", sans-serif',
        overflow: "hidden",
      }}
    >
      {sparkles.map((s, i) => {
        const t = interpolate(
          frame,
          [s.delay, s.delay + 18, s.delay + 55],
          [0, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const tw = 0.55 + Math.sin((frame + i * 14) / 9) * 0.45;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.x * 100}%`,
              top: `${s.y * 100}%`,
              width: s.size,
              height: s.size,
              borderRadius: "50%",
              background: "#FFFFFF",
              opacity: t * tw * 0.7,
              transform: `scale(${0.6 + t * 0.4})`,
            }}
          />
        );
      })}

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "32px 40px",
        }}
      >
        <div
          style={{
            fontSize: fontSizeName,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "0.04em",
            background: "linear-gradient(90deg, #FFFFFF 0%, #9B9B9B 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            opacity: nameOpacity,
            transform: `scale(${nameScale})`,
          }}
        >
          晚安
        </div>

        <div
          style={{
            fontSize: fontSizeSub,
            fontWeight: 600,
            color: "#9B9B9B",
            letterSpacing,
            marginTop: 10,
            opacity: enOpacity,
          }}
        >
          Goodnightan
        </div>

        <div
          style={{
            width: interpolate(lineProgress, [0, 1], [0, 96]),
            height: 2,
            borderRadius: 2,
            marginTop: 20,
            background: "#9B9B9B",
            opacity: lineProgress > 0.02 ? 0.9 : 0,
          }}
        />

        <div
          style={{
            marginTop: 24,
            fontSize: fontSizeSub,
            lineHeight: 1.6,
            color: "#9B9B9B",
            maxWidth: 640,
            opacity: bioOpacity,
            transform: `translateY(${bioY}px)`,
          }}
        >
          在学习路上慢慢爬行的萌新 · 一直爱睡觉的鼠鼠
        </div>

        <div
          style={{
            marginTop: 12,
            fontSize: fontSizeSub,
            fontWeight: 600,
            color: "#FFFFFF",
            letterSpacing: "0.12em",
            opacity: mottoOpacity,
            transform: `translateY(${mottoY}px)`,
          }}
        >
          保持好奇，持续折腾
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
