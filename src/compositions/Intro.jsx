import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * 晚安标题入场动画 — 约 3.5s @ 30fps
 * 第 0 帧即有可见内容，避免 autoplay 未启动时白屏
 */
export const Intro = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // 名字「晚安」— 明显的弹性缩放入场（带 overshoot 回弹）
  const nameSpring = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 120, mass: 0.8 },
    durationInFrames: 35,
  });
  // 0 → 1 的 spring 可能 overshoot >1，用插值映射出 0.35 → 1.12 → 1 的观感
  const nameScale = interpolate(nameSpring, [0, 0.7, 1], [0.35, 1.12, 1]);
  const nameOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 英文字距展开
  const enProgress = spring({
    frame: frame - 16,
    fps,
    config: { damping: 18, stiffness: 70 },
  });
  const letterSpacing = interpolate(enProgress, [0, 1], ["0.08em", "0.32em"]);
  const enOpacity = interpolate(frame, [16, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 简介
  const bioOpacity = interpolate(frame, [32, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bioY = interpolate(frame, [32, 56], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 座右铭
  const mottoOpacity = interpolate(frame, [48, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mottoY = interpolate(frame, [48, 74], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 背景光晕漂移
  const drift = Math.sin(frame / 40) * 20;
  const drift2 = Math.cos(frame / 50) * 16;

  // 下划线
  const lineW = spring({
    frame: frame - 55,
    fps,
    config: { damping: 20, stiffness: 60 },
  });

  const sparkles = [
    { x: 0.2, y: 0.3, delay: 20, size: 4 },
    { x: 0.78, y: 0.25, delay: 32, size: 3 },
    { x: 0.15, y: 0.7, delay: 40, size: 3.5 },
    { x: 0.85, y: 0.65, delay: 28, size: 4 },
    { x: 0.5, y: 0.15, delay: 45, size: 3 },
  ];

  const fontSizeName = Math.round(Math.min(width * 0.16, 112));
  const fontSizeSub = Math.round(Math.min(width * 0.036, 22));

  return (
    <AbsoluteFill
      style={{
        // 透明底：与页面背景融合，避免出现突兀的玻璃面板
        background: "transparent",
        fontFamily:
          '"LXGW WenKai", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
        overflow: "hidden",
      }}
    >
      {/* 漂移光斑 — 更淡，只做点缀 */}
      <div
        style={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(167,139,250,0.35), transparent 70%)",
          filter: "blur(70px)",
          left: `${18 + drift * 0.15}%`,
          top: `${10 + drift2 * 0.1}%`,
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(244,114,182,0.28), transparent 70%)",
          filter: "blur(70px)",
          right: `${10 - drift * 0.1}%`,
          bottom: `${15 + drift2 * 0.08}%`,
          opacity: 0.5,
        }}
      />

      {/* 光点 */}
      {sparkles.map((s, i) => {
        const t = interpolate(
          frame,
          [s.delay, s.delay + 20, s.delay + 50],
          [0, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const tw = 0.5 + Math.sin((frame + i * 12) / 8) * 0.5;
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
              background: "rgba(236,238,246,0.9)",
              boxShadow: "0 0 8px rgba(167,139,250,0.8)",
              opacity: t * tw,
              transform: `scale(${0.6 + t * 0.4})`,
            }}
          />
        );
      })}

      {/* 中心内容 */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: 40,
        }}
      >
        <div
          style={{
            fontFamily: '"Ma Shan Zheng", "ZCOOL QingKe HuangYou", cursive',
            fontSize: fontSizeName,
            lineHeight: 1.15,
            color: "#c4b5fd",
            textShadow:
              "0 0 40px rgba(167,139,250,0.45), 0 4px 24px rgba(129,140,248,0.3)",
            opacity: nameOpacity,
            transform: `scale(${nameScale})`,
          }}
        >
          晚安
        </div>

        <div
          style={{
            fontFamily: '"ZCOOL KuaiLe", "Noto Sans SC", sans-serif',
            fontSize: fontSizeSub,
            color: "#8b93a8",
            letterSpacing,
            textTransform: "uppercase",
            marginTop: 10,
            opacity: enOpacity,
          }}
        >
          Goodnightan
        </div>

        <div
          style={{
            width: interpolate(lineW, [0, 1], [0, 120]),
            height: 3,
            borderRadius: 3,
            marginTop: 18,
            background:
              "linear-gradient(90deg, transparent, #a78bfa, #f0a47c, transparent)",
            opacity: lineW > 0.02 ? 0.85 : 0,
          }}
        />

        <div
          style={{
            marginTop: 22,
            fontSize: fontSizeSub,
            color: "#a8aec4",
            opacity: bioOpacity,
            transform: `translateY(${bioY}px)`,
          }}
        >
          一只在学习路上慢慢爬行的萌新 · 一直爱睡觉的鼠鼠
        </div>

        <div
          style={{
            marginTop: 12,
            fontFamily: '"ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif',
            fontSize: fontSizeSub,
            color: "#a78bfa",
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
