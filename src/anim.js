import { interpolate, interpolateColors, Easing } from "remotion";

/** Design system base curve. */
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Run a Remotion-style interpolation on rAF.
 * onUpdate receives eased progress p in [0, 1].
 */
export function animate({ durationMs = 700, delayMs = 0, onUpdate, onComplete }) {
  let raf = 0;
  let cancelled = false;
  const startAt = performance.now() + delayMs;

  const tick = (now) => {
    if (cancelled) return;
    if (now < startAt) {
      raf = requestAnimationFrame(tick);
      return;
    }
    const t = Math.min((now - startAt) / durationMs, 1);
    const p = interpolate(t, [0, 1], [0, 1], {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    onUpdate(p);
    if (t < 1) {
      raf = requestAnimationFrame(tick);
    } else if (onComplete) {
      onComplete();
    }
  };

  raf = requestAnimationFrame(tick);
  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
  };
}

export { interpolate, interpolateColors };
