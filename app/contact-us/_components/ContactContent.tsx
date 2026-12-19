import ContactForm from "./ContactForm";
import ContactInformation from "./ContactInformation";

export default function ContactContent() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Contact Form */}
          <div className="py-4 lg:py-8">
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div className="min-h-125 overflow-hidden sm:min-h-150">
            <ContactInformation />
          </div>
        </div>
      </div>
    </section>
  );
}
