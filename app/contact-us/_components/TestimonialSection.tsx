"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { testimonials } from "../_data/testimonials";

export default function TestimonialSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = useCallback(() => {
    const track = trackRef.current;

    if (!track || !track.children.length) return;

    const firstCard = track.children[0] as HTMLElement;
    const cardWidth = firstCard.offsetWidth;
    const gap = 24;

    const index = Math.round(track.scrollLeft / (cardWidth + gap));

    setActiveIndex(Math.min(index, testimonials.length - 1));
  }, []);

  const scrollToCard = useCallback((index: number) => {
    const track = trackRef.current;

    if (!track || !track.children[index]) return;

    const card = track.children[index] as HTMLElement;

    track.scrollTo({
      left: card.offsetLeft,
      behavior: "smooth",
    });
  }, []);

  const handleNext = useCallback(() => {
    const nextIndex =
      activeIndex >= testimonials.length - 1 ? 0 : activeIndex + 1;

    scrollToCard(nextIndex);
  }, [activeIndex, scrollToCard]);

  const handlePrevious = useCallback(() => {
    const previousIndex =
      activeIndex <= 0 ? testimonials.length - 1 : activeIndex - 1;

    scrollToCard(previousIndex);
  }, [activeIndex, scrollToCard]);

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-12 lg:px-16">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#FF573D]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FF573D] sm:text-xs">
              Client Experiences
            </span>

            <span className="h-px w-8 bg-[#FF573D]" />
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#111] sm:text-4xl lg:text-5xl">
            What People Say About Us
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-black/55 sm:text-base">
            Every experience tells a story. Discover what our clients have to
            say about working with Lazer Visuals.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Cards */}
          <div
            ref={trackRef}
            onScroll={updateActiveIndex}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.id}
                className="flex min-h-80 w-full shrink-0 snap-start flex-col justify-between bg-[#FAFAFA] p-7 sm:w-[calc((100%-1.5rem)/2)] sm:p-8 lg:w-[calc((100%-3rem)/3)] lg:p-9"
              >
                {/* Quote */}
                <div>
                  <span className="font-serif text-5xl leading-none text-[#FF573D]">
                    “
                  </span>

                  <p className="mt-3 text-sm leading-7 text-black/60 sm:text-base">
                    {testimonial.message}
                  </p>
                </div>

                {/* Client Details */}
                <div className="mt-9 flex items-center gap-4">
                  {/* Avatar */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#080A0D] font-serif text-lg font-semibold text-white">
                    {testimonial.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-bold text-[#111] sm:text-lg">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-black/45 sm:text-xs">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 flex items-center justify-between">
            {/* Pagination */}
            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  onClick={() => scrollToCard(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-8 bg-[#FF573D]"
                      : "w-2 bg-black/15 hover:bg-black/35"
                  }`}
                />
              ))}
            </div>

            {/* Previous / Next */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#111] transition-all duration-300 hover:border-[#FF573D] hover:bg-[#FF573D] hover:text-white"
              >
                <Icon icon="lucide:arrow-left" width={19} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF573D] text-white transition-all duration-300 hover:bg-[#e94830]"
              >
                <Icon icon="lucide:arrow-right" width={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
