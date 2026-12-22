"use client";

import Image from "next/image";
import type { Block } from "@/content/site";
import Lightbox from "./Lightbox";
import { withBase } from "@/lib/withBase";

export default function ProjectBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="modules">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "button":
            return (
              <div key={i} className="module button-row">
                <a className="button" href={b.href} target="_blank" rel="noopener noreferrer">
                  {b.label}
                </a>
              </div>
            );

          case "text":
            return (
              <p key={i} className="module text">
                {b.text}
              </p>
            );

          case "image":
            return (
              <div key={i} className="module">
                <Lightbox
                  className="module image"
                  images={[b.image]}
                  renderItem={(img, open) => (
                    <button
                      key={img.src}
                      className={`zoomable framed ${b.fit ?? "cover"}`}
                      style={{ width: `${(b.size ?? 1) * 100}%` }}
                      onClick={open}
                    >
                      <Image
                        src={withBase(img.src)}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        style={{ objectPosition: b.position }}
                      />
                    </button>
                  )}
                />
                {b.credit && (
                  <p className="image-credit">
                    {b.credit.text}{" "}
                    <a href={b.credit.href} target="_blank" rel="noopener noreferrer">
                      {b.credit.source}
                    </a>
                  </p>
                )}
              </div>
            );

          case "gallery":
            return (
              // An even grid: every image gets the same size box
              // (see .gallery in globals.css).
              <Lightbox
                key={i}
                className="module gallery"
                images={b.images}
                renderItem={(img, open) => (
                  <button key={img.src} className="zoomable gallery-item" onClick={open}>
                    <Image
                      src={withBase(img.src)}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                    />
                  </button>
                )}
              />
            );
        }
      })}
    </div>
  );
}
