"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Lightbox, { type Slide } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { collections } from "../_data/Collection";
import Link from "next/link";

export default function PhotographyGallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCollectionIndex, setActiveCollectionIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const slides = useMemo<Slide[]>(
    () =>
      collections[activeCollectionIndex].images.map((image) => ({
        src: image.src.src,
        width: image.src.width,
        height: image.src.height,
        alt: image.alt,
      })),
    [activeCollectionIndex],
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="space-y-24">
            {collections.map((collection, index) => (
              <section
                key={collection.id}
                id={collection.id}
                className="scroll-mt-28"
              >
                {/* Collection Heading */}
                <div className="mb-10 flex flex-col justify-between gap-5 border-b border-black/10 pb-7 sm:flex-row sm:items-end">
                  <div className="max-w-2xl">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-px w-8 bg-[#ef5545]" />

                      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ef5545]">
                        {collection.category} Collection
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl font-bold tracking-tight text-[#111] sm:text-4xl lg:text-5xl">
                      {collection.title}
                    </h2>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-black/55 sm:text-base">
                      {collection.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="text-sm font-medium text-black/40">
                      0{index + 1} / 03
                    </span>

                    <Link
                      href={`/gallery/${collection.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#ef5545] transition-colors hover:text-black"
                    >
                      View All
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Collection Images */}
                <div className="grid auto-rows-37.5 grid-cols-2 grid-flow-dense gap-3 sm:auto-rows-50 md:grid-cols-4 md:auto-rows-47.5">
                  {collection.images.slice(0, 5).map((image, imageIndex) => (
                    <div
                      key={imageIndex}
                      className={`group relative overflow-hidden bg-[#eee] ${image.span}`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      <button
                        type="button"
                        className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                        aria-label={`Open ${collection.category.toLowerCase()} image ${imageIndex + 1} of ${collection.images.length}`}
                        onClick={() => {
                          setActiveCollectionIndex(index);
                          setActiveImageIndex(imageIndex);
                          setIsOpen(true);
                        }}
                      >
                        <span className="sr-only">View {image.alt}</span>
                      </button>

                      {/* Hover Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />

                      {/* Image Number */}
                      <span className="absolute bottom-3 left-3 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {String(imageIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        slides={slides}
        index={activeImageIndex}
        on={{ view: ({ index }) => setActiveImageIndex(index) }}
        animation={{ fade: 250, swipe: 300 }}
        carousel={{ imageFit: "contain" }}
        controller={{ closeOnBackdropClick: true }}
        styles={{ container: { backgroundColor: "#000" } }}
      />
    </>
  );
}
