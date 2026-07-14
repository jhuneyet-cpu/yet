import { useState } from "react";
import "./Gallery.css";

const galleryItems = [
  { title: "Portfolio showcase" },
  { title: "Design systems" },
  { title: "Product analytics" },
  { title: "Developer tooling" },
  { title: "AI integration" },
];

export default function Gallery() {
  const [isPaused, setIsPaused] = useState(false);

  const handlePointerEnter = () => setIsPaused(true);
  const handlePointerLeave = () => setIsPaused(false);
  const handlePointerDown = () => setIsPaused(true);
  const handlePointerUp = () => setIsPaused(false);
  const handlePointerCancel = () => setIsPaused(false);

  const trackClass = isPaused ? "gallery-track is-paused" : "gallery-track";
  const loopItems = [...galleryItems, ...galleryItems];

  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-heading">
      <div className="gallery-header">
        <p id="gallery-heading" className="section-number gallery-label">
          05 — gallery
        </p>
      </div>

      <div
        className="gallery-track-wrap"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div className={trackClass}>
          {loopItems.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className={`gallery-card gallery-card--image gallery-card-${index % galleryItems.length}`}
              aria-label={item.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
