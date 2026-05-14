export type GalleryImage = {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  heightClass: string;
  objectPosition: string;
};

export const heroImage = "/images/abiha-cartoon-red-dress.jpg";

export const galleryImages: GalleryImage[] = [
  {
    id: "pink-hijab-outdoor",
    title: "Cartoon outdoor portrait",
    caption: "A soft illustrated garden memory with pink hijab, party light, and Abiha's calm birthday glow.",
    src: "/images/abiha-cartoon-pink-hijab.jpg",
    alt: "Cartoon girl outdoors wearing a pink hijab",
    heightClass: "h-[460px] sm:h-[560px] lg:h-[620px]",
    objectPosition: "center",
  },
  {
    id: "red-dress-beige-dupatta",
    title: "Cartoon red dress moment",
    caption: "Elegant, graceful, and bright, a dreamy illustrated sweet sixteen celebration.",
    src: "/images/abiha-cartoon-red-dress.jpg",
    alt: "Cartoon girl sitting in a red dress with a beige dupatta",
    heightClass: "h-[540px] sm:h-[680px] lg:h-[760px]",
    objectPosition: "center",
  },
  {
    id: "heart-hand-pose",
    title: "Cartoon heart-hand pose",
    caption: "A little illustrated heart for the girl who brings happiness wherever she goes.",
    src: "/images/abiha-cartoon-heart-hands.jpg",
    alt: "Cartoon girl making a heart-hand pose",
    heightClass: "h-[420px] sm:h-[520px] lg:h-[600px]",
    objectPosition: "center",
  },
];

export const timelineMoments = [
  {
    title: "Sweet Childhood",
    year: "Chapter 01",
    text: "The early years of giggles, curious eyes, tiny dreams, and a heart everyone adored.",
  },
  {
    title: "Growing Beautifully",
    year: "Chapter 02",
    text: "Abiha kept becoming kinder, brighter, wiser, and more beautifully herself every year.",
  },
  {
    title: "16th Birthday Celebration",
    year: "Today",
    text: "A magical sweet sixteen for a beautiful soul stepping into a glowing new chapter.",
  },
];

export const birthdayMessage = `Dear Abiha,
You are truly special and bring happiness wherever you go.
May your 16th birthday be filled with love, laughter, and endless success.
Keep shining and smiling always.
Happy Birthday ❤️`;