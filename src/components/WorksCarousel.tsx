import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { WorkPhoto } from "../data/works";

type WorksCarouselProps = {
  photos: WorkPhoto[];
};

export function WorksCarousel({ photos }: WorksCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const visiblePhotos = useMemo(() => photos.filter(Boolean), [photos]);

  if (visiblePhotos.length === 0) {
    return null;
  }

  const prevIndex = (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
  const nextIndex = (activeIndex + 1) % visiblePhotos.length;
  const slots =
    visiblePhotos.length === 1
      ? [{ photo: visiblePhotos[activeIndex], slot: "active" }]
      : visiblePhotos.length === 2
        ? [
            { photo: visiblePhotos[activeIndex], slot: "active" },
            { photo: visiblePhotos[nextIndex], slot: "next" },
          ]
        : [
            { photo: visiblePhotos[prevIndex], slot: "prev" },
            { photo: visiblePhotos[activeIndex], slot: "active" },
            { photo: visiblePhotos[nextIndex], slot: "next" },
          ];

  const goPrev = () => {
    setActiveIndex((current) => (current - 1 + visiblePhotos.length) % visiblePhotos.length);
  };

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % visiblePhotos.length);
  };

  return (
    <div className="works-carousel" aria-label="Карусель работ Beauty bar Baby">
      {visiblePhotos.length > 1 && (
        <button className="carousel-arrow carousel-arrow-left" type="button" onClick={goPrev} aria-label="Предыдущее фото">
          <ChevronLeft size={24} />
        </button>
      )}

      <div className="carousel-stage">
        {slots.map(({ photo, slot }) => (
          <div className={`work-slide work-slide-${slot}`} key={`${photo.id}-${slot}`}>
            <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
          </div>
        ))}
      </div>

      {visiblePhotos.length > 1 && (
        <button className="carousel-arrow carousel-arrow-right" type="button" onClick={goNext} aria-label="Следующее фото">
          <ChevronRight size={24} />
        </button>
      )}
    </div>
  );
}
