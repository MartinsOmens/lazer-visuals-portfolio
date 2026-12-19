import { Metadata } from "next";
import ContactHero from "./_components/ContactHero";
import ContactContent from "./_components/ContactContent";
import TestimonialSection from "./_components/TestimonialSection";

export const metadata: Metadata = {
  title: "Contact Us | Photo Studio",
  description:
    "Get in touch with our team of professional photographers. We'd love to hear about your project and how we can help bring your vision to life.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactContent />
      <TestimonialSection />
    </main>
  );
}
