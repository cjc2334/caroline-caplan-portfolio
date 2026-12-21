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
              <Lightbox
                key={i}
                className="module image"
                images={[b.image]}
                renderItem={(img, open) => (
                  <button
                    key={img.src}
                    className="zoomable"
                    style={{ width: `${(b.size ?? 1) * 100}%` }}
                    onClick={open}
                  >
                    <Image src={withBase(img.src)} alt={img.alt} width={img.width} height={img.height} />
                  </button>
                )}
              />
            );

          case "gallery":
            return (
              // A justified grid: each image grows in proportion to its
              // aspect ratio, so every row lines up edge to edge.
              <Lightbox
                key={i}
                className="module gallery"
                images={b.images}
                renderItem={(img, open) => {
                  const ratio = img.width / img.height;
                  return (
                    <button
                      key={img.src}
                      className="zoomable gallery-item"
                      style={{ flexGrow: ratio, flexBasis: `${ratio * 220}px` }}
                      onClick={open}
                    >
                      <Image
                        src={withBase(img.src)}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        loading="lazy"
                      />
                    </button>
                  );
                }}
              />
            );
        }
      })}
    </div>
  );
}
