"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Lightbox, { type Slide } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { collections } from "../_data/Collection";
import { Icon } from "@iconify/react";

type Collection = (typeof collections)[number];

interface CollectionDetailProps {
  collection: Collection;
}

export default function CollectionDetail({
  collection,
}: CollectionDetailProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const slides = useMemo<Slide[]>(
    () =>
      collection.images.map((image) => ({
        src: image.src.src,
        width: image.src.width,
        height: image.src.height,
        alt: image.alt,
      })),
    [collection],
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
      <section className="min-h-screen bg-[#080A0D] py-32 lg:py-36">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16">
          <Link
            href="/gallery"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-white/50 transition-colors hover:text-[#FF573D]"
          >
           
            <Icon icon="akar-icons:arrow-left" width={20} height={20} />
            Back to all collections
          </Link>

          <div className="mb-10 border-b border-white/10 pb-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#FF573D]" />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF573D]">
                {collection.category} Collection
              </span>
            </div>

            <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {collection.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              {collection.description}
            </p>

            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-white/35">
              {collection.images.length} Photographs
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collection.images.map((image, imageIndex) => (
              <div
                key={`${image.src.src}-${imageIndex}`}
                className="group relative aspect-4/3 overflow-hidden bg-white/5"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <button
                  type="button"
                  className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                  aria-label={`Open ${collection.category.toLowerCase()} image ${imageIndex + 1} of ${collection.images.length}`}
                  onClick={() => {
                    setActiveImageIndex(imageIndex);
                    setIsOpen(true);
                  }}
                >
                  <span className="sr-only">View {image.alt}</span>
                </button>
              </div>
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
