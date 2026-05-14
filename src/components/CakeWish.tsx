import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type CakeWishProps = {
  onWish: (origin: { x: number; y: number }) => void;
};

export default function CakeWish({ onWish }: CakeWishProps) {
  const [blownOut, setBlownOut] = useState(false);

  const handleCandleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!blownOut) {
      setBlownOut(true);
      onWish({ x: event.clientX, y: event.clientY });
    }
  };

  return (
    <section className="relative px-5 py-24 sm:px-8 lg:px-12" aria-label="Birthday cake candle interaction">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.75 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b47a8d]">Birthday Wish</p>
          <h2 className="font-serif text-4xl font-bold tracking-[-0.04em] text-[#563347] sm:text-6xl">Tap the candle, make it magic.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#765565]">
            Blow out the glowing sweet sixteen candles and let the whole page celebrate Abiha's wish.
          </p>
          <AnimatePresence>
            {blownOut && (
              <motion.div
                className="mt-8 inline-flex rounded-full bg-white/60 px-6 py-3 font-serif text-2xl text-[#a7657d] shadow-xl shadow-pink-100/70 ring-1 ring-white/70"
                initial={{ opacity: 0, scale: 0.8, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                Make a Wish ✨
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="glass-panel relative mx-auto flex min-h-[520px] w-full max-w-xl items-end justify-center overflow-hidden rounded-[3rem] p-8"
          initial={{ opacity: 0, x: 40, rotate: 2 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,255,255,0.95),transparent_24%),radial-gradient(circle_at_18%_74%,rgba(247,168,200,0.22),transparent_32%)]" />
          <div className="relative flex w-full flex-col items-center">
            <button
              type="button"
              onClick={handleCandleClick}
              className="group relative z-20 mb-[-0.5rem] flex items-end gap-4 rounded-3xl px-6 pb-3 pt-10 focus:outline-none focus:ring-4 focus:ring-[#f3adc7]/70"
              aria-label="Blow out Abiha's birthday candles"
            >
              {["1", "6"].map((number, index) => (
                <span key={number} className="relative flex flex-col items-center">
                  <AnimatePresence>
                    {!blownOut ? (
                      <motion.span
                        className="flame absolute -top-8 h-10 w-7 rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff9b6_0_18%,#ffd56d_36%,#ff8fb8_70%,transparent_72%)] blur-[0.2px]"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: [0.92, 1.16, 0.9], x: [0, index ? 2 : -2, 0] }}
                        exit={{ opacity: 0, scale: 0, y: -16 }}
                        transition={{ duration: 0.8, repeat: Infinity, repeatType: "mirror" }}
                      />
                    ) : (
                      <motion.span
                        className="absolute -top-9 text-3xl text-[#b9a7b2]"
                        initial={{ opacity: 0, y: 10, scale: 0.6 }}
                        animate={{ opacity: [0, 0.75, 0], y: -34, scale: [0.6, 1.4, 1.8] }}
                        transition={{ duration: 1.6, ease: "easeOut" }}
                      >
                        ~
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span className="candle-stripes flex h-28 w-12 items-center justify-center rounded-t-full border border-white/70 bg-[#f6b0c7] text-3xl font-bold text-white shadow-xl shadow-pink-200/60">
                    {number}
                  </span>
                </span>
              ))}
            </button>

            <div className="relative z-10 h-20 w-[76%] rounded-t-[2.5rem] bg-gradient-to-b from-[#fff7fb] to-[#f5bfd0] shadow-[0_18px_45px_rgba(203,111,145,0.22)] ring-1 ring-white/70">
              <div className="absolute -top-1 left-0 right-0 mx-auto h-6 w-[92%] rounded-full bg-white/80" />
              <div className="absolute left-10 top-8 h-4 w-4 rounded-full bg-[#d596aa]" />
              <div className="absolute right-16 top-10 h-4 w-4 rounded-full bg-[#e5bf70]" />
            </div>
            <div className="h-24 w-[88%] rounded-t-[2rem] bg-gradient-to-b from-[#e89ab6] to-[#c96988] shadow-[0_26px_70px_rgba(177,91,122,0.28)] ring-1 ring-white/40" />
            <div className="h-28 w-full rounded-[2rem_2rem_3rem_3rem] bg-gradient-to-b from-[#ffe1eb] to-[#f1a0bb] shadow-[0_30px_90px_rgba(177,91,122,0.32)] ring-1 ring-white/60" />
            <div className="mt-[-0.5rem] h-8 w-[106%] rounded-full bg-gradient-to-r from-[#d8b56d] via-[#f5db9a] to-[#c99847] shadow-xl shadow-[#d8b56d]/30" />

            {blownOut && (
              <button
                type="button"
                onClick={() => setBlownOut(false)}
                className="mt-8 rounded-full border border-[#dfa6ba]/70 bg-white/50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#8d5570] transition hover:bg-white/80"
              >
                Relight Candles
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}