import type { Metadata } from "next";
import GalleryHero from "./_components/GalleryHero";


export const metadata: Metadata = {
  title: "Gallery | Photo Studio",
  description:
    "Explore our photography gallery featuring timeless portraits, creative photography, and unforgettable moments captured through our lens.",

};

export default function GalleryPage() {
  return (
    <main>
      <GalleryHero />
      
    </main>
  );
}
