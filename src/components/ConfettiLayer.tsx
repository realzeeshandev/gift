import { motion } from "framer-motion";
import type { ConfettiPiece } from "../types/effects";

type ConfettiLayerProps = {
  pieces: ConfettiPiece[];
};

export default function ConfettiLayer({ pieces }: ConfettiLayerProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
      {pieces.map((piece) => {
        const isText = piece.shape === "heart" || piece.shape === "star";

        return (
          <motion.span
            key={piece.id}
            className="absolute block will-change-transform"
            style={{
              left: piece.x,
              top: piece.y,
              width: piece.size,
              height: piece.size,
              color: piece.color,
              backgroundColor: isText ? "transparent" : piece.color,
              borderRadius: piece.shape === "circle" ? "999px" : "3px",
              fontSize: piece.size + 6,
              lineHeight: 1,
            }}
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 0, rotate: 0 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 0.94], x: piece.dx, y: piece.dy, rotate: piece.rotate }}
            transition={{ duration: piece.duration, delay: piece.delay, ease: "easeOut" }}
          >
            {piece.shape === "heart" ? "♥" : piece.shape === "star" ? "✦" : null}
          </motion.span>
        );
      })}
    </div>
  );
}