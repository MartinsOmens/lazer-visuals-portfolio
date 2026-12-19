export interface Testimonial {
  id: number;
  name: string;
  role: string;
  message: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Patricia Muller",
    role: "Portrait Photography Client",
    initials: "PM",
    message:
      "The entire experience was amazing. Every photograph captured something genuine, and the attention to detail was exceptional. I couldn't be happier with the results.",
  },
  {
    id: 2,
    name: "Nicholas Arimoly",
    role: "Creative Photography Client",
    initials: "NA",
    message:
      "Working with Lazer Visuals was a great experience. The creativity, professionalism, and ability to bring my ideas to life truly stood out.",
  },
  {
    id: 3,
    name: "Dean Statson",
    role: "Lifestyle Photography Client",
    initials: "DS",
    message:
      "I wanted photographs that felt natural and told a story. The final images exceeded my expectations. I would absolutely recommend their work.",
  },
  {
    id: 4,
    name: "Amara Johnson",
    role: "Event Photography Client",
    initials: "AJ",
    message:
      "Every important moment was captured beautifully. The photographer was professional, patient, and made the entire session feel comfortable.",
  },
  {
    id: 5,
    name: "Daniel Williams",
    role: "Editorial Photography Client",
    initials: "DW",
    message:
      "The quality and artistic direction were impressive. They understood the vision from the beginning and delivered photographs that felt truly special.",
  },
  {
    id: 6,
    name: "Sarah Thompson",
    role: "Personal Photography Client",
    initials: "ST",
    message:
      "From the first conversation to the final delivery, everything was handled with care. The photographs are memories I'll always treasure.",
  },
];
