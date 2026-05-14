import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { galleryImages, type GalleryImage } from "../data/birthday";

export default function PhotoGallery() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!selected) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  return (
    <section id="gallery" className="relative px-5 py-24 sm:px-8 lg:px-12" aria-label="Abiha photo gallery">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-12 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b47a8d]">Photo Gallery</p>
          <h2 className="font-serif text-4xl font-bold tracking-[-0.04em] text-[#563347] sm:text-6xl">Little moments, softly glowing.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#805d6d] sm:text-lg">
            A dreamy masonry wall for Abiha's favorite pictures, with gentle motion, zoom, and a lightbox for every memory.
          </p>
        </motion.div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {galleryImages.map((image, index) => (
            <GalleryTile key={image.id} image={image} index={index} onSelect={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#21121c]/70 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="glass-panel max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[2rem] p-3"
              initial={{ scale: 0.92, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                layoutId={`photo-${selected.id}`}
                src={selected.src}
                alt={selected.alt}
                className="max-h-[68vh] w-full rounded-[1.5rem] object-contain"
              />
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-[#573346] night:text-white">{selected.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#7d5a68] night:text-white/75">{selected.caption}</p>
                </div>
                <button
                  type="button"
                  className="rounded-full border border-[#e5b5c8]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#8d5570] transition hover:bg-white/60 night:text-white"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function GalleryTile({ image, index, onSelect }: { image: GalleryImage; index: number; onSelect: (image: GalleryImage) => void }) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-34, 34]);

  return (
    <motion.figure
      ref={ref}
      className="break-inside-avoid overflow-hidden rounded-[2rem]"
      initial={{ opacity: 0, y: 44, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: "easeOut" }}
    >
      <button
        type="button"
        onClick={() => onSelect(image)}
        className="group relative block w-full overflow-hidden rounded-[2rem] bg-white/40 text-left shadow-[0_24px_80px_rgba(173,107,127,0.18)] ring-1 ring-white/70 focus:outline-none focus:ring-4 focus:ring-[#f4b6cb]/70"
      >
        <motion.img
          layoutId={`photo-${image.id}`}
          src={image.src}
          alt={image.alt}
          style={{ y, objectPosition: image.objectPosition }}
          className={`${image.heightClass} w-full scale-[1.08] object-cover transition duration-700 group-hover:scale-[1.16]`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2d1626]/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="font-serif text-2xl font-semibold leading-tight">{image.title}</p>
          <p className="mt-2 translate-y-3 text-sm leading-6 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-90">{image.caption}</p>
        </div>
      </button>
    </motion.figure>
  );
}