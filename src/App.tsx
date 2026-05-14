import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import AmbientEffects from "./components/AmbientEffects";
import CakeWish from "./components/CakeWish";
import ConfettiLayer from "./components/ConfettiLayer";
import FloatingControls from "./components/FloatingControls";
import Hero from "./components/Hero";
import MemoryCounter from "./components/MemoryCounter";
import PhotoGallery from "./components/PhotoGallery";
import RotatingCard from "./components/RotatingCard";
import SurprisePopup from "./components/SurprisePopup";
import Timeline from "./components/Timeline";
import TypewriterLetter from "./components/TypewriterLetter";
import type { ConfettiPiece } from "./types/effects";
import { cn } from "./utils/cn";

const confettiColors = ["#f7a8c8", "#f6d88f", "#fff6d8", "#c9b6ff", "#ffffff", "#e9a7ff"];
const confettiShapes: ConfettiPiece["shape"][] = ["rectangle", "circle", "heart", "star"];

function makeConfetti(origin: { x: number; y: number }, count = 90): ConfettiPiece[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 460;

    return {
      id: `${Date.now()}-${index}-${Math.random()}`,
      x: origin.x,
      y: origin.y,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance + 180 + Math.random() * 220,
      rotate: Math.random() * 720 - 360,
      size: 7 + Math.random() * 11,
      delay: Math.random() * 0.15,
      duration: 1.7 + Math.random() * 0.9,
      color: confettiColors[index % confettiColors.length],
      shape: confettiShapes[index % confettiShapes.length],
    };
  });
}

export default function App() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [nightMode, setNightMode] = useState(false);

  const fireConfetti = useCallback((origin?: { x: number; y: number }, count?: number) => {
    const safeOrigin = origin ?? { x: window.innerWidth / 2, y: window.innerHeight * 0.28 };
    const pieces = makeConfetti(safeOrigin, count);

    setConfetti((current) => [...current, ...pieces]);
    window.setTimeout(() => {
      const ids = new Set(pieces.map((piece) => piece.id));
      setConfetti((current) => current.filter((piece) => !ids.has(piece.id)));
    }, 3200);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => fireConfetti(undefined, 120), 450);
    return () => window.clearTimeout(timer);
  }, [fireConfetti]);

  const openSurprise = () => {
    setSurpriseOpen(true);
    fireConfetti({ x: window.innerWidth / 2, y: window.innerHeight * 0.35 }, 140);

    window.setTimeout(() => {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 900);
  };

  return (
    <main
      className={cn(
        "relative min-h-screen overflow-hidden bg-[#fff7f9] text-[#513344] transition-colors duration-700",
        nightMode && "night-mode bg-[#171121] text-[#fff8fb]"
      )}
    >
      <AmbientEffects nightMode={nightMode} />
      <ConfettiLayer pieces={confetti} />
      <FloatingControls nightMode={nightMode} onToggleNight={() => setNightMode((value) => !value)} />

      <AnimatePresence mode="wait">
        <motion.div
          key="abiha-birthday-page"
          className="relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Hero onOpenSurprise={openSurprise} />
          <PhotoGallery />
          <Timeline />
          <TypewriterLetter />
          <CakeWish onWish={(origin) => fireConfetti(origin, 130)} />
          <MemoryCounter />
          <RotatingCard />
          <motion.footer
            className="relative z-10 px-6 py-12 text-center font-serif text-2xl text-[#8f6073] md:text-3xl"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.span
              animate={{ opacity: [0.72, 1, 0.72], y: [0, -3, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              Made with ❤️ for Abiha
            </motion.span>
          </motion.footer>
        </motion.div>
      </AnimatePresence>

      <SurprisePopup open={surpriseOpen} onClose={() => setSurpriseOpen(false)} />
    </main>
  );
}
