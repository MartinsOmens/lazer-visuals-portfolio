import { galleryImages, catalogueImages } from "@/src/assets";

export const collections = [
  {
    id: "portraits",
    slug: "portraits",
    category: "Portraits",
    title: "Authentic Portrait Photography",
    description:
      "Real expressions, genuine emotions, and timeless portraits that capture the personality behind every face.",

    images: [
      {
        src: catalogueImages[0],
        alt: "Lifestyle portrait photography",
        span: "md:col-span-2 md:row-span-2",
      },
      {
        src: galleryImages[1],
        alt: "Studio portrait photography",
        span: "",
      },
      {
        src: galleryImages[2],
        alt: "Editorial portrait photography",
        span: "",
      },
      {
        src: galleryImages[3],
        alt: "Creative portrait photography",
        span: "",
      },
      {
        src: catalogueImages[2],
        alt: "Professional portrait photography",
        span: "",
      },
      {
        src: catalogueImages[1],
        alt: "Portrait session photography",
        span: "",
      },
      {
        src: galleryImages[0],
        alt: "Portrait photography collection",
        span: "md:col-span-2",
      },
      {
        src: catalogueImages[3],
        alt: "Natural portrait photography",
        span: "",
      },
    ],
  },

  {
    id: "creative",
    slug: "creative",
    category: "Creative",
    title: "Creative & Artistic Stories",
    description:
      "A visual exploration of imagination, colour, composition, and the extraordinary beauty found in everyday details.",

    images: [
      {
        src: galleryImages[4],
        alt: "Creative artistic photography",
        span: "md:col-span-2 md:row-span-2",
      },
      {
        src: galleryImages[5],
        alt: "Artistic visual composition",
        span: "",
      },
      {
        src: galleryImages[6],
        alt: "Creative photography concept",
        span: "",
      },
      {
        src: galleryImages[7],
        alt: "Artistic photography details",
        span: "",
      },
      {
        src: catalogueImages[4],
        alt: "Creative visual storytelling",
        span: "",
      },
      {
        src: catalogueImages[5],
        alt: "Artistic photography session",
        span: "",
      },
      {
        src: catalogueImages[6],
        alt: "Creative editorial photography",
        span: "md:col-span-2",
      },
      {
        src: catalogueImages[7],
        alt: "Artistic creative composition",
        span: "",
      },
    ],
  },

  {
    id: "street",
    slug: "street",
    category: "Street",
    title: "People & Street Photography",
    description:
      "Unscripted moments, urban culture, and the stories of everyday people captured as they naturally unfold.",

    images: [
      {
        src: galleryImages[8],
        alt: "Street photography collection",
        span: "md:col-span-2 md:row-span-2",
      },
      {
        src: galleryImages[9],
        alt: "Urban lifestyle photography",
        span: "",
      },
      {
        src: galleryImages[10],
        alt: "People and street photography",
        span: "",
      },
      {
        src: galleryImages[11],
        alt: "Street photography moments",
        span: "",
      },
      {
        src: catalogueImages[8],
        alt: "Urban street photography",
        span: "",
      },
      {
        src: catalogueImages[9],
        alt: "People and lifestyle photography",
        span: "",
      },
      {
        src: catalogueImages[10],
        alt: "Street fashion photography",
        span: "md:col-span-2",
      },
      {
        src: catalogueImages[11],
        alt: "Urban documentary photography",
        span: "",
      },
    ],
  },
];
