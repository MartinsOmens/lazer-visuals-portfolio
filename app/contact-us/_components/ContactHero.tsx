import { Assets } from "@/src/assets";
import Image from "next/image";
import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="relative isolate flex min-h-190 items-center overflow-hidden bg-[#080A0D] md:min-h-212.5">
      {/* Full Background Image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={Assets.contactHero}
          alt="Lazer Visuals photography portrait"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center]"
        />
      </div>

      {/* Image Overlays */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#080A0D] via-[#080A0D]/70 to-[#080A0D]/15" />

      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#080A0D] via-transparent to-[#080A0D]/50" />

      {/* Additional Mobile Gradient */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#080A0D]/75 via-[#080A0D]/35 to-transparent md:hidden" />

      {/* Hero Content */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 md:px-12 md:pb-32 md:pt-44 lg:px-16">
        <div className="max-w-190">
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3 sm:mb-8">
            <span className="h-0.5 w-8 shrink-0 bg-[#FF573D] sm:w-10" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF573D] sm:text-xs sm:tracking-[0.3em]">
              Let's Create Something Together
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[clamp(2.65rem,9vw,3.5rem)] leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
            Get In
            <br />
            <span className="font-light italic text-[#FF573D]">Touch.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-127.5 text-sm leading-7 text-white/65 sm:mt-8 sm:text-base sm:leading-8">
            Have a project in mind, a story to tell, or a moment you'd love us
            to capture? We'd love to hear from you. Let's bring your vision to
            life through the art of photography.
          </p>

          {/* Breadcrumb */}
          <div className="mt-10 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em]">
            <Link
              href="/"
              className="text-[#FF573D] transition-colors duration-300 hover:text-white"
            >
              Home
            </Link>

            <span className="text-white/30">/</span>

            <span className="text-white/80">Contact</span>
          </div>
        </div>
      </div>
    </section>
  );
}
