import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type AmbientEffectsProps = {
  nightMode: boolean;
};

const sparkles = Array.from({ length: 58 }, (_, index) => ({
  id: index,
  left: (index * 19) % 100,
  top: (index * 37) % 100,
  size: 2 + ((index * 5) % 7),
  delay: (index % 12) * 0.27,
  duration: 2.4 + (index % 7) * 0.32,
}));

const hearts = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: 4 + ((index * 13) % 92),
  size: 12 + ((index * 7) % 20),
  delay: (index % 9) * 0.8,
  duration: 12 + (index % 6) * 2,
}));

const balloons = [
  { left: "6%", top: "68%", color: "from-[#ffd0df] to-[#f18bab]", delay: 0 },
  { left: "15%", top: "78%", color: "from-[#f8e2a7] to-[#d9a441]", delay: 1.1 },
  { left: "84%", top: "72%", color: "from-[#d9c8ff] to-[#a98af1]", delay: 0.6 },
  { left: "92%", top: "62%", color: "from-[#fff1f6] to-[#f6a6c4]", delay: 1.6 },
];

export default function AmbientEffects({ nightMode }: AmbientEffectsProps) {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,176,208,0.36),transparent_34%),radial-gradient(circle_at_82%_18%,rgba(208,191,255,0.32),transparent_28%),radial-gradient(circle_at_45%_82%,rgba(255,221,151,0.24),transparent_36%)]"
          animate={{ filter: ["hue-rotate(0deg)", "hue-rotate(16deg)", "hue-rotate(0deg)"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute inset-0 bg-[#151022]"
          initial={false}
          animate={{ opacity: nightMode ? 0.74 : 0 }}
          transition={{ duration: 0.8 }}
        />

        {sparkles.map((sparkle) => (
          <motion.span
            key={sparkle.id}
            className="absolute rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.95)]"
            style={{ left: `${sparkle.left}%`, top: `${sparkle.top}%`, width: sparkle.size, height: sparkle.size }}
            animate={{ opacity: [0.18, 1, 0.18], scale: [0.8, 1.55, 0.8] }}
            transition={{ duration: sparkle.duration, delay: sparkle.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        {nightMode &&
          sparkles.slice(0, 36).map((sparkle) => (
            <motion.span
              key={`night-${sparkle.id}`}
              className="absolute text-[#fff7c8]"
              style={{ left: `${(sparkle.left + 7) % 100}%`, top: `${(sparkle.top + 11) % 100}%`, fontSize: sparkle.size + 7 }}
              animate={{ opacity: [0, 0.9, 0], rotate: [0, 120, 240] }}
              transition={{ duration: sparkle.duration + 1.3, delay: sparkle.delay, repeat: Infinity, ease: "easeInOut" }}
            >
              ✦
            </motion.span>
          ))}

        {hearts.map((heart) => (
          <motion.span
            key={heart.id}
            className="absolute bottom-[-10%] font-serif text-[#f59abc]/45"
            style={{ left: `${heart.left}%`, fontSize: heart.size }}
            animate={{ y: [0, "-118vh"], x: [0, heart.id % 2 ? 36 : -36, 0], opacity: [0, 0.75, 0] }}
            transition={{ duration: heart.duration, delay: heart.delay, repeat: Infinity, ease: "linear" }}
          >
            ♥
          </motion.span>
        ))}

        {balloons.map((balloon) => (
          <motion.div
            key={`${balloon.left}-${balloon.top}`}
            className="absolute hidden md:block"
            style={{ left: balloon.left, top: balloon.top }}
            animate={{ y: [0, -26, 0], x: [0, 12, -7, 0], rotate: [-2, 4, -3, -2] }}
            transition={{ duration: 6.5, delay: balloon.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className={`h-20 w-16 rounded-[50%_50%_45%_45%] bg-gradient-to-br ${balloon.color} shadow-2xl shadow-pink-200/30`} />
            <div className="mx-auto h-14 w-px bg-white/65" />
          </motion.div>
        ))}
      </div>

      <CursorEffects nightMode={nightMode} />
    </>
  );
}

function CursorEffects({ nightMode }: AmbientEffectsProps) {
  const reducedMotion = useReducedMotion();
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 140, damping: 26, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 140, damping: 26, mass: 0.4 });
  const [trail, setTrail] = useState<Array<{ id: string; x: number; y: number }>>([]);

  const canShowCursor = useMemo(() => !reducedMotion, [reducedMotion]);

  useEffect(() => {
    if (!canShowCursor) {
      return;
    }

    let lastSparkle = 0;
    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX - 160);
      rawY.set(event.clientY - 160);

      const now = performance.now();
      if (now - lastSparkle > 70) {
        const sparkle = { id: `${now}`, x: event.clientX, y: event.clientY };
        setTrail((current) => [...current.slice(-16), sparkle]);
        window.setTimeout(() => {
          setTrail((current) => current.filter((item) => item.id !== sparkle.id));
        }, 850);
        lastSparkle = now;
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [canShowCursor, rawX, rawY]);

  if (!canShowCursor) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[55] hidden md:block" aria-hidden="true">
      <motion.div
        className="absolute h-80 w-80 rounded-full blur-3xl"
        style={{
          x,
          y,
          background: nightMode
            ? "radial-gradient(circle, rgba(208,191,255,0.24), transparent 62%)"
            : "radial-gradient(circle, rgba(255,167,205,0.28), transparent 62%)",
        }}
      />
      {trail.map((sparkle) => (
        <motion.span
          key={sparkle.id}
          className="absolute text-[#f5b6d0] drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]"
          style={{ left: sparkle.x, top: sparkle.y }}
          initial={{ opacity: 0, scale: 0.3, y: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0.3, 1, 0.5], y: -22, rotate: 120 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}