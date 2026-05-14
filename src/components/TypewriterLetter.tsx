import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { birthdayMessage } from "../data/birthday";
import { useTypewriter } from "../hooks/useTypewriter";

export default function TypewriterLetter() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-140px" });
  const typedMessage = useTypewriter(birthdayMessage, 31, inView);

  return (
    <section className="relative px-5 py-24 sm:px-8 lg:px-12" aria-label="Special message">
      <motion.div
        ref={ref}
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.75 }}
      >
        <div className="glass-panel relative overflow-hidden rounded-[2.5rem] p-7 sm:p-10 md:p-14">
          <div className="absolute right-[-8rem] top-[-8rem] h-72 w-72 rounded-full bg-[#f5abc7]/30 blur-3xl" />
          <div className="absolute bottom-[-9rem] left-[-8rem] h-80 w-80 rounded-full bg-[#d8c7ff]/25 blur-3xl" />
          <div className="relative">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#b47a8d]">Special Letter</p>
            <h2 className="font-serif text-4xl font-bold tracking-[-0.04em] text-[#563347] sm:text-6xl night:text-white">For Abiha, with love.</h2>
            <div className="mt-9 min-h-[17rem] rounded-[2rem] bg-white/45 p-6 shadow-inner shadow-white/70 ring-1 ring-white/70 sm:p-8 night:bg-white/10">
              <p className="whitespace-pre-line font-serif text-2xl leading-[1.75] text-[#654253] sm:text-3xl night:text-white" aria-label={birthdayMessage}>
                {typedMessage}
                <motion.span
                  className="ml-1 inline-block h-8 w-[3px] translate-y-1 bg-[#d58aa8]"
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}