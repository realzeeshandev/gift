import { motion } from "framer-motion";
import { heroImage } from "../data/birthday";

type HeroProps = {
  onOpenSurprise: () => void;
};

const headline = "Happy 16th Birthday Abiha 🎂✨".split(" ");

export default function Hero({ onOpenSurprise }: HeroProps) {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 py-24 sm:px-10 lg:px-16" aria-label="Birthday hero">
      <motion.img
        src={heroImage}
        alt="Cartoon girl in a red dress with beige dupatta"
        className="absolute inset-0 h-full w-full object-cover object-center"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#fff6f8]/92 via-[#fff6f8]/72 to-[#fff6f8]/18" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.35),rgba(255,176,213,0.18),rgba(212,194,255,0.18),rgba(255,240,201,0.22))] animate-dream-gradient" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#fff7f9] to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.p
          className="font-serif text-[clamp(4.8rem,15vw,13rem)] font-bold leading-none tracking-[-0.08em] text-[#9b5870]/20 sm:text-[#9b5870]/25"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          Abiha
        </motion.p>

        <motion.h1
          className="mt-[-1.4rem] max-w-4xl font-serif text-[clamp(2.7rem,8vw,7.5rem)] font-bold leading-[0.94] tracking-[-0.05em] text-[#573346] sm:mt-[-2.1rem]"
          aria-label="Happy 16th Birthday Abiha"
        >
          {headline.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              className="mr-3 inline-block"
              initial={{ opacity: 0, y: 34, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.72, delay: 0.3 + index * 0.08, ease: "easeOut" }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-lg font-light leading-8 text-[#744d5f] sm:text-2xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.75 }}
        >
          A beautiful soul turning 16 today
        </motion.p>

        <motion.button
          type="button"
          onClick={onOpenSurprise}
          className="mt-10 rounded-full bg-gradient-to-r from-[#ad6b7f] via-[#d995af] to-[#d7b466] px-8 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-white shadow-[0_24px_70px_rgba(173,107,127,0.34)] transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(173,107,127,0.46)] focus:outline-none focus:ring-4 focus:ring-[#f7bdd2]/70"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.65 }}
          whileTap={{ scale: 0.97 }}
        >
          Open Your Surprise
        </motion.button>
      </div>
    </section>
  );
}