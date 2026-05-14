import { motion } from "framer-motion";
import { useBirthdayTimer } from "../hooks/useBirthdayTimer";

export default function MemoryCounter() {
  const timer = useBirthdayTimer();
  const segments = [
    { label: "Days", value: timer.days.toLocaleString() },
    { label: "Hours", value: String(timer.hours).padStart(2, "0") },
    { label: "Minutes", value: String(timer.minutes).padStart(2, "0") },
    { label: "Seconds", value: String(timer.seconds).padStart(2, "0") },
  ];

  return (
    <section className="relative px-5 py-24 sm:px-8 lg:px-12" aria-label="Birthday counter">
      <motion.div
        className="glass-panel mx-auto max-w-6xl overflow-hidden rounded-[3rem] p-7 text-center sm:p-10 lg:p-14"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.75 }}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b47a8d]">Birthday Counter</p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.04em] text-[#563347] sm:text-6xl night:text-white">16 Years of Amazing Memories</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {segments.map((segment, index) => (
            <motion.div
              key={segment.label}
              className="rounded-[2rem] bg-white/45 px-4 py-6 ring-1 ring-white/65 night:bg-white/10"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <div className="font-serif text-4xl font-bold text-[#b66580] sm:text-5xl lg:text-6xl">{segment.value}</div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#8f6574] night:text-white/70">{segment.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}