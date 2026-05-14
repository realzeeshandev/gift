import { motion } from "framer-motion";
import { useAudioMagic } from "../hooks/useAudioMagic";

type FloatingControlsProps = {
  nightMode: boolean;
  onToggleNight: () => void;
};

export default function FloatingControls({ nightMode, onToggleNight }: FloatingControlsProps) {
  const { isPlaying, toggleMusic } = useAudioMagic();

  return (
    <motion.div
      className="fixed right-4 top-4 z-[65] flex gap-2 sm:right-6 sm:top-6"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
    >
      <button
        type="button"
        onClick={toggleMusic}
        className="glass-panel rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a4a5d] transition hover:-translate-y-0.5 hover:text-[#ad657e] focus:outline-none focus:ring-2 focus:ring-[#f2abc6] night:text-white"
        aria-pressed={isPlaying}
      >
        {isPlaying ? "Music On" : "Music Off"}
      </button>
      <button
        type="button"
        onClick={onToggleNight}
        className="glass-panel rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a4a5d] transition hover:-translate-y-0.5 hover:text-[#ad657e] focus:outline-none focus:ring-2 focus:ring-[#f2abc6] night:text-white"
        aria-pressed={nightMode}
      >
        {nightMode ? "Day Glow" : "Night Stars"}
      </button>
    </motion.div>
  );
}