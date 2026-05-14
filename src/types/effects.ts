export type ConfettiPiece = {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotate: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
  shape: "rectangle" | "circle" | "heart" | "star";
};