"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Lightbox, { type Slide } from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import type { StaticImageData } from "next/image";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

interface ImageLightboxGalleryProps {
  images: readonly StaticImageData[];
  label: string;
  gridClassName: string;
  itemClassName: string;
  imageSizes: string;
  imageClassName?: string;
}

export default function ImageLightboxGallery({
  images,
  label,
  gridClassName,
  itemClassName,
  imageSizes,
  imageClassName = "object-cover transition-transform duration-500 group-hover:scale-105",
}: ImageLightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const slides: Slide[] = images.map((image, index) => ({
    src: image.src,
    width: image.width,
    height: image.height,
    alt: `${label} ${index + 1}`,
  }));
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    if (activeIndex < 0) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex]);

  return (
    <>
      <div className={gridClassName}>
        {images.map((image, index) => (
          <div key={image.src} className={itemClassName}>
            <button
              type="button"
              className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF573D]"
              aria-label={`Open ${label.toLowerCase()} ${index + 1} of ${images.length}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="sr-only">View image {index + 1}</span>
            </button>
            <Image
              src={image}
              alt={`${label} ${index + 1}`}
              fill
              sizes={imageSizes}
              className={imageClassName}
            />
            <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
          </div>
        ))}
      </div>

      {images.length > 0 && (
        <Lightbox
          open={activeIndex >= 0}
          close={() => setActiveIndex(-1)}
          index={Math.max(activeIndex, 0)}
          slides={slides}
          plugins={hasMultipleImages ? [Counter] : []}
          animation={{ fade: 250, swipe: 300 }}
          controller={{ closeOnBackdropClick: true }}
          styles={{ container: { backgroundColor: "rgba(0, 0, 0, 0.96)" } }}
        />
      )}
    </>
  );
}
