import { motion } from "framer-motion";
import { timelineMoments } from "../data/birthday";
import { cn } from "../utils/cn";

export default function Timeline() {
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:px-12" aria-label="Memory timeline">
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b47a8d]">Memory Timeline</p>
          <h2 className="font-serif text-4xl font-bold tracking-[-0.04em] text-[#563347] sm:text-6xl">A beautiful story in bloom.</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#d8a6b8] to-transparent md:left-1/2" />
          <div className="space-y-10">
            {timelineMoments.map((moment, index) => (
              <motion.article
                key={moment.title}
                className={cn("relative flex", index % 2 === 0 ? "md:justify-start" : "md:justify-end")}
                initial={{ opacity: 0, y: 48, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.72, ease: "easeOut" }}
              >
                <span className="absolute left-4 top-7 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-[#d89aae] shadow-[0_0_0_8px_rgba(216,154,174,0.16)] md:left-1/2" />
                <div className="glass-panel ml-10 w-full rounded-[2rem] p-7 md:ml-0 md:w-[45%] md:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b47a8d]">{moment.year}</p>
                  <h3 className="mt-3 font-serif text-3xl font-semibold text-[#573346] night:text-white">{moment.title}</h3>
                  <p className="mt-4 leading-8 text-[#755464] night:text-white/75">{moment.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}