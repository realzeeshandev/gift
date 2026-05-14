import { motion } from "framer-motion";
import { useState } from "react";

export default function RotatingCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section className="relative px-5 py-24 sm:px-8 lg:px-12" aria-label="3D birthday card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.75 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b47a8d]">Surprise Card</p>
          <h2 className="font-serif text-4xl font-bold tracking-[-0.04em] text-[#563347] sm:text-6xl">A card that turns like a dream.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#765565]">
            Click the card to reveal a tiny birthday secret made only for Abiha.
          </p>
        </motion.div>

        <div className="perspective-luxury mx-auto h-[420px] w-full max-w-md">
          <motion.button
            type="button"
            className="preserve-3d relative h-full w-full rounded-[2.5rem] focus:outline-none focus:ring-4 focus:ring-[#f3adc7]/70"
            onClick={() => setFlipped((value) => !value)}
            animate={flipped ? { rotateY: 180, rotateX: 0 } : { rotateY: [0, 7, -7, 0], rotateX: [0, -2, 2, 0] }}
            transition={flipped ? { duration: 0.8, ease: "easeInOut" } : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="backface-hidden absolute inset-0 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#fff8fb] via-[#ffdceb] to-[#d7c5ff] p-8 text-left shadow-[0_40px_120px_rgba(168,92,125,0.28)] ring-1 ring-white/70">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/50 blur-2xl" />
              <div className="absolute -bottom-20 left-4 h-56 w-56 rounded-full bg-[#f4d283]/35 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a66b7d]">Sweet Sixteen</p>
                  <h3 className="mt-6 font-serif text-6xl font-bold tracking-[-0.06em] text-[#69384e]">Abiha</h3>
                </div>
                <p className="max-w-xs font-serif text-3xl leading-tight text-[#9b5b73]">May every dream feel close enough to touch.</p>
              </div>
            </div>

            <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#2a1725] via-[#5c304e] to-[#b76b82] p-8 text-left text-white shadow-[0_40px_120px_rgba(168,92,125,0.35)] ring-1 ring-white/20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22),transparent_24%),radial-gradient(circle_at_80%_72%,rgba(246,216,143,0.28),transparent_30%)]" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="text-5xl">✦</div>
                <p className="font-serif text-4xl leading-tight">You are loved more than you know 💖</p>
                <p className="text-sm uppercase tracking-[0.32em] text-white/70">Forever your birthday magic</p>
              </div>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}