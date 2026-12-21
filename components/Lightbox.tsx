"use client";

import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/content/site";
import { withBase } from "@/lib/withBase";

/**
 * Renders its images and opens a full-screen viewer when one is clicked.
 * Arrow keys move between images; Escape closes.
 */
export default function Lightbox({
  images,
  renderItem,
  className,
}: {
  images: Img[];
  renderItem: (img: Img, open: () => void) => React.ReactNode;
  className?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  return (
    <>
      <div className={className}>{images.map((img, i) => renderItem(img, () => setIndex(i)))}</div>

      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
          <button className="lightbox-close" aria-label="Close" onClick={close}>
            ×
          </button>
          {images.length > 1 && (
            <>
              <button
                className="lightbox-arrow prev"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
              >
                ‹
              </button>
              <button
                className="lightbox-arrow next"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
              >
                ›
              </button>
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBase(images[index].src)}
            alt={images[index].alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
