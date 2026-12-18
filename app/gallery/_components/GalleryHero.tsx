import { Assets } from "@/src/assets";
import Image from "next/image";
import Link from "next/link";

export default function GalleryHero() {
  return (
    <section className="relative isolate min-h-190 overflow-hidden bg-[#080808]">
      {/* Background Image */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[72%]">
        <Image
          src={Assets.galleryHero}
          alt="Professional photography portrait"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 72vw"
          className="object-cover object-center grayscale-15 transition-transform duration-1000 hover:scale-[1.02]"
        />
      </div>

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-[#080808] via-[#080808]/90 via-45% to-transparent" />

      {/* Bottom Gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/30" />

      {/* Mobile Overlay */}
      <div className="absolute inset-0 bg-black/45 md:bg-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-190 w-full max-w-7xl items-center px-5 pt-32 pb-20 sm:px-10 sm:pt-36 md:px-12 md:pt-36 md:pb-24 lg:px-16">
        <div className="max-w-190">
          {/* Eyebrow */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#ef5545]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#ef5545] sm:text-xs sm:tracking-[0.3em]">
              The Art of Photography
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Explore Our
            <br />
            <span className="font-normal italic text-white/75">Gallery.</span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-160 text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
            Every photograph tells a story. Discover a collection of timeless
            portraits, beautiful moments, and creative perspectives captured
            through our lens.
          </p>

          {/* Breadcrumb */}
          <div className="mt-10 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em]">
            <Link
              href="/"
              className="text-[#ef5545] transition-colors duration-300 hover:text-white"
            >
              Home
            </Link>

            <span className="text-white/30">/</span>

            <span className="text-white/80">Gallery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
