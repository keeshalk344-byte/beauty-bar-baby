export type WorkPhoto = {
  id: number;
  src: string;
  alt: string;
  position: string;
};

export const works: WorkPhoto[] = [
  { id: 1, src: "/images/works/work-1.webp", alt: "Образ Beauty bar Baby", position: "50% 28%" },
  { id: 2, src: "/images/works/work-2.webp", alt: "Макияж Beauty bar Baby", position: "50% 32%" },
  { id: 3, src: "/images/works/work-3.webp", alt: "Укладка и макияж Beauty bar Baby", position: "50% 28%" },
  { id: 4, src: "/images/works/work-4.webp", alt: "Вечерний образ Beauty bar Baby", position: "52% 24%" },
  { id: 5, src: "/images/works/work-5.webp", alt: "Нежный макияж Beauty bar Baby", position: "50% 30%" },
  { id: 6, src: "/images/works/work-6.webp", alt: "Свадебный образ Beauty bar Baby", position: "50% 28%" },
];
