import { AnimatePresence, motion } from "framer-motion";

type SurprisePopupProps = {
  open: boolean;
  onClose: () => void;
};

export default function SurprisePopup({ open, onClose }: SurprisePopupProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#291521]/55 p-5 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-panel relative max-w-lg overflow-hidden rounded-[2.5rem] p-8 text-center sm:p-10"
            initial={{ opacity: 0, y: 34, scale: 0.88, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 34, scale: 0.88 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute left-1/2 top-0 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f6d88f]/45 blur-3xl" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#b47a8d]">Surprise</p>
              <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#563347] sm:text-5xl night:text-white">You are loved more than you know 💖</h2>
              <p className="mt-5 leading-8 text-[#755464] night:text-white/75">
                This whole little world was made to celebrate your smile, your kindness, and your beautiful sweet sixteen.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 rounded-full bg-gradient-to-r from-[#ad6b7f] to-[#d7b466] px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-xl shadow-pink-200/50"
              >
                Continue
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}